# THE LAST WITNESS — 3D Detective Mystery

A playable first-person 3D detective mystery built with Three.js. This project is designed to be uploaded to GitHub and hosted with GitHub Pages.

## Run locally
Because this project uses JavaScript ES modules, open it through a local web server (not by double-clicking `index.html`).

### Option A — Python
```bash
python -m http.server 8000
```
Then open http://localhost:8000

### Option B — VS Code
Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Run on GitHub Pages
1. Create a GitHub repository named `the-last-witness`.
2. Upload the contents of this ZIP (the `index.html`, `style.css`, `game.js`, and README should be at the repository root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for the Pages deployment and open the published URL.

## Controls
- **W A S D** — move
- **Mouse** — look around (click the game to recapture mouse)
- **E** — interact with nearby evidence or suspects
- **N** — open investigation notebook
- **ESC** — close an interview/notebook or release mouse

## What is included
- First-person 3D environment with five connected manor spaces
- Five 3D humanoid suspect characters
- Six collectible evidence objects
- NPC interview interface with character-specific dialogue
- Evidence notebook and suspect list
- Final accusation and two outcome variations
- No build step and no paid service required

## Notes and limitations
- Three.js is loaded from jsDelivr, and fonts are loaded from Google Fonts, so the first run requires an internet connection.
- The characters and environment are procedurally assembled from 3D geometry. They are fully 3D in the game, but are stylized placeholder-quality models rather than professionally sculpted, motion-captured characters.
- The dialogue is authored branching game dialogue, not a live LLM connection. No API key is needed.
- This is a complete playable prototype / foundation, not a commercial AAA production. It is intentionally structured so you can expand the art, animation, story, and AI systems.
