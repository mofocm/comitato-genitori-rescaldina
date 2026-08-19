import { spawn } from "node:child_process";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const output = new URL("../dist/static/", import.meta.url);
const port = Number(process.env.STATIC_EXPORT_PORT ?? 4179);
const origin = `http://127.0.0.1:${port}`;

const server = spawn("npx", ["vinext", "start", "--port", String(port)], {
  cwd: root,
  stdio: ["ignore", "inherit", "inherit"],
  env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
});

async function fetchPage(pathname) {
  const deadline = Date.now() + 60_000;
  for (;;) {
    try {
      const response = await fetch(`${origin}${pathname}`);
      if (response.ok) return response.text();
    } catch {
      // Il server di produzione non è ancora pronto.
    }
    if (Date.now() > deadline) throw new Error(`Timeout durante l'esportazione di ${pathname}`);
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
}

try {
  const [home, privacy] = await Promise.all([fetchPage("/"), fetchPage("/privacy")]);
  await rm(output, { recursive: true, force: true });
  await cp(new URL("../dist/client/", import.meta.url), output, { recursive: true });
  await mkdir(new URL("privacy/", output), { recursive: true });
  await writeFile(new URL("index.html", output), home);
  await writeFile(new URL("privacy/index.html", output), privacy);
  await writeFile(new URL(".htaccess", output), `DirectoryIndex index.html
AddType application/pdf .pdf

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} !^comitatogenitorirescaldina\\.it$ [NC]
  RewriteRule ^ https://comitatogenitorirescaldina.it%{REQUEST_URI} [R=301,L]
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header set X-Frame-Options "SAMEORIGIN"
  <FilesMatch "\\.(css|js|woff2|png|svg|ico|pdf)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
`);
  console.log(`Sito statico esportato in ${join(root.pathname, "dist/static")}`);
} finally {
  server.kill("SIGTERM");
}
