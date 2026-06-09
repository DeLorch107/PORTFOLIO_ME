# Ibrahim Elorch · Portfolio Supply Chain × Data

Single-page portfolio, dark theme, built for alternance recruiters. Pure HTML, CSS and vanilla JavaScript: no build step, no dependencies.

## Files

```
index.html    Page structure and content (French)
styles.css    Design tokens, dark theme, responsive and print styles
script.js     Scroll-spy nav, reveal animations, animated KPI counters
photo.jpeg    YOUR photo (you add this file, see checklist below)
README.md     This file
```

All files must stay at the **root** of the repository (Vercel looks for `index.html` there).

## Before deploying: your checklist

1. **Add `photo.jpeg`** at the root. Recommended: portrait orientation (4:5 ratio works best), at least 600px wide, under 500 KB. If the file is missing, the site shows an "IE" monogram instead of breaking.
2. **Add your CV PDF** at the root, named exactly `CV_Ibrahim_Elorch.pdf` (two buttons link to it). If you prefer not to publish the CV, delete the two "CV (PDF)" buttons in `index.html`.
3. **Verify the LinkedIn URL.** The site currently points to `https://www.linkedin.com/in/ibrahim-elorch/`. Open your LinkedIn profile, copy the exact URL, and replace it in the two places it appears in `index.html`.
4. **Confirm the availability and mobility lines** in the hero (`Septembre 2026`, `France entière`) and in the Contact section. Adjust if your dates or mobility change.

## Deploy with GitHub + Vercel

1. **Create the repository.** On GitHub, create a new repo (for example `ibrahim-portfolio`) and upload the files at the root. Drag and drop works in the GitHub web interface ("Add file" > "Upload files").
2. **Import into Vercel.** Go to [vercel.com](https://vercel.com), sign in with GitHub, click "Add New..." > "Project", and select the repository.
3. **Deploy with default settings.** Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click "Deploy".

You get a live `*.vercel.app` URL in about a minute. Every push redeploys automatically. You can later add this URL to your CV header, your LinkedIn profile, and your cold-outreach emails: it gives recruiters a fast, polished way to scan your profile.

## Customizing

- **Colors**: all tokens are at the top of `styles.css` in the `:root` block. The two accents are `--flux` (teal, data/flow) and `--signal` (amber, action/alert).
- **Content**: edit text directly in `index.html`. Sections are marked with comments (`HERO`, `01 IMPACT`, etc.).
- **KPI numbers**: each tile in the Impact section sets its value with `data-target` (the visible number is also written in the HTML, so the site works without JavaScript).
- **The flow pipeline** under the hero is an inline SVG; node labels are plain `<text>` elements you can edit.

## Quality notes

- Responsive from 360px to desktop; the nav collapses into a scrollable bar on mobile.
- Respects `prefers-reduced-motion`: counters, pulses and flow animation are disabled for users who request it.
- Keyboard friendly: skip link, visible focus styles, semantic landmarks.
- Print stylesheet included: the page prints as a clean light-background document.
