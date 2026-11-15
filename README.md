# Ulivu Foundation

Website for Ulivu Foundation Centre for Symbiocene, a registered non-profit in Karnataka
working on conservation, research and community.

Built with React (Vite), Tailwind CSS v4, Framer Motion (scroll-linked parallax), Lenis
(smooth scrolling) and Decap CMS (content editing at `/admin`).

## Development

```bash
npm install
npm run dev      # local dev server → http://localhost:5173/ulivu_foundation/
npm run build    # production build → dist/
```

## Editing content

All copy, people and images live in `src/content/*.json`. Edit them either directly or
through the CMS at **`<site>/admin/`**. Every CMS save is a commit to `main`, and the
GitHub Pages workflow redeploys the site within ~2 minutes.

| File | What it holds |
| --- | --- |
| `site.json` | Hero, About, Symbiocene, Get involved, Contact |
| `focus.json` | The four core threads |
| `principles.json` | Founding principles (thinkers, quotes, portraits) |
| `team.json` | Team members and mentors (mentor section hides while empty) |
| `work.json` | Programmes and headline stats |
| `campaign.json` | Active campaign (toggle `show` to hide) |
| `gallery.json`, `partners.json` | Gallery photos, partner names |

Images uploaded through the CMS go to `public/images/uploads/`.

### Team login (shared passphrase)

`/admin` shows a passphrase screen. `public/admin/credentials.json` holds a GitHub
token encrypted (AES-GCM, PBKDF2 600k) with the team passphrase. Entering the right
passphrase decrypts it in the browser and opens the editor. The passphrase is never stored
in the repo.

To set it up or rotate it:

1. Create a **fine-grained** GitHub token: Settings → Developer settings → Fine-grained
   tokens → only this repository → *Contents: Read and write*. Give it an expiry.
2. Run `npm run cms:credentials`, paste the token, and leave the passphrase blank to get a
   strong generated one (or type your own, 16+ characters).
3. Commit and push `public/admin/credentials.json`, then share the passphrase privately.

To revoke access, delete the token on GitHub (and re-run step 1–3 with a new one).
Anyone with the passphrase can edit the site, so change it when someone leaves.

### Editing locally without logging in

```bash
npm run dev          # terminal 1
npm run cms:local    # terminal 2 (decap-server)
```

Then open `http://localhost:5173/ulivu_foundation/admin/`. Changes write straight to
your local files.

## Notes

- Portraits on the Principles cards come from Wikimedia Commons (public domain / CC);
  the licence and author are stored in each item's `credit` field and shown on the card.
  E. F. Schumacher has no freely licensed photo, so his card shows a monogram.
- Team cards show monograms until a photo is uploaded in the CMS.
- Scroll animations use `src/lib/useScrollProgress.js` rather than `useScroll` directly:
  Framer's native ScrollTimeline path computes wrong ranges for the pinned sections.
- `_legacy-static/` is the old HTML version, kept for reference; not part of the build.
