# Muhammad Nabeel — Portfolio

A fast, minimal, dark-themed portfolio built with **Next.js 14** and pure CSS Modules. No UI libraries. No bloat. Just clean code.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules + CSS Variables
- **Fonts**: Syne (display) + DM Mono (code/labels)
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → Open http://localhost:3000

# Build for production
npm run build
npm start
```

## Deploying to Vercel

### Option 1: Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
# Follow the prompts — it auto-detects Next.js
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click Deploy — done!

## Customization Checklist

Before deploying, update these files:

### `components/Hero.js`
- [ ] Update the "Available for work" date
- [ ] Your GitHub and LinkedIn URLs are already set

### `components/About.js`
- [ ] Replace `[Your University]` with your actual university name
- [ ] Update the stats (projects built, years of experience)
- [ ] Edit the bio paragraphs

### `components/Projects.js`
- [ ] Replace the 4 placeholder projects with your real projects
- [ ] Add actual GitHub repo links
- [ ] Add live demo links (deploy on Vercel first!)

### `components/Contact.js`
- [ ] Replace `your.email@gmail.com` with your real email

### `public/resume.pdf`
- [ ] Add your actual resume PDF here (it's linked from the Navbar)

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css      # Design system, animations, CSS vars
│   ├── layout.js        # Root layout + SEO metadata
│   └── page.js          # Main page assembly
├── components/
│   ├── Navbar.js + .module.css
│   ├── Hero.js + .module.css
│   ├── About.js + .module.css
│   ├── Skills.js + .module.css
│   ├── Projects.js + .module.css
│   └── Contact.js + .module.css
├── public/
│   └── resume.pdf       # Add your resume here
├── next.config.js
├── vercel.json
└── package.json
```

## Design System

Colors (defined in `globals.css`):
- `--bg`: #0a0a0a (near-black background)
- `--accent`: #e8ff47 (electric yellow-green)
- `--text`: #f0ede8 (warm white)
- `--text-muted`: #888

Fonts:
- Display/headings: **Syne** (Google Fonts)
- Monospace/labels: **DM Mono** (Google Fonts)
