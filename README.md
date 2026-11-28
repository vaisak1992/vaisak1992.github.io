# Vaisak K Dev — Portfolio + CV chatbot

A single-page dark portfolio. GitHub Pages serves the static website; Vercel serves `api/chat.js`; Gemini 2.5 Flash generates answers grounded in `data/portfolio.json`.

## Important architecture note

The GitHub Pages site and Vercel API are separate deployments from this same repository. GitHub Pages does not execute Node.js API routes. Do not put the Gemini key in frontend code or commit it to Git.

## 1. Create the GitHub repository

Create a **public** repository named exactly `vaisak1992.github.io` under the `vaisak1992` GitHub account. Upload/push all files from this folder to the repository's root.

## 2. Enable GitHub Pages

In the repository:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save. The site should publish at `https://vaisak1992.github.io`.

## 3. Deploy the backend to Vercel

1. Sign in to Vercel and import the same GitHub repository.
2. Keep the project root at the repository root.
3. Use the Node.js runtime; no build command is required.
4. Deploy. Vercel should detect `api/chat.js` as a serverless function.
5. In the Vercel project, open **Settings → Environment Variables**.
6. Add `GEMINI_API_KEY` with your Gemini API key. Apply it to the Production environment and redeploy.
7. Copy the deployed Vercel domain, e.g. `https://your-project.vercel.app`.

## 4. Connect the frontend to Vercel

Open `assets/js/chatbot.js` and replace:

`https://YOUR-VERCEL-PROJECT.vercel.app/api/chat`

with your actual Vercel endpoint, preserving `/api/chat`.

Commit and push the change to GitHub. GitHub Pages will publish the updated frontend.

## 5. Create a Gemini API key

Use Google AI Studio to create an API key. Check current regional eligibility, model availability, rate limits and free-tier data-use terms before using it. Add the key only to Vercel Environment Variables. Never add it to `portfolio.json`, HTML, CSS, JavaScript, or GitHub.

## 6. Update your portfolio later

Edit `data/portfolio.json` in GitHub:
- Update `profile.summary` and contact links.
- Add skills to `skills`.
- Add roles to `experience`.
- Add projects to `projects`.
- Update education and languages.

Keep the JSON valid (double quotes, commas between items). Commit the change. The website reads the JSON dynamically and the chatbot reads the same file on each API request. No separate CV knowledge database is needed.

## 7. Local preview

Because the page loads JSON with `fetch`, open it through a local web server rather than double-clicking `index.html`. For example, with Python installed:

`python -m http.server 8000`

Then open `http://localhost:8000`.

## Zero-cost and security notes

- GitHub Pages, Vercel Hobby and Gemini API free tier are subject to their current terms, quotas, eligibility and fair-use limits. Zero cost is not guaranteed if usage exceeds free allowances or terms change.
- Vercel Hobby is for personal, non-commercial use. Review current Vercel terms if the site is used commercially.
- The API has basic input validation and an Origin check, but Origin checks are not authentication and do not stop all automated abuse. This starter has no persistent rate limiter. Monitor usage in Google AI Studio and Vercel.
- Public GitHub repositories expose all committed files. Do not add private CV details, identity documents, date of birth, home address or API keys.
- The CV source states “2+ years” in the professional summary and lists the DevOps Engineer role as Sep 2022 – Present. Confirm the experience wording and employment status before publishing if the CV is out of date.
- This is an initial starter. Test the API, quota behavior, accessibility and mobile layout before sharing widely.
