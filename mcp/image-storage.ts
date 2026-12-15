import fs from "node:fs/promises";
import path from "node:path";

function resolveProjectRoot(): string {
  if (process.env.KRISHALIGN_PROJECT_ROOT?.trim()) {
    return path.resolve(process.env.KRISHALIGN_PROJECT_ROOT.trim());
  }
  return process.cwd();
}

export const PROJECT_ROOT = resolveProjectRoot();
export const ASSETS_DIR = path.join(PROJECT_ROOT, "public", "assets");

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const STEM_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/;

export type ImageOutputFormat = "png" | "jpeg" | "webp";

export function extensionForFormat(format: ImageOutputFormat): string {
  return format === "jpeg" ? ".jpg" : `.${format}`;
}

export function parseFormatFromFilename(filename: string): ImageOutputFormat | null {
  const ext = path.extname(filename).toLowerCase();
  if (ext === ".png") return "png";
  if (ext === ".webp") return "webp";
  if (ext === ".jpg" || ext === ".jpeg") return "jpeg";
  return null;
}

export function validateAssetFilename(filename: string): void {
  const base = path.basename(filename);
  if (base !== filename || base.includes("..")) {
    throw new Error("Filename must be a single basename with no path segments.");
  }

  const ext = path.extname(base).toLowerCase();
  const stem = path.basename(base, ext);

  if (!ext || !ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(
      `Unsupported extension. Allowed: ${[...ALLOWED_EXTENSIONS].join(", ")}`,
    );
  }
  if (!STEM_PATTERN.test(stem)) {
    throw new Error(
      "Invalid filename stem: use letters, numbers, hyphens, and underscores (max 128 characters).",
    );
  }
}

export async function ensureAssetsDir(): Promise<void> {
  await fs.mkdir(ASSETS_DIR, { recursive: true });
}

/** Resolves a filename strictly inside `public/assets`. */
export function resolveAssetPath(filename: string): string {
  validateAssetFilename(filename);
  const base = path.basename(filename);
  const resolved = path.resolve(ASSETS_DIR, base);
  const relative = path.relative(ASSETS_DIR, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error("Path traversal is not allowed.");
  }
  return resolved;
}

async function pathExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function readAssetFile(filename: string): Promise<Buffer> {
  const absolutePath = resolveAssetPath(filename);
  if (!(await pathExists(absolutePath))) {
    throw new Error(`Asset not found: ${path.basename(filename)}`);
  }
  return fs.readFile(absolutePath);
}

export type SavedAsset = {
  filename: string;
  absolutePath: string;
  publicPath: string;
  sizeBytes: number;
};

export async function saveImageBuffer(
  buffer: Buffer,
  filename: string,
  options: { overwrite?: boolean } = {},
): Promise<SavedAsset> {
  await ensureAssetsDir();
  const absolutePath = resolveAssetPath(filename);

  if (!options.overwrite && (await pathExists(absolutePath))) {
    throw new Error(
      `File already exists: ${path.basename(filename)}. Pass overwrite=true to replace it.`,
    );
  }

  await fs.writeFile(absolutePath, buffer);
  return {
    filename: path.basename(filename),
    absolutePath,
    publicPath: `/assets/${path.basename(filename)}`,
    sizeBytes: buffer.byteLength,
  };
}

export type AssetListEntry = {
  filename: string;
  publicPath: string;
  sizeBytes: number;
  modifiedAt: string;
};

export async function listProjectAssets(): Promise<AssetListEntry[]> {
  await ensureAssetsDir();
  const entries = await fs.readdir(ASSETS_DIR, { withFileTypes: true });
  const assets: AssetListEntry[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) continue;

    const fullPath = path.join(ASSETS_DIR, entry.name);
    const stat = await fs.stat(fullPath);
    assets.push({
      filename: entry.name,
      publicPath: `/assets/${entry.name}`,
      sizeBytes: stat.size,
      modifiedAt: stat.mtime.toISOString(),
    });
  }

  return assets.sort((a, b) => a.filename.localeCompare(b.filename));
}

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return slug.length > 0 ? slug : "image";
}

export function defaultFilename(
  prompt: string,
  format: ImageOutputFormat,
  prefix?: string,
): string {
  const stem = [prefix, slugify(prompt), String(Date.now())]
    .filter(Boolean)
    .join("-");
  return `${stem}${extensionForFormat(format)}`;
}