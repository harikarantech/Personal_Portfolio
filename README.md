# Hari | Editorial Software Engineering Portfolio

A zero-dependency, luxury editorial static portfolio built with semantic HTML5, modern CSS custom properties, and vanilla JavaScript. No build step required.

## Color System
- `#0B0F14` — Midnight Obsidian canvas & deep surfaces
- `#F4FFF6` — Crisp Mint-White typography & hairlines
- `#C0FF3E` — Electric Lime primary actions & emphasis
- `#4361EE` — Cobalt Blue secondary accents, telemetry & ambient depth

## Quick Start & Deployment
- **Preview locally:** Open `index.html` directly in any modern browser.
- **Deploy:** Drag and drop this folder onto **Vercel**, **Netlify**, or **GitHub Pages**.

## Customizing Your Details
1. **Links, Skills, Projects & Timeline (`script.js`):**
   - Edit `CONFIG` at the top of `script.js` with your real `emailAddress`, `email` (`mailto:...`), `github`, and `linkedin` URLs.
   - Update `PROJECTS` with your GitHub repository URLs (`gh`), live demo URLs (`live`), and optional 16:10 screenshots (`img`, e.g. `"assets/helyara.webp"`).
   - Add internships, hackathons, or certifications to the `TIMELINE` array in `script.js`.
2. **Theme Tokens (`style.css`):**
   - Color and font variables live in `:root` at the top of `style.css` (`--bg`, `--text`, `--accent`, `--cobalt`, `--serif`, `--sans`, `--mono`).
3. **Portrait (`assets/portrait.webp`):**
   - Replace `assets/portrait.webp` with any 4:5 portrait photograph while keeping the same filename.
