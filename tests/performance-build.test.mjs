import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const assetsDirectory = "dist/assets";
const assets = fs.readdirSync(assetsDirectory);
const entryFile = assets.find((file) => /^index-[\w-]+\.js$/.test(file));

test("the application entry stays below the 500 KB uncompressed budget", () => {
  assert.ok(entryFile, "Vite should emit the application entry chunk");
  const size = fs.statSync(path.join(assetsDirectory, entryFile)).size;
  assert.ok(size < 500_000, `entry chunk is ${size} bytes; expected less than 500 KB`);
});

for (const locale of ["en", "es", "ja", "pt", "zh", "ru", "fr", "ko", "de"]) {
  test(`locale dictionary is emitted as its own chunk: ${locale}`, () => {
    assert.ok(
      assets.some((file) => new RegExp(`^${locale}-[\\w-]+\\.js$`).test(file)),
      `missing lazy locale chunk for ${locale}`,
    );
  });
}

for (const page of ["Landing", "Workspace", "ArchitecturePlanner", "AIAdvisor"]) {
  test(`heavy route is emitted separately: ${page}`, () => {
    assert.ok(
      assets.some((file) => new RegExp(`^${page}-[\\w-]+\\.js$`).test(file)),
      `missing lazy route chunk for ${page}`,
    );
  });
}
