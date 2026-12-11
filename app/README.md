# Nexora AI website (React)

The site is built with React + Vite. The built files (`index.html`, `assets/`) live in the
repository root. Cloudflare Workers (static assets, see ../wrangler.jsonc) deploys them on every push
and serves the site at https://nexora-ai.alamin-ador3.workers.dev/.

- Plans, prices and features: `src/data/plans.js`
- WhatsApp, payment numbers, bank details, analytics IDs: `src/config.js`
- Page sections: `src/components/`
- Styles: `src/styles.css`
- Page title, SEO and link-preview tags: `index.html`

After changing anything, rebuild from this folder:

```
npm install      # first time only
npm run build
```

`npm run build` writes the new `index.html` and `assets/` to the repository root, with the
page content pre-rendered so prices are visible to Google and link previews.
