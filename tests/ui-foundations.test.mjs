import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("i token V2 conservano la palette approvata e definiscono il movimento accessibile", async () => {
  const tokens = await read("../styles/tokens.css");
  const base = await read("../styles/base.css");

  assert.match(tokens, /--color-navy:\s*#12355b/);
  assert.match(tokens, /--color-paper:\s*#f7f4ee/);
  assert.match(tokens, /--radius-control:\s*5px/);
  assert.match(tokens, /non usare.*coral.*testo/i);
  assert.match(base, /prefers-reduced-motion:\s*reduce/);
});

test("i componenti UI di base restano server component e accessibili", async () => {
  const [button, iconButton, heading, hidden] = await Promise.all([
    read("../components/ui/Button.tsx"),
    read("../components/ui/IconButton.tsx"),
    read("../components/ui/SectionHeading.tsx"),
    read("../components/ui/VisuallyHidden.tsx"),
  ]);

  const source = [button, iconButton, heading, hidden].join("\n");
  assert.doesNotMatch(source, /["']use client["']/);
  assert.match(iconButton, /aria-label/);
  assert.match(iconButton, /type = "button"/);
  assert.match(iconButton, /type=\{type\}/);
  assert.doesNotMatch(heading, /aria-labelledby/);
  assert.match(hidden, /ui-visually-hidden/);
});
