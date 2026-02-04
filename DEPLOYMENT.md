# Publishing to InMotion Hosting (public_html)

This site is built as a **static export**: plain HTML, CSS, and JavaScript. You upload the build output to your InMotion `public_html` folder (or your domain’s document root).

---

## Step 1: Build the site locally

On your computer, in the project folder, run:

```bash
npm install
npm run build
```

That creates an **`out/`** folder with the full static site.

---

## Step 2: What to upload

Upload **the contents inside `out/`** into your hosting **`public_html`** (or whatever folder is the web root for your domain).

Do **not** upload the `out` folder itself. Upload what’s *inside* it.

### Example structure after upload

Your `public_html` on InMotion should look like this:

```
public_html/
├── index.html          ← main page
├── _next/              ← folder with JS, CSS, assets
│   ├── static/
│   └── ... (other build files)
```

So:

- Copy **everything inside** `out/` (e.g. `index.html`, `_next/`, and any other files).
- Paste them **directly into** `public_html` (so `public_html/index.html`, `public_html/_next/`, etc.).

### What you do *not* upload

- The `out` folder itself (only its contents).
- Source code (`app/`, `components/`, `data/`, `package.json`, etc.) — the built files in `out/` are all the server needs.
- `node_modules/` — not used on the server.

---

## Step 3: How to upload

**Option A: File Manager (cPanel)**  
1. Log in to InMotion (cPanel or File Manager).  
2. Go to `public_html`.  
3. Remove or rename any existing files if this is a fresh deploy (e.g. default `index.html`).  
4. Upload the contents of your local `out/` folder (drag-and-drop or “Upload”).  
5. Keep the same structure: `index.html` and `_next/` (and any other files) directly inside `public_html`.

**Option B: FTP (FileZilla, etc.)**  
1. Connect to your InMotion account (host, username, password).  
2. On the server, go to `public_html` (or the correct document root).  
3. From your computer, open the `out/` folder.  
4. Upload all items *inside* `out/` into `public_html` (so the remote `public_html` has `index.html`, `_next/`, etc.).

**Option C: Command line (if you have SSH)**  
From your machine, from the project directory after `npm run build`:

```bash
# Example using rsync (replace YOUR_USER and YOUR_HOST with your InMotion SSH details)
rsync -avz --delete out/ YOUR_USER@YOUR_HOST:~/public_html/
```

---

## Step 4: Check the site

- If your domain points at `public_html`, open `https://yourdomain.com`.  
- You should see the portfolio; navigation and scroll should work.  
- The hero image loads from Unsplash; no extra image upload is required.

---

## If you update the site later

1. Change code or content locally.  
2. Run `npm run build` again.  
3. Re-upload the **contents** of `out/` to `public_html`, overwriting the old files (or use “delete then upload” so old files are removed).  
4. Refresh the site in the browser.

---

## Summary

| Where it happens | What you do |
|------------------|-------------|
| On your computer | `npm run build` → creates `out/` |
| On InMotion      | Upload **contents** of `out/` into `public_html` |
| Result            | `public_html/index.html` + `public_html/_next/` (and any other files from `out/`) |

Your live site is just the contents of `out/` served from `public_html`.
