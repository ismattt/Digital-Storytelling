# DST in Language and Value Education: website (draft v0.2)

New website for the Digital Storytelling Lab, Department of English, CityU. It replaces the Wix site at digitalstorytellin4.wixsite.com/my-site-2.

Built with Next.js and hosted on Vercel (free Hobby plan).

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it online (Vercel)

1. Create a new **empty** repository on GitHub (for example `cityu-dst-website`).
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Draft v0.1"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cityu-dst-website.git
   git push -u origin main
   ```
3. Go to vercel.com, sign in with GitHub, click **Add New → Project** and pick the repo. Set **Root Directory** to `dst-website`, then click **Deploy**.
4. You get a link like `cityu-dst-website.vercel.app`. Every later push to `main` updates the site automatically.

**Handing over later:** transfer the GitHub repo (Settings → Transfer ownership) and the Vercel project (Project Settings → Transfer) to the team's account.

## How to edit content

All text lives in the `content/` folder, so most updates never touch page code. Everything there is taken from the lab's current website.

| What to change | File |
| --- | --- |
| Site name, heading, email, address, contact text, home video | `content/site.ts` |
| Lab Director and Lab Members | `content/team.ts` |
| Research, Lab-related Outputs, Teaching, Knowledge Transfer | `content/about.ts` |
| Projects and their "Explore more" links | `content/projects.ts` |
| Self-Learning Resources | `content/resources.ts` |

**Images:** put files in `public/images/` (or `public/team/` for headshots) and reference them as `/images/name.jpg`.

**Videos:** link to YouTube. Videos are never stored on the site, so it stays fast and uses almost no bandwidth.

## Pages

- `/` Home
- `/about` About us: Lab Director, Lab Members, Research, Lab-related Outputs, Teaching, Knowledge Transfer
- `/projects` Projects (Explore more links to the existing project pages for now)
- `/resources` Self-Learning Resources
- `/contact` Contact

## Still needed from the team

- Prof. Yu's photo, and photos of Dr. Wang and Ms. Xia if wanted
- Correct links for the Teaching buttons (they currently all point to CGHE Seminar 1)
- Correct links for Hong Kong China News Agency, 點新聞, Line Today and Wen Wei Po Facebook (some repeat other links)
- The correct page for the TDG project (the old site links it to a GRF page) and a page for the CRAC project
- An image for the GRF and TDG project cards
- Cover images for the four resources
- Optional for the redesigned About page: a short mission statement and key milestone dates

## Planned next phases

1. Move the GRF and QEF project pages (People, Events, News, project resources) from Wix into this site
2. "Ask AI" research assistant (Gemini API through a Vercel serverless function)
3. Publications and news fed from a shared Google Sheet so the team can update without code
