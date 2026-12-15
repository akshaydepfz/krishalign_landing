# KrishAlign landing

Next.js 16 marketing site for KrishAlign (agriculture, nutrition, and wellness). Uses React 19 and Tailwind CSS 4.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## OpenAI image generation MCP (project-local)

This repo includes a **stdio MCP server** under `mcp/` so Cursor can generate images with the OpenAI Images API and save them to `public/assets/` for use in the site (e.g. `/assets/hero-pharmacy.webp`).

### Setup

1. Copy environment template and add your key (server-side only — do **not** use `NEXT_PUBLIC_*`):

   ```bash
   cp .env.example .env.local
   ```

   Set `OPENAI_API_KEY` in `.env.local`. Optionally set `OPENAI_IMAGE_MODEL` (default: `gpt-image-2`).

2. Configure Cursor MCP — copy the example if you do not already have a local config:

   ```bash
   cp .cursor/mcp.json.example .cursor/mcp.json
   ```

   The `krishalign-openai-images` entry runs `npx tsx mcp/image-server.ts` and passes `${env:OPENAI_API_KEY}` from your environment. Ensure Cursor can read that variable (shell profile, Cursor env, or the same `.env.local` via your tooling).

3. Reload MCP in Cursor (restart the server or Cursor) after changing keys or config.

### MCP tools

| Tool | Purpose |
|------|---------|
| `generate_website_image` | General site image from a prompt |
| `generate_hero_banner` | Wide hero with text-friendly negative space |
| `generate_product_image` | Product / commercial photography style |
| `generate_illustration` | Flat / vector-style brand illustration |
| `generate_image_variations` | Variation of an existing `public/assets` file |
| `list_project_assets` | List saved images in `public/assets` |

Generated files are written only under `public/assets/`. Existing files are **not** overwritten unless `overwrite: true` is passed. Filenames are validated to prevent path traversal.

Supported output formats: **png**, **jpeg**, **webp** (per OpenAI GPT image models).

### Example prompt in Cursor

> Generate a premium healthcare hero banner for this pharmacy website.

Use `generate_hero_banner` (or ask the agent to). The tool returns `publicPath` (e.g. `/assets/hero-...png`). Wire it into a component with Next.js `<Image src="/assets/..." ... />` when you want the page updated.

### Scripts

```bash
npm run mcp:build   # compile TypeScript to mcp/dist/
npm run mcp:dev     # run the server on stdio (for debugging)
npm run mcp:test    # build + path/filename safety checks (no API call)
```

Production-style run (after build):

```bash
node mcp/dist/image-server.js
```

The server uses `process.cwd()` as the project root. Cursor should start MCP with the workspace folder as the working directory.

### Project layout

```
mcp/
  image-server.ts    # MCP entry + tool registration
  image-generator.ts # OpenAI client
  image-storage.ts   # public/assets I/O and validation
public/assets/       # generated images (served at /assets/...)
```

## Stitch images (optional)

Existing Stitch MCP and mirror scripts remain available:

```bash
npm run images:auth
npm run images:mirror
```

## Deploy

Standard [Next.js deployment](https://nextjs.org/docs/app/building-your-application/deploying) (e.g. Vercel). Commit assets under `public/assets/` that you want in production; the MCP server is for local/Cursor workflows only.