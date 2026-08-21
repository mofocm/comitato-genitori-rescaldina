// La copia dei file di Notion sul sito.
//
// Nessuna rete: lo store e iniettato. I test sullo store vero usano immagini
// generate qui e un fetch finto, cosi la suite resta deterministica.

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import {
  findTemporaryUrls,
  isTemporaryNotionUrl,
  MediaRejected,
  mirrorBlocks,
  mirrorPage,
} from "../content/media-mirror.ts";
import { createMediaStore } from "../scripts/media-store.mjs";
import { transformBlocks, transformFiles } from "../content/transforms.ts";

const SIGNED =
  "https://prod-files-secure.s3.us-west-2.amazonaws.com/abc/def/verbale.pdf?X-Amz-Signature=deadbeef";

function fakeStore(overrides = {}) {
  const calls = [];
  return {
    calls,
    async store(request) {
      calls.push(request);
      if (overrides.fail) throw new MediaRejected(overrides.fail);
      return {
        url: "/media/generated/abc123.webp",
        mediaType: "image/webp",
        width: 800,
        height: 600,
        ...overrides.asset,
      };
    },
  };
}

function pageWithFile(file) {
  return { id: "pagina-1", properties: { Allegati: { type: "files", files: [file] } } };
}

/* ── riscrittura ──────────────────────────────────────────────────── */

test("un allegato caricato su Notion diventa un file del sito", async () => {
  const store = fakeStore({ asset: { url: "/media/generated/ab12.pdf", mediaType: "application/pdf" } });
  const page = await mirrorPage(pageWithFile({ name: "Verbale", file: { url: SIGNED } }), store);

  assert.deepEqual(store.calls, [{ sourceUrl: SIGNED, kind: "attachment", label: "Verbale" }]);
  assert.deepEqual(page.properties.Allegati, {
    type: "files",
    files: [{ name: "Verbale", external: { url: "/media/generated/ab12.pdf" } }],
  });
});

test("dopo la copia, transformFiles non ha piu niente da rifiutare", async () => {
  // La regola contro gli indirizzi Notion resta, ma diventa un'ultima rete:
  // se scatta, vuol dire che la copia non ha coperto un caso.
  const store = fakeStore({ asset: { url: "/media/generated/ab12.pdf", mediaType: "application/pdf" } });
  const page = await mirrorPage(pageWithFile({ name: "Verbale", file: { url: SIGNED } }), store);

  const issues = [];
  const attachments = transformFiles(page, "Allegati", (issue) => issues.push(issue));

  assert.deepEqual(issues, []);
  assert.equal(attachments.length, 1);
  assert.equal(attachments[0].href, "/media/generated/ab12.pdf");
});

test("un indirizzo esterno gia stabile non viene toccato", async () => {
  const store = fakeStore();
  const page = await mirrorPage(
    pageWithFile({ name: "Volantino", external: { url: "https://comune.example/volantino.pdf" } }),
    store,
  );

  assert.deepEqual(store.calls, [], "Non c'era niente da copiare");
  assert.equal(page.properties.Allegati.files[0].external.url, "https://comune.example/volantino.pdf");
});

test("se la copia fallisce si perde l'allegato, non la comunicazione", async () => {
  const store = fakeStore({ fail: "pesa 40 MB, oltre il limite di 10 MB" });
  const issues = [];
  const page = await mirrorPage(pageWithFile({ name: "Enorme", file: { url: SIGNED } }), store, (i) =>
    issues.push(i),
  );

  assert.deepEqual(page.properties.Allegati.files, []);
  assert.equal(issues.length, 1);
  assert.match(issues[0].message, /Enorme/);
  assert.match(issues[0].message, /oltre il limite/);
});

/* ── immagini ─────────────────────────────────────────────────────── */

function imageBlock(payload) {
  return { id: "b1", type: "image", image: payload };
}

test("un'immagine con didascalia viene copiata, misurata e resa", async () => {
  const store = fakeStore();
  const blocks = await mirrorBlocks(
    "pagina-1",
    [imageBlock({ file: { url: SIGNED }, caption: [{ plain_text: "I bambini al Pedibus" }] })],
    store,
  );

  assert.equal(blocks[0].width, 800);
  assert.equal(blocks[0].height, 600);
  assert.equal(blocks[0].alt, "I bambini al Pedibus");

  const body = transformBlocks("pagina-1", blocks);
  assert.deepEqual(body, [
    {
      type: "image",
      image: { src: "/media/generated/abc123.webp", alt: "I bambini al Pedibus", width: 800, height: 600 },
    },
  ]);
});

test("senza didascalia l'immagine non si pubblica, e si dice perche", async () => {
  const store = fakeStore();
  const issues = [];
  const blocks = await mirrorBlocks(
    "pagina-1",
    [imageBlock({ file: { url: SIGNED }, caption: [] })],
    store,
    (issue) => issues.push(issue),
  );

  assert.deepEqual(blocks, []);
  assert.deepEqual(store.calls, [], "Non va nemmeno scaricata");
  assert.match(issues[0].message, /didascalia/);
  assert.match(issues[0].message, /testo alternativo/);
});

test("una didascalia di soli spazi non conta come testo alternativo", async () => {
  const store = fakeStore();
  const issues = [];
  const blocks = await mirrorBlocks(
    "pagina-1",
    [imageBlock({ file: { url: SIGNED }, caption: [{ plain_text: "   " }] })],
    store,
    (issue) => issues.push(issue),
  );

  assert.deepEqual(blocks, []);
  assert.equal(issues.length, 1);
});

test("un'immagine senza misure non arriva alla pagina", () => {
  // Se il blocco arriva a transformBlocks senza larghezza e altezza, la copia
  // non e avvenuta: pubblicarla darebbe un salto di impaginazione.
  const issues = [];
  const body = transformBlocks(
    "pagina-1",
    [{ id: "b1", type: "image", image: { external: { url: "/media/generated/x.webp" } }, alt: "Foto" }],
    (issue) => issues.push(issue),
  );

  assert.deepEqual(body, []);
  assert.match(issues[0].message, /misure|copia locale/);
});

/* ── indirizzi temporanei ─────────────────────────────────────────── */

test("riconosce gli indirizzi firmati di Notion", () => {
  assert.equal(isTemporaryNotionUrl(SIGNED), true);
  assert.equal(isTemporaryNotionUrl("https://file.notion.so/f/abc.pdf"), true);
  assert.equal(isTemporaryNotionUrl("https://comitatogenitorirescaldina.it/x.pdf"), false);
  assert.equal(isTemporaryNotionUrl("/media/generated/ab12.pdf"), false);
  assert.equal(isTemporaryNotionUrl("non un indirizzo"), false);
});

test("li trova ovunque siano annidati nel contenuto", () => {
  const bundle = {
    communications: [
      { id: "c1", attachments: [{ href: SIGNED }], body: [{ type: "paragraph", text: "ok" }] },
    ],
    events: [],
  };

  const found = findTemporaryUrls(bundle);
  assert.equal(found.length, 1);
  assert.match(found[0].pageId, /communications\[0\]\.attachments\[0\]\.href/);
});

test("un contenuto pulito non produce falsi allarmi", () => {
  assert.deepEqual(findTemporaryUrls({ href: "/media/generated/ab12.pdf", text: "amazonaws" }), []);
});

/* ── lo store vero ────────────────────────────────────────────────── */

async function pngBytes(width, height) {
  const sharp = (await import("sharp")).default;
  return sharp({
    create: { width, height, channels: 3, background: { r: 200, g: 40, b: 40 } },
  })
    .png()
    .toBuffer();
}

function fetchReturning(bytes, { status = 200 } = {}) {
  return async () =>
    new Response(status === 200 ? bytes : "no", {
      status,
      headers: { "content-length": String(bytes.length) },
    });
}

async function tempStore(bytes, options = {}) {
  const dir = await mkdtemp(join(tmpdir(), "media-"));
  const store = createMediaStore({
    fetchImpl: fetchReturning(bytes, options),
    outputDir: pathToFileURL(`${dir}/`),
  });
  return { store, dir };
}

test("un PNG diventa WebP, misurato, con nome dall'impronta", async () => {
  const { store, dir } = await tempStore(await pngBytes(400, 300));
  const asset = await store.store({ sourceUrl: SIGNED, kind: "image", label: "Foto" });

  // Le misure stanno nel nome: e il solo posto che le porta fin dentro la
  // pagina senza aggiungere campi al contratto congelato Attachment.
  assert.match(asset.url, /^\/media\/generated\/[0-9a-f]{16}-400x300\.webp$/);
  assert.equal(asset.mediaType, "image/webp");
  assert.equal(asset.width, 400);
  assert.equal(asset.height, 300);

  const [written] = await readdir(dir);
  assert.equal(`/media/generated/${written}`, asset.url);
});

test("lo stesso file due volte da lo stesso nome e si scrive una volta sola", async () => {
  const { store, dir } = await tempStore(await pngBytes(120, 90));

  const first = await store.store({ sourceUrl: SIGNED, kind: "image" });
  const second = await store.store({ sourceUrl: `${SIGNED}&altra-firma=1`, kind: "image" });

  // L'indirizzo firmato cambia a ogni lettura di Notion. Se il nome dipendesse
  // da quello, ogni pubblicazione riscriverebbe tutti i file con nomi nuovi.
  assert.equal(first.url, second.url);
  assert.equal((await readdir(dir)).length, 1);
  assert.equal(store.assets().length, 1);
});

test("un PDF passa senza essere toccato", async () => {
  const pdf = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(2048, 0x20)]);
  const { store } = await tempStore(pdf);

  const asset = await store.store({ sourceUrl: SIGNED, kind: "attachment", label: "Verbale" });
  assert.match(asset.url, /\.pdf$/);
  assert.equal(asset.mediaType, "application/pdf");
});

test("il tipo si legge dai byte, non da chi serve il file", async () => {
  // Un eseguibile che si dichiara PDF non deve finire sul sito.
  const { store } = await tempStore(Buffer.from("MZ\x90\x00 questo non e un PDF"));
  await assert.rejects(
    () => store.store({ sourceUrl: SIGNED, kind: "attachment" }),
    /non e riconosciuto o non e ammesso/,
  );
});

test("un SVG viene rifiutato anche se e un'immagine", async () => {
  // Puo contenere script e verrebbe servito dal dominio del sito.
  const { store } = await tempStore(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>'));
  await assert.rejects(() => store.store({ sourceUrl: SIGNED, kind: "image" }), /non e riconosciuto/);
});

test("oltre dieci megabyte non si scarica", async () => {
  const big = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(11 * 1024 * 1024, 0x20)]);
  const { store, dir } = await tempStore(big);

  await assert.rejects(() => store.store({ sourceUrl: SIGNED, kind: "attachment" }), /10 MB/);
  assert.deepEqual(await readdir(dir), [], "Non deve restare niente sul disco");
});

test("un PDF non passa per immagine", async () => {
  const pdf = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(512, 0x20)]);
  const { store } = await tempStore(pdf);
  await assert.rejects(() => store.store({ sourceUrl: SIGNED, kind: "image" }), /e un PDF, non un'immagine/);
});

test("uno scaricamento fallito e un rifiuto motivato, non un errore qualunque", async () => {
  const { store } = await tempStore(Buffer.from("x"), { status: 403 });
  await assert.rejects(
    () => store.store({ sourceUrl: SIGNED, kind: "attachment" }),
    (error) => error instanceof MediaRejected && /HTTP 403/.test(error.message),
  );
});

test("il file scritto e davvero quello che l'indirizzo promette", async () => {
  const { store, dir } = await tempStore(await pngBytes(64, 64));
  const asset = await store.store({ sourceUrl: SIGNED, kind: "image" });

  const bytes = await readFile(join(dir, asset.url.split("/").pop()));
  // RIFF….WEBP: la conversione e avvenuta davvero, non solo nel nome.
  assert.equal(bytes.subarray(0, 4).toString("latin1"), "RIFF");
  assert.equal(bytes.subarray(8, 12).toString("latin1"), "WEBP");
});

/* ── anteprime degli allegati ─────────────────────────────────────── */

test("un allegato che e un'immagine viene convertito e misurato", async () => {
  // Prima passava intatto: un PNG da un megabyte e mezzo scaricato per essere
  // guardato su un telefono, e nessuna anteprima nella pagina.
  const { store } = await tempStore(await pngBytes(1600, 900));
  const asset = await store.store({ sourceUrl: SIGNED, kind: "attachment", label: "Foto" });

  assert.match(asset.url, /-1600x900\.webp$/);
  assert.equal(asset.width, 1600);
  assert.equal(asset.height, 900);
});

test("un PDF allegato non prende misure nel nome", async () => {
  const pdf = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(512, 0x20)]);
  const { store } = await tempStore(pdf);
  const asset = await store.store({ sourceUrl: SIGNED, kind: "attachment", label: "Verbale" });

  assert.match(asset.url, /^\/media\/generated\/[0-9a-f]{16}\.pdf$/);
});

test("la pagina legge le misure dal nome del file", async () => {
  const { readMediaSize, formatMediaName } = await import("../content/media-names.ts");

  // Scrittura e lettura sono due meta della stessa convenzione: il test le
  // fa incontrare, cosi cambiarne una sola rompe qui e non in produzione.
  const name = formatMediaName("ab12cd34ef567890", "webp", { width: 1600, height: 900 });
  assert.deepEqual(readMediaSize(`/media/generated/${name}`), { width: 1600, height: 900 });

  // Un PDF non e un'immagine e resta una riga come le altre.
  assert.equal(readMediaSize("/media/generated/ab12cd34ef567890.pdf"), undefined);
  // Un indirizzo altrui non e roba nostra: niente anteprima.
  assert.equal(readMediaSize("https://comune.example/foto-1600x900.jpg"), undefined);
});
