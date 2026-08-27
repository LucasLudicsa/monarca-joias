# Monarca Joias — site

Static one-page site for **Monarca Joias**, a wedding-ring factory in downtown
São Paulo, operating since 1991.

- `index.html` / `styles.css` / `main.js` — the whole site, no build step.
- `assets/media/` — photos and short videos from the brand's own Instagram.

## Run locally

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy

Static. Deploys as-is to Vercel (no framework, output = repo root).

## Placeholders still to replace

- **Horário de atendimento** — marked "HORÁRIO A CONFIRMAR" in the Visite section.
- **WhatsApp central number** — shown as `+00 00000-0000` / `wa.me/PLACEHOLDER`.
  The per-consultant WhatsApp buttons use the brand's real `wa.me` links.
- **Address** — `R. Quintino Bocaiúva, 84 — Sé` was taken from the brand's own
  Linktree "Rota até a loja" map link; confirm the number/CEP before publishing.
