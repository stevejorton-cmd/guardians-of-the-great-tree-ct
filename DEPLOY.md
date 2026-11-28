# Deploying Guardians of the Great Tree (Chrono Trigger Edition) to Cloudflare Pages

1. Unzip `Guardians-CT-Online-2026-11-27.zip` on your Mac — the unzipped folder has `index.html`, `_headers`, `packs.json`, and `assets/` right at the top level.
2. Open the Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (Direct Upload).
3. Name your project (for example `guardians-chrono-edition`), drag the unzipped folder into the upload box, and click **Deploy site**.
4. Open your `*.pages.dev` URL — the Chrono Trigger Edition loads directly from the site root with fast chapter-pack streaming.
5. **Updating later:** Open the same Pages project → **Create new deployment** → drag the new unzipped folder in.
6. **Saves:** Your browser saves (`great-tree-chrono-v1`) stay completely separate from the tactical RPG version and persist as long as the site address stays the same (use **Export Save / Import Save** on the Title Screen or Campfire to move saves between devices).
7. **Offline Mac copy:** Just double-click `Guardians-Chrono-Edition.html` in Safari, Chrome, or Firefox — no internet or server needed.
