# Push this repo to GitHub

Your project is already committed locally on the `main` branch. Follow one of these options to create the repo on GitHub and push.

---

## Option A: GitHub website + terminal

1. **Create a new repo on GitHub**
   - Go to [https://github.com/new](https://github.com/new)
   - Repository name: e.g. `portfolio-site` (or any name you like)
   - Choose **Public**
   - Do **not** check "Add a README" or "Add .gitignore" (you already have them)
   - Click **Create repository**

2. **Add the remote and push** (in Terminal, in this project folder):

   ```bash
   cd "/Users/vishal/Desktop/Website Design Feb 2026"

   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` with your GitHub username and `YOUR_REPO_NAME` with the repo name you chose (e.g. `portfolio-site`).

   If GitHub asks for credentials, use a **Personal Access Token** as the password (not your GitHub password). Create one at: GitHub → Settings → Developer settings → Personal access tokens.

---

## Option B: GitHub CLI (after re‑logging in)

1. **Re-authenticate with GitHub** (one time):

   ```bash
   gh auth login -h github.com
   ```

   Follow the prompts (browser or token).

2. **Create the repo and push** (in this project folder):

   ```bash
   cd "/Users/vishal/Desktop/Website Design Feb 2026"

   gh repo create portfolio-site --public --source=. --remote=origin --push
   ```

   This creates a repo named `portfolio-site` on your GitHub account, sets `origin`, and pushes `main`. Change `portfolio-site` if you want a different name.

---

After a successful push, your code will be at `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`.
