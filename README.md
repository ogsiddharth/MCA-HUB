# MCA Notes Hub

**Learn Together. Grow Together.**

A simple, fast, completely free educational website that organizes MCA study categories and sends students directly to your **Google Drive** folders.

- **Zero backend:** No admin panel, no database, no logins, no uploads, no tracking.
- **Easy maintenance:** Organize and upload PDFs straight from the Google Drive app on your phone or laptop.
- **Main Google Drive Folder:** [MCA Notes Hub on Google Drive](https://drive.google.com/drive/folders/1WjwUO-CzW7Lkrh7u0HlCj2amjK5K9uIH)
- **Instagram:** [@siiddharth.15](https://www.instagram.com/siiddharth.15/)
- **GitHub:** [ogsiddharth/MCA-HUB](https://github.com/ogsiddharth/MCA-HUB)

> **Disclaimer:** MCA Notes Hub is an independent educational initiative and is not officially affiliated with VBSPU or any university.

---

## Tech Stack

- **Next.js 16 (App Router)** with static export (`output: "export"` → `out/`)
- **TypeScript** + **CSS Modules** + **Lucide React**
- **Netlify** static hosting

---

## Project Structure

```text
mca-notes-hub/
├── app/                     # Pages (Home, Resources, Semesters, Subjects, About, Contact, Privacy, Terms, 404)
├── components/              # Reusable UI components + CSS Modules
├── data/
│   ├── drive-links.ts       # Central Google Drive folder links (with automatic root fallback)
│   ├── site-config.ts       # Brand info & social links (Instagram, GitHub, Telegram)
│   ├── semesters.ts         # MCA 1st–4th Semester definitions
│   ├── subjects.ts          # Subject list (linked to drive-links.ts keys)
│   └── resources.ts         # Resource categories (Hinglish & English)
├── lib/resources.ts         # Search, filter, sort, and Drive link fallback helpers
├── styles/globals.css       # Navy/blue design tokens & shared styles
└── types/index.ts           # TypeScript interfaces
```

---

## How to Manage Resources in Google Drive

You manage all PDFs directly inside your Google Drive app — no code changes needed when adding new PDFs to an existing folder!

### Recommended folder layout in Google Drive

```text
MCA Notes Hub/
├── MCA 1st Semester/
│   ├── NMC-101/
│   │   ├── Definitions/
│   │   │   ├── Hinglish/
│   │   │   └── English/
│   │   ├── Short Notes/
│   │   ├── Complete Notes/
│   │   ├── PYQ/
│   │   │   ├── 2025/
│   │   │   └── 2026/
│   │   └── Revision/
│   ├── NMC-102/
│   ├── COA/
│   ├── Discrete Mathematics/
│   ├── Cyber Security/
│   └── PMC/
├── MCA 2nd Semester/
├── MCA 3rd Semester/
└── MCA 4th Semester/
```

### How to copy & link a Drive folder

1. Open the folder inside Google Drive.
2. Tap **Share** → set General Access to **Anyone with the link → Viewer**.
3. Tap **Copy link**.
4. Open [`data/drive-links.ts`](data/drive-links.ts) and paste the link into the matching field:
   ```ts
   subjects: {
     nmc101: "https://drive.google.com/drive/folders/YOUR_NMC101_FOLDER_ID",
     cProgramming: "https://drive.google.com/drive/folders/YOUR_C_FOLDER_ID",
   }
   ```
5. Leave any unready field as `""` — it **automatically falls back** to the main `MCA Notes Hub` root Drive folder (`driveLinks.root`).

### How to add a new subject

1. Add the subject's key and Drive link in `data/drive-links.ts`.
2. Add a subject entry in [`data/subjects.ts`](data/subjects.ts) using the matching `driveKey`.
3. Add its resource categories (Definitions, Short Notes, Complete Notes, PYQ, Revision) in [`data/resources.ts`](data/resources.ts).

---

## How to Add Telegram or Update Social Links

Open [`data/site-config.ts`](data/site-config.ts):

```ts
socialLinks: {
  instagram: "https://www.instagram.com/siiddharth.15/",
  github: "https://github.com/ogsiddharth/MCA-HUB",
  telegram: "https://t.me/YOUR_CHANNEL", // leave "" to keep hidden
},
```

Push the update to GitHub and Netlify redeploys automatically.

---

## Local Development & Checks

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run build      # Generates static export in out/
```

---

## Deploying Updates (GitHub + Netlify)

This project connects to your existing repository: `https://github.com/ogsiddharth/MCA-HUB`

1. Commit and push changes to GitHub:
   ```bash
   git add .
   git commit -m "Update MCA Notes Hub"
   git push origin master
   ```
2. In **Netlify**:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
   - Netlify automatically rebuilds and publishes whenever you push to GitHub.
3. `backup/static-v1` is preserved locally for safety.

> **PDFs in Git:** `/public/resources/*.pdf` is listed in `.gitignore` so future PDFs stay out of GitHub while remaining on your computer. To untrack the 8 previously committed local PDFs in a new commit (without deleting local files or rewriting history), run:
> ```bash
> git rm --cached public/resources/*.pdf
> git commit -m "chore: stop tracking local PDFs in Git"
> ```
