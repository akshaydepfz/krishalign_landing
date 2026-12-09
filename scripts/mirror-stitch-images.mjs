/**
 * Downloads Stitch AIDA images into public/images/ using an authenticated browser.
 *
 * Usage:
 *   npm run images:mirror
 *
 * Options:
 *   STITCH_MIRROR_CDP=http://127.0.0.1:9222  Connect to Chrome with remote debugging
 *   STITCH_MIRROR_HEADLESS=1                  Headless persistent profile (after first login)
 */
import {
  createWriteStream,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import readline from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const imagesTsPath = path.join(root, "src/lib/images.ts");
const outDir = path.join(root, "public/images");
const profileDir = path.join(root, ".cache/stitch-mirror-profile");

const ENTRY_RE =
  /^\s+(\w+):\s*\n\s+"https:\/\/lh3\.googleusercontent\.com\/aida\/([^"]+)",?$/gm;

function parseImagesTs(source) {
  const entries = [];
  let match;
  while ((match = ENTRY_RE.exec(source)) !== null) {
    entries.push({
      key: match[1],
      url: `https://lh3.googleusercontent.com/aida/${match[2]}`,
    });
  }
  return entries;
}

function extFromContentType(contentType) {
  if (!contentType) return ".jpg";
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("gif")) return ".gif";
  return ".jpg";
}

function isImageBytes(bytes, contentType) {
  if (contentType?.startsWith("image/")) return true;
  if (!bytes?.length) return false;
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return true;
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return true;
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57) return true;
  return false;
}

async function downloadViaContext(context, url) {
  const response = await context.request.get(url, {
    maxRedirects: 10,
    timeout: 120_000,
  });
  const contentType = response.headers()["content-type"] ?? "";
  const buffer = await response.body();
  if (!response.ok() || !isImageBytes(buffer, contentType)) {
    return {
      ok: false,
      status: response.status(),
      contentType,
      bytes: null,
    };
  }
  return {
    ok: true,
    status: response.status(),
    contentType,
    bytes: Array.from(buffer),
  };
}

async function waitForEnter(prompt) {
  if (!process.stdin.isTTY) return;
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  await new Promise((resolve) => {
    rl.question(prompt, () => {
      rl.close();
      resolve();
    });
  });
}

function rewriteImagesTs(source, mapping) {
  let next = source;
  for (const [key, publicPath] of Object.entries(mapping)) {
    const re = new RegExp(
      `(\\s+${key}:\\s*\\n\\s+)"https:\\/\\/lh3\\.googleusercontent\\.com\\/aida\\/[^"]+",?`,
      "m",
    );
    next = next.replace(re, `$1"${publicPath}",`);
  }
  return next;
}

async function main() {
  const source = readFileSync(imagesTsPath, "utf8");
  const entries = parseImagesTs(source);
  if (entries.length === 0) {
    console.error("No AIDA URLs found in src/lib/images.ts");
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  mkdirSync(profileDir, { recursive: true });

  const cdp = process.env.STITCH_MIRROR_CDP;
  const headless = process.env.STITCH_MIRROR_HEADLESS === "1";

  const storageState = process.env.STITCH_MIRROR_STORAGE;

  let context;
  let closeContext = true;

  if (cdp) {
    const browser = await chromium.connectOverCDP(cdp);
    context = browser.contexts()[0] ?? (await browser.newContext());
    closeContext = false;
    console.log(`Connected to Chrome via CDP (${cdp})`);
  } else {
    context = await chromium.launchPersistentContext(profileDir, {
      channel: "chrome",
      headless,
      viewport: { width: 1280, height: 800 },
      ...(storageState && existsSync(storageState)
        ? { storageState }
        : {}),
    });
    console.log(
      headless
        ? `Using profile ${profileDir} (headless)`
        : `Using profile ${profileDir} — sign in with your Stitch Google account when prompted.`,
    );
    if (storageState && existsSync(storageState)) {
      console.log(`Loaded storage state from ${storageState}`);
    }
  }

  const page = context.pages()[0] ?? (await context.newPage());
  if (!cdp) {
    await page.goto("https://stitch.withgoogle.com/", {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
    if (!headless && process.stdin.isTTY) {
      await waitForEnter(
        "\nWhen you are signed into Google / Stitch in the browser, press Enter to download images... ",
      );
    }
  }

  const mapping = {};
  const failed = [];

  for (const { key, url } of entries) {
    const fileBase = `${key}`;
    const existing = [".jpg", ".jpeg", ".png", ".webp"].find((ext) =>
      existsSync(path.join(outDir, `${fileBase}${ext}`)),
    );
    if (existing) {
      mapping[key] = `/images/${fileBase}${existing}`;
      console.log(`skip ${key} (already on disk)`);
      continue;
    }

    process.stdout.write(`fetch ${key}... `);
    const result = await downloadViaContext(context, url);
    if (!result.ok || !result.bytes?.length) {
      console.log(`FAIL (${result.status ?? "?"} ${result.contentType ?? ""})`);
      failed.push(key);
      continue;
    }

    const ext = extFromContentType(result.contentType);
    const outPath = path.join(outDir, `${fileBase}${ext}`);
    await new Promise((resolve, reject) => {
      const stream = createWriteStream(outPath);
      stream.on("finish", resolve);
      stream.on("error", reject);
      stream.write(Buffer.from(result.bytes));
      stream.end();
    });
    mapping[key] = `/images/${fileBase}${ext}`;
    console.log(`ok → ${mapping[key]} (${result.bytes.length} bytes)`);
  }

  if (Object.keys(mapping).length > 0) {
    const updated = rewriteImagesTs(source, mapping);
    writeFileSync(imagesTsPath, updated);
    console.log(`Updated src/lib/images.ts (${Object.keys(mapping).length} paths)`);
  }

  if (failed.length) {
    console.error(
      `\nFailed (${failed.length}): ${failed.join(", ")}\n` +
        "Open an incognito-free Chrome window logged into your Stitch Google account, then either:\n" +
        "  1) Re-run: npm run images:mirror (complete login in the opened browser first), or\n" +
        "  2) Start Chrome with remote debugging and re-run:\n" +
        '     /Applications/Google\\ Chrome.app/Contents/MacOS/Google\\ Chrome --remote-debugging-port=9222\n' +
        "     STITCH_MIRROR_CDP=http://127.0.0.1:9222 npm run images:mirror",
    );
    process.exitCode = 1;
  }

  if (closeContext) {
    await context.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});