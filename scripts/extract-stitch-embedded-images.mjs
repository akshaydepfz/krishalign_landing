/**
 * Reads Stitch screen HTML exports (JSON from download_file: { html: "..." })
 * and writes embedded data-URI images into public/images/.
 * Optionally rewrites src/lib/images.ts to use /images/... paths.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const htmlDir = path.join(__dirname, "stitch-html");
const outDir = path.join(root, "public/images");
const imagesTsPath = path.join(root, "src/lib/images.ts");
const keyMapPath = path.join(__dirname, "stitch-image-filename-map.json");

const IMG_EXTRACT_RE =
  /src="(data:image\/[^;]+;base64,[A-Za-z0-9+/=]+)"[^>]*data-stitch-original-src="[a-f0-9]+===([^"]+)"/g;

function parseHtmlFromExportFile(filePath) {
  const raw = readFileSync(filePath, "utf8");
  if (raw.includes("…[truncated")) {
    const cut = raw.indexOf("…[truncated");
    const slice = raw.slice(0, cut) + '"}';
    try {
      return JSON.parse(slice).html;
    } catch {
      /* fall through */
    }
  }
  try {
    return JSON.parse(raw).html;
  } catch (error) {
    console.warn(`skip ${path.basename(filePath)}: ${error.message}`);
    return null;
  }
}

function dataUriToBuffer(dataUri) {
  const comma = dataUri.indexOf(",");
  const meta = dataUri.slice(0, comma);
  const b64 = dataUri.slice(comma + 1);
  const ext = meta.includes("png")
    ? ".png"
    : meta.includes("webp")
      ? ".webp"
      : ".jpg";
  return { ext, bytes: Buffer.from(b64, "base64") };
}

function extractAllFromHtml(html, byFilename) {
  let match;
  while ((match = IMG_EXTRACT_RE.exec(html)) !== null) {
    const original = match[2];
    if (!original.includes("/images/")) continue;
    const filename = original.split("/").pop();
    if (!filename || byFilename.has(filename)) continue;
    byFilename.set(filename, match[1]);
  }
}

function rewriteImagesTs(source, keyToPublicPath) {
  let next = source;
  for (const [key, publicPath] of Object.entries(keyToPublicPath)) {
    const re = new RegExp(
      `(\\s+${key}:\\s*\\n\\s+)"[^"]+",?`,
      "m",
    );
    if (!re.test(next)) {
      console.warn(`images.ts: no entry for key ${key}`);
      continue;
    }
    next = next.replace(re, `$1"${publicPath}",`);
  }
  return next;
}

function main() {
  if (!existsSync(htmlDir)) {
    mkdirSync(htmlDir, { recursive: true });
    console.error(
      `No exports in ${htmlDir}. Add Stitch download_file JSON files first.`,
    );
    process.exit(1);
  }

  const files = readdirSync(htmlDir).filter((f) => f.endsWith(".json"));
  if (files.length === 0) {
    console.error(`No .json files in ${htmlDir}`);
    process.exit(1);
  }

  const byFilename = new Map();
  for (const file of files) {
    const html = parseHtmlFromExportFile(path.join(htmlDir, file));
    if (html) extractAllFromHtml(html, byFilename);
  }

  console.log(`Found ${byFilename.size} unique embedded images in ${files.length} screen(s)`);

  mkdirSync(outDir, { recursive: true });
  const filenameToPublic = {};

  for (const [filename, dataUri] of byFilename) {
    const { ext, bytes } = dataUriToBuffer(dataUri);
    const base = filename.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const outName = `${base}${ext}`;
    const outPath = path.join(outDir, outName);
    if (!existsSync(outPath)) {
      writeFileSync(outPath, bytes);
      console.log(`wrote ${outName} (${bytes.length} bytes)`);
    } else {
      console.log(`skip ${outName} (exists)`);
    }
    filenameToPublic[filename] = `/images/${outName}`;
  }

  const keyMap = JSON.parse(readFileSync(keyMapPath, "utf8"));
  const keyToPublicPath = {};
  const missing = [];

  for (const [key, filename] of Object.entries(keyMap)) {
    const pub =
      filenameToPublic[filename] ??
      (existsSync(path.join(outDir, filename))
        ? `/images/${filename}`
        : null);
    if (pub) keyToPublicPath[key] = pub;
    else missing.push(`${key} → ${filename}`);
  }

  if (missing.length) {
    console.warn("\nMissing files for keys:\n  " + missing.join("\n  "));
  }

  const imagesTs = readFileSync(imagesTsPath, "utf8");
  const updated = rewriteImagesTs(imagesTs, keyToPublicPath);
  writeFileSync(imagesTsPath, updated);
  console.log(`Updated images.ts (${Object.keys(keyToPublicPath).length} keys)`);
}

main();