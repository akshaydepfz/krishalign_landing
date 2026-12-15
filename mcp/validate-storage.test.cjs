/**
 * Local validation for asset path rules (no OpenAI calls).
 * Run: node mcp/validate-storage.test.cjs
 */
const assert = require("node:assert/strict");
const path = require("node:path");

process.chdir(path.resolve(__dirname, ".."));

const {
  validateAssetFilename,
  resolveAssetPath,
  ASSETS_DIR,
} = require("./dist/image-storage.js");

assert.throws(() => validateAssetFilename("../secret.png"));
assert.throws(() => validateAssetFilename("bad name.png"));
assert.throws(() => validateAssetFilename("ok.gif"));

const resolved = resolveAssetPath("hero-test.png");
assert.equal(path.dirname(resolved), ASSETS_DIR);

console.log("mcp storage validation checks passed");