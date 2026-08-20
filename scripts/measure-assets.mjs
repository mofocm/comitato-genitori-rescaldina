import { readFile, readdir } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const supportedExtensions = new Set([".css", ".js"]);

async function listAssetFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? listAssetFiles(path) : [path];
    }),
  );
  return nested.flat().filter((path) => supportedExtensions.has(extname(path))).sort();
}

export async function measureAssets(directory) {
  const totals = {
    css: { files: 0, rawBytes: 0, gzipBytes: 0 },
    js: { files: 0, rawBytes: 0, gzipBytes: 0 },
  };

  for (const path of await listAssetFiles(directory)) {
    const type = extname(path) === ".css" ? "css" : "js";
    const content = await readFile(path);
    totals[type].files += 1;
    totals[type].rawBytes += content.byteLength;
    totals[type].gzipBytes += gzipSync(content, { level: 9 }).byteLength;
  }

  return totals;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const directory = process.argv[2];
  if (!directory) {
    throw new Error("Uso: node scripts/measure-assets.mjs <directory-asset>");
  }
  console.log(JSON.stringify(await measureAssets(resolve(directory)), null, 2));
}
