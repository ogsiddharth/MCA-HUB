# MCA Notes Hub

**Learn Together. Grow Together.**

MCA Notes Hub is an independent, completely free educational resource platform created to help MCA students easily discover, preview, and download study notes, important definitions, quick revision PDFs, and previous year question papers in **Hinglish** and **English**.

> **Disclaimer:** MCA Notes Hub is an independent initiative and is not officially affiliated with VBSPU or any university.

---

## Tech Stack

- **Next.js (App Router)** with static export (`output: "export"`)
- **TypeScript**
- **CSS Modules** + centralized design tokens in `styles/globals.css`
- **Lucide React** icons
- **Netlify-ready** static deployment (`netlify.toml`)

No database, paid subscriptions, or authentication backend are required.

---

## Project Structure

```text
mca-notes-hub/
├── app/                     # Pages & layouts (App Router)
│   ├── page.tsx             # Home page
│   ├── layout.tsx           # Root layout, fonts, Navbar & Footer
│   ├── not-found.tsx        # Custom 404 page
│   ├── about/page.tsx       # Mission & independent disclaimer
│   ├── contact/page.tsx     # Contact placeholder
│   ├── resources/
│   │   ├── page.tsx         # Searchable & filterable library
│   │   └── [id]/page.tsx    # Dedicated PDF viewer page
│   ├── semesters/[slug]/    # MCA 1st–4th semester pages
│   └── subjects/[slug]/     # Subject detail pages
├── components/              # Reusable UI components + CSS Modules
├── data/                    # Central static data (single source of truth)
│   ├── semesters.ts
│   ├── subjects.ts
│   └── resources.ts
├── lib/resources.ts         # Filtering, sorting, search & live stats helpers
├── public/resources/        # Place actual PDF files here
├── scripts/                 # Verification script (check-resources.mjs)
├── styles/globals.css       # Design tokens, colors, typography & helpers
└── types/index.ts           # TypeScript interfaces
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Useful Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run check-resources` | Verify `data/resources.ts` matches `public/resources/` |
| `npm run build` | Generate production static export in `out/` |

---

## How to Add More PDFs & Subjects

Everything is data-driven — counts, filters, semester cards, subject pages, and PDF viewer routes update automatically.

### Add a PDF to an existing subject

1. Copy the `.pdf` file into `public/resources/` (exact filename, no spaces preferred).
2. Open `data/resources.ts` and add a new entry:

```ts
{
  id: "unique-url-friendly-id",
  title: "Subject Topic Notes",
  subjectSlug: "problem-solving-using-c",
  semesterId: 1,
  language: "Hinglish", // or "English"
  resourceType: "Notes", // "Definitions" | "Notes" | "PYQ" | "Revision"
  fileName: "Exact_File_Name.pdf",
  available: true,
  pageCount: 10, // optional — omit if unknown
  units: "Units 1–5", // optional
  pairId: "optional-shared-key-to-link-hinglish-and-english",
  description: "Short helpful description shown on cards.",
  topics: ["C Programming", "Notes", "Exam Revision"],
  popular: false,
}
```

3. Run `npm run check-resources` to confirm there are no typos or missing files.
4. Rebuild (`npm run build`) or push to GitHub for Netlify to redeploy.

### Add a new subject

1. Open `data/subjects.ts` and add a new `Subject` object with a unique `slug`.
2. Reference that `slug` inside `data/resources.ts`.

### Pair Hinglish and English versions

Give both resource entries the same `pairId` string (with different `language` values). The website automatically displays a quick **Switch to English / Hinglish** button on both resource cards and the PDF viewer page.

---

## Deploying to Netlify

`netlify.toml` is already configured:

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **PDF headers:** served with `Content-Type: application/pdf` and caching
- **Custom 404:** redirects unknown paths to `/404.html`

Connect your GitHub repository in Netlify (or deploy the `out/` folder directly with Netlify Drop).
