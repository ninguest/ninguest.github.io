# Portfolio Source (SvelteKit + Tailwind CSS)

This folder contains the source code for your digital portfolio and printable resume.

## How to Update Your Info & Projects

1. Open `src/lib/data/portfolio.ts` — this is the **single source of truth** for both your portfolio (`index.html`) and your printable resume (`resume.html`).
2. Edit your profile, skills, experience, education, or projects.
   - Set `featured: true` on any project to spotlight it at the top of the Projects section.
   - Set `showOnResume: true` (and `resumeBullets`) on any project to include it in your printable resume.
3. Preview locally:
   ```bash
   npm run dev
   ```
4. Build and publish to `../myportfolio/`:
   ```bash
   npm run build
   ```
5. Commit and push to GitHub — GitHub Pages serves `myportfolio/` automatically!
