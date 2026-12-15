#!/usr/bin/env node
import path from "node:path";
import { config as loadEnv } from "dotenv";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as z from "zod/v4";
import {
  generateImage,
  generateImageVariation,
  HERO_DEFAULTS,
  ILLUSTRATION_DEFAULTS,
  PRODUCT_DEFAULTS,
} from "./image-generator";
import { listProjectAssets, PROJECT_ROOT } from "./image-storage";

const projectRoot = PROJECT_ROOT;

loadEnv({ path: path.join(projectRoot, ".env.local") });
loadEnv({ path: path.join(projectRoot, ".env") });

const server = new McpServer({
  name: "krishalign-openai-images",
  version: "1.0.0",
});

const formatSchema = z
  .enum(["png", "jpeg", "webp"])
  .optional()
  .describe("Output format (GPT image models). Defaults to png.");

const commonOutputSchema = {
  filename: z.string(),
  publicPath: z.string(),
  absolutePath: z.string(),
  sizeBytes: z.number(),
  model: z.string(),
  format: z.enum(["png", "jpeg", "webp"]),
  revisedPrompt: z.string().optional(),
};

const baseImageInput = {
  prompt: z.string().min(1).describe("What to generate"),
  filename: z
    .string()
    .optional()
    .describe("Basename under public/assets (e.g. hero-pharmacy.png)"),
  format: formatSchema,
  size: z
    .string()
    .optional()
    .describe('OpenAI size, e.g. "1536x1024", "1024x1024"'),
  quality: z
    .enum(["low", "medium", "high", "auto"])
    .optional()
    .describe("Rendering quality"),
  background: z
    .enum(["transparent", "opaque", "auto"])
    .optional()
    .describe("Background handling"),
  model: z
    .string()
    .optional()
    .describe("OpenAI image model (default from OPENAI_IMAGE_MODEL)"),
  overwrite: z
    .boolean()
    .optional()
    .describe("Replace an existing file in public/assets (default false)"),
};

function toolResult(payload: Record<string, unknown>) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(payload, null, 2) }],
    structuredContent: payload,
  };
}

function toolError(message: string) {
  return {
    isError: true,
    content: [{ type: "text" as const, text: message }],
  };
}

server.registerTool(
  "generate_website_image",
  {
    description:
      "Generate a website image with OpenAI and save it to public/assets in this project.",
    inputSchema: baseImageInput,
    outputSchema: commonOutputSchema,
  },
  async (args) => {
    try {
      const result = await generateImage(args);
      return toolResult(result);
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

server.registerTool(
  "generate_hero_banner",
  {
    description:
      "Generate a wide hero banner optimized for page headers; saved to public/assets.",
    inputSchema: {
      prompt: baseImageInput.prompt,
      filename: baseImageInput.filename,
      format: formatSchema,
      quality: baseImageInput.quality,
      background: baseImageInput.background,
      model: baseImageInput.model,
      overwrite: baseImageInput.overwrite,
    },
    outputSchema: commonOutputSchema,
  },
  async (args) => {
    try {
      const result = await generateImage({ ...HERO_DEFAULTS, ...args });
      return toolResult(result);
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

server.registerTool(
  "generate_product_image",
  {
    description:
      "Generate product-style photography for the KrishAlign site; saved to public/assets.",
    inputSchema: {
      prompt: baseImageInput.prompt,
      filename: baseImageInput.filename,
      format: formatSchema,
      quality: baseImageInput.quality,
      model: baseImageInput.model,
      overwrite: baseImageInput.overwrite,
    },
    outputSchema: commonOutputSchema,
  },
  async (args) => {
    try {
      const result = await generateImage({ ...PRODUCT_DEFAULTS, ...args });
      return toolResult(result);
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

server.registerTool(
  "generate_illustration",
  {
    description:
      "Generate a brand illustration for the website; saved to public/assets.",
    inputSchema: {
      prompt: baseImageInput.prompt,
      filename: baseImageInput.filename,
      format: formatSchema,
      quality: baseImageInput.quality,
      model: baseImageInput.model,
      overwrite: baseImageInput.overwrite,
    },
    outputSchema: commonOutputSchema,
  },
  async (args) => {
    try {
      const result = await generateImage({ ...ILLUSTRATION_DEFAULTS, ...args });
      return toolResult(result);
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

server.registerTool(
  "generate_image_variations",
  {
    description:
      "Create a variation of an existing project asset using OpenAI image edit; saves to public/assets.",
    inputSchema: {
      source_filename: z
        .string()
        .describe("Existing basename in public/assets (e.g. hero-pharmacy.png)"),
      prompt: z
        .string()
        .optional()
        .describe("How to vary the image; optional creative direction"),
      filename: baseImageInput.filename,
      format: formatSchema,
      size: baseImageInput.size,
      quality: baseImageInput.quality,
      model: baseImageInput.model,
      overwrite: baseImageInput.overwrite,
    },
    outputSchema: {
      ...commonOutputSchema,
      sourceFilename: z.string(),
    },
  },
  async ({
    source_filename,
    prompt,
    filename,
    format,
    size,
    quality,
    model,
    overwrite,
  }) => {
    try {
      const result = await generateImageVariation({
        sourceFilename: source_filename,
        prompt,
        filename,
        format,
        size: size as Parameters<typeof generateImageVariation>[0]["size"],
        quality: quality as Parameters<typeof generateImageVariation>[0]["quality"],
        model,
        overwrite,
      });
      return toolResult(result);
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

server.registerTool(
  "list_project_assets",
  {
    description: "List image files currently stored in public/assets.",
    inputSchema: {},
    outputSchema: {
      assets: z.array(
        z.object({
          filename: z.string(),
          publicPath: z.string(),
          sizeBytes: z.number(),
          modifiedAt: z.string(),
        }),
      ),
      assetsDirectory: z.string(),
    },
  },
  async () => {
    try {
      const assets = await listProjectAssets();
      return toolResult({
        assets,
        assetsDirectory: path.join(PROJECT_ROOT, "public", "assets"),
      });
    } catch (error) {
      return toolError(error instanceof Error ? error.message : String(error));
    }
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(
    `KrishAlign OpenAI image MCP server running (project: ${projectRoot})`,
  );
}

main().catch((error) => {
  console.error("MCP image server failed:", error);
  process.exit(1);
});