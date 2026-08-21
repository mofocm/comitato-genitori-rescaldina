import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { allPages, buildSitemap } from "./pages.mjs";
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

// La 404 risponde con stato 404: va accettata esplicitamente, altrimenti
// l'attesa del server non finirebbe mai.
async function fetchPage(pathname, { expectStatus = 200 } = {}) {
  const deadline = Date.now() + 60_000;
  for (;;) {
    try {
      const response = await fetch(`${origin}${pathname}`);
      if (response.status === expectStatus) return response.text();
    } catch {
      // Il server di produzione non è ancora pronto.
    }
    if (Date.now() > deadline) throw new Error(`Timeout durante l'esportazione di ${pathname}`);
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
}

const pages = await allPages();

const CACHE_IMMUTABLE = `# Solo qui l'URL contiene un hash del contenuto: cambiando il file
# cambia il nome, quindi la cache può essere definitiva.
<IfModule mod_headers.c>
  Header set Cache-Control "public, max-age=31536000, immutable"
</IfModule>
`;

const HTACCESS = `DirectoryIndex index.html
AddType application/pdf .pdf
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} !^comitatogenitorirescaldina\\.it$ [NC]
  RewriteRule ^ https://comitatogenitorirescaldina.it%{REQUEST_URI} [R=301,L]
</IfModule>

# L'hosting comprime l'HTML da sé ma non gli asset statici: senza questo blocco
# JavaScript, CSS e SVG partivano grezzi, circa 389 KB per visita.
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/xml
  AddOutputFilterByType DEFLATE application/javascript text/javascript
  AddOutputFilterByType DEFLATE application/json application/xml
  AddOutputFilterByType DEFLATE image/svg+xml
  # woff2 e PDF sono già compressi: ricomprimerli costa CPU e non guadagna nulla.
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header set X-Frame-Options "SAMEORIGIN"
  # Senza includeSubDomains e senza preload: entrambi sono difficili da revocare
  # e il sito non controlla ancora eventuali sottodomini.
  Header always set Strict-Transport-Security "max-age=31536000"

  # I file sotto non hanno hash nel nome: una cache definitiva li congelerebbe
  # a un vecchio contenuto anche dopo una ripubblicazione.
  # I PDF stanno su un'ora perché un regolamento corretto deve arrivare presto.
  <FilesMatch "\\.pdf$">
    Header set Cache-Control "public, max-age=3600, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(png|svg|ico)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  <FilesMatch "\\.woff2$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.(html|xml|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
`;

try {
  const rendered = await Promise.all(
    pages.map((page) => fetchPage(page.path, { expectStatus: page.expectStatus })),
  );

  await rm(output, { recursive: true, force: true });
  await cp(new URL("../dist/client/", import.meta.url), output, { recursive: true });

  for (const [index, page] of pages.entries()) {
    const target = new URL(page.file, output);
    await mkdir(new URL(".", target), { recursive: true });
    await writeFile(target, rendered[index]);
  }

  // Artefatti di build che non servono a chi visita il sito e che nessuna
  // pagina referenzia. _headers è formato Cloudflare Pages: su Apache è inerte.
  // .vite/manifest.json elenca i sorgenti ed è escluso da .assetsignore, che però
  // vale solo su Cloudflare: su Apache veniva servito davvero.
  for (const junk of ["_headers", "vinext-client-entry-manifest.json", ".vite", ".assetsignore"]) {
    await rm(new URL(junk, output), { recursive: true, force: true });
  }

  // La sitemap si scrive qui e non sta in public/: un file a mano sarebbe una
  // seconda fonte di URL, cioe la ragione per cui ne dichiarava due su otto.
  await writeFile(new URL("sitemap.xml", output), buildSitemap(pages));

  await writeFile(new URL(".htaccess", output), HTACCESS);
  await writeFile(new URL("_next/static/.htaccess", output), CACHE_IMMUTABLE);

  // Anche i file specchiati da Notion hanno il nome della loro impronta:
  // cambiando il file cambia l'indirizzo, quindi la cache puo essere lunga
  // senza rischiare di servire una versione vecchia.
  const media = new URL("media/generated/", output);
  if (existsSync(media)) {
    await writeFile(new URL(".htaccess", media), CACHE_IMMUTABLE);
  }

  console.log(`Sito statico esportato in ${join(root.pathname, "dist/static")}`);
} finally {
  server.kill("SIGTERM");
}
