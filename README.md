# Sito del Comitato Genitori Rescaldina

Sito pubblico del coordinamento tra i Comitati Genitori dell'I.C. Dante Alighieri e dell'I.C. Manzoni.

Prima di lavorare sul progetto leggere:

- `../PROJECT_MEMORY.md`;
- `../CLAUDE.md`;
- `../docs/HANDOFF_CLAUDE_CODE.md`.

## Stato

- URL pubblico: https://comitato-genitori-rescaldina.mofocm.chatgpt.site
- Dominio finale: `comitatogenitorirescaldina.it` (acquistato, non ancora collegato)
- Hosting: OpenAI Sites / Cloudflare
- Contenuti dinamici: non ancora presenti
- Link a documenti, WhatsApp e contatti: ancora da configurare

## Sviluppo

Richiede Node.js 22.13 o superiore.

```bash
npm install
npm run dev
npm run build
npm test
```

File principali:

- `app/page.tsx`: contenuti e struttura della home;
- `app/globals.css`: sistema visivo e responsive;
- `.openai/hosting.json`: configurazione non segreta di OpenAI Sites.

Non inserire credenziali, token o dati personali nel repository.
