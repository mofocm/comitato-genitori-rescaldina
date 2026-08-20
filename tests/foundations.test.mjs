import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const globalsCss = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

test("Tailwind analizza solo il codice applicativo", () => {
  assert.match(globalsCss, /^@import "tailwindcss" source\(none\);/m);
  assert.match(globalsCss, /^@source "\.\/";/m);
  assert.match(globalsCss, /^@source "\.\.\/components";/m);
});
