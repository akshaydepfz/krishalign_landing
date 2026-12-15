import fs from "node:fs";
import path from "node:path";
import OpenAI from "openai";
import type {
  ImageEditParams,
  ImageGenerateParams,
  ImagesResponse,
} from "openai/resources/images.js";
import {
  PROJECT_ROOT,
  type ImageOutputFormat,
  defaultFilename,
  extensionForFormat,
  parseFormatFromFilename,
  readAssetFile,
  saveImageBuffer,
  type SavedAsset,
  validateAssetFilename,
} from "./image-storage";

export type GenerateImageOptions = {
  prompt: string;
  filename?: string;
  format?: ImageOutputFormat;
  size?: ImageGenerateParams["size"];
  quality?: ImageGenerateParams["quality"];
  background?: ImageGenerateParams["background"];
  model?: string;
  overwrite?: boolean;
  promptPrefix?: string;
  filenamePrefix?: string;
};

export type VariationOptions = {
  sourceFilename: string;
  prompt?: string;
  filename?: string;
  format?: ImageOutputFormat;
  size?: ImageEditParams["size"];
  quality?: ImageEditParams["quality"];
  model?: string;
  overwrite?: boolean;
};

export type GenerateResult = SavedAsset & {
  model: string;
  revisedPrompt?: string;
  format: ImageOutputFormat;
  sourceFilename?: string;
};

const DEFAULT_MODEL = process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-2";

const SITE_CONTEXT =
  "KrishAlign is a premium agriculture, nutrition, and wellness brand website. " +
  "Visual style: clean, trustworthy, modern, earthy greens and natural tones, professional photography or illustration suitable for a Next.js marketing site.";

function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey?.trim()) {
    throw new Error(
      "OPENAI_API_KEY is not set. Add it to .env.local (see .env.example).",
    );
  }
  return new OpenAI({ apiKey });
}

function buildFilenameFromStem(
  stem: string,
  format: ImageOutputFormat,
): string {
  const ext = extensionForFormat(format);
  const normalizedStem = stem.replace(/\.(png|jpe?g|webp)$/i, "");
  const filename = `${normalizedStem}${ext}`;
  validateAssetFilename(filename);
  return filename;
}

function pickFormat(
  requested: ImageOutputFormat | undefined,
  filename: string | undefined,
): ImageOutputFormat {
  if (requested) return requested;
  if (filename) {
    const fromName = parseFormatFromFilename(filename);
    if (fromName) return fromName;
  }
  return "png";
}

function resolveFilename(
  prompt: string,
  format: ImageOutputFormat,
  filename: string | undefined,
  filenamePrefix?: string,
): string {
  if (filename) {
    const fmt = pickFormat(format, filename);
    const ext = extensionForFormat(fmt);
    if (!filename.toLowerCase().endsWith(ext)) {
      return buildFilenameFromStem(filename.replace(/\.[^.]+$/, ""), fmt);
    }
    validateAssetFilename(filename);
    return filename;
  }
  return defaultFilename(prompt, format, filenamePrefix);
}

async function imageFromResponse(
  response: ImagesResponse,
): Promise<{ b64: string; revisedPrompt?: string }> {
  const image = response.data?.[0];
  if (!image?.b64_json) {
    throw new Error("OpenAI did not return image data (expected b64_json).");
  }
  return { b64: image.b64_json, revisedPrompt: image.revised_prompt };
}

export async function generateImage(
  options: GenerateImageOptions,
): Promise<GenerateResult> {
  const client = getClient();
  const model = options.model ?? DEFAULT_MODEL;
  const format = pickFormat(options.format, options.filename);
  const filename = resolveFilename(
    options.prompt,
    format,
    options.filename,
    options.filenamePrefix,
  );

  const fullPrompt = [options.promptPrefix, SITE_CONTEXT, options.prompt]
    .filter(Boolean)
    .join("\n\n");

  const response = await client.images.generate({
    model,
    prompt: fullPrompt,
    n: 1,
    size: options.size ?? "1536x1024",
    quality: options.quality ?? "high",
    background: options.background ?? "auto",
    output_format: format,
    stream: false,
  });

  const { b64, revisedPrompt } = await imageFromResponse(response);
  const buffer = Buffer.from(b64, "base64");
  const saved = await saveImageBuffer(buffer, filename, {
    overwrite: options.overwrite === true,
  });

  return {
    ...saved,
    model,
    revisedPrompt,
    format,
  };
}

export async function generateImageVariation(
  options: VariationOptions,
): Promise<GenerateResult> {
  const client = getClient();
  const model = options.model ?? DEFAULT_MODEL;
  const format = pickFormat(options.format, options.filename);

  const variationPrompt =
    options.prompt ??
    "Create a stylistic variation of this image while preserving the subject and brand-appropriate tone for a modern wellness website.";

  const filename = resolveFilename(
    variationPrompt,
    format,
    options.filename,
    "variation",
  );

  const sourceBuffer = await readAssetFile(options.sourceFilename);
  const cacheDir = path.join(PROJECT_ROOT, ".cache");
  await fs.promises.mkdir(cacheDir, { recursive: true });
  const tmpFile = path.join(cacheDir, `mcp-variation-src-${Date.now()}.png`);
  await fs.promises.writeFile(tmpFile, sourceBuffer);

  try {
    const response = await client.images.edit({
      model,
      image: fs.createReadStream(tmpFile),
      prompt: `${SITE_CONTEXT}\n\n${variationPrompt}`,
      n: 1,
      size: options.size ?? "1024x1024",
      quality: options.quality ?? "high",
      output_format: format,
      stream: false,
    });

    const { b64, revisedPrompt } = await imageFromResponse(response);
    const buffer = Buffer.from(b64, "base64");
    const saved = await saveImageBuffer(buffer, filename, {
      overwrite: options.overwrite === true,
    });

    return {
      ...saved,
      model,
      revisedPrompt,
      format,
      sourceFilename: path.basename(options.sourceFilename),
    };
  } finally {
    await fs.promises.unlink(tmpFile).catch(() => undefined);
  }
}

export const HERO_DEFAULTS: Partial<GenerateImageOptions> = {
  promptPrefix:
    "Wide hero banner for the top of a website page. Leave subtle negative space suitable for headline text overlay. Photorealistic, premium lighting.",
  size: "1536x1024",
  quality: "high",
  filenamePrefix: "hero",
};

export const PRODUCT_DEFAULTS: Partial<GenerateImageOptions> = {
  promptPrefix:
    "Professional product photography on a clean studio or lifestyle background. Sharp focus, commercial quality, no cluttered text.",
  size: "1024x1024",
  quality: "high",
  filenamePrefix: "product",
};

export const ILLUSTRATION_DEFAULTS: Partial<GenerateImageOptions> = {
  promptPrefix:
    "Modern flat or soft-vector illustration for a corporate wellness and agriculture website. Cohesive palette, minimal clutter, no watermark.",
  size: "1024x1024",
  quality: "high",
  filenamePrefix: "illustration",
};