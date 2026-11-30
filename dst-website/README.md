# DST in Language and Value Education: website (draft v0.1)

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
3. Go to vercel.com, sign in with GitHub, click **Add New → Project**, pick the repo and click **Deploy**. No settings need changing.
4. You get a link like `cityu-dst-website.vercel.app`. Every later push to `main` updates the site automatically.

**Handing over later:** transfer the GitHub repo (Settings → Transfer ownership) and the Vercel project (Project Settings → Transfer) to the team's account.

## How to edit content

All text lives in the `content/` folder, so most updates never touch page code.

| What to change | File |
| --- | --- |
| Site name, mission, email, address, the four values | `content/site.ts` |
| Team members and the milestones timeline | `content/team.ts` |
| Research projects (each gets its own page) | `content/projects.ts` |
| Story resources | `content/resources.ts` |
| Publications, recognition, media coverage | `content/publications.ts` |
| News and events | `content/news.ts` |

**Photos:** put an image in `public/team/` (e.g. `public/team/yu-baohua.jpg`) and set `photo: "/team/yu-baohua.jpg"` for that person in `content/team.ts`. Without a photo, initials are shown.

**Videos:** upload to YouTube and add the video ID to the project's `videos` list. Videos are never stored on the site, so it stays fast and uses almost no bandwidth.

## Pages

- `/` Home
- `/about` About: mission banner, team grid, milestones timeline
- `/projects` and `/projects/grf`, `/projects/tdg`, `/projects/crac`, `/projects/qef`
- `/resources` Story resources
- `/publications` Publications and media coverage
- `/news` News and events
- `/contact` Contact

## Still needed from the team

- Headshots and 2 to 3 sentence bios (especially Dr. Wang and Anna, plus titles)
- CityU Scholars profile links
- Details for the TDG and CRAC projects (aims, team, dates, outcomes)
- Story cover images for the resources
- DOI or links for each publication, and links for the media coverage
- Confirm milestone dates
- Confirm spelling of "Prof. Teresa KWONG" (the old site says "KOWNG", likely a typo)

## Planned next phases

1. "Ask AI" research assistant (Gemini API through a Vercel serverless function)
2. Publications and news fed from a shared Google Sheet so the team can update without code
