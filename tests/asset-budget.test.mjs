import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("la misura degli asset è deterministica e separa CSS e JavaScript", async () => {
  const directory = await mkdtemp(join(tmpdir(), "comitato-assets-"));
  await mkdir(join(directory, "nested"));
  await writeFile(join(directory, "style.css"), "body{color:#12355b}".repeat(20));
  await writeFile(join(directory, "nested", "app.js"), "console.log('test')".repeat(20));
  await writeFile(join(directory, "ignored.svg"), "<svg/>");

  const { measureAssets } = await import("../scripts/measure-assets.mjs");
  const first = await measureAssets(directory);
  const second = await measureAssets(directory);

  assert.deepEqual(first, second);
  assert.equal(first.css.files, 1);
  assert.equal(first.js.files, 1);
  assert.ok(first.css.gzipBytes < first.css.rawBytes);
  assert.ok(first.js.gzipBytes < first.js.rawBytes);
});
