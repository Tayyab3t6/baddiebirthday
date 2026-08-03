# Happy Birthday, Aqsa 💜

A cinematic, interactive birthday website built with plain HTML, CSS, and JavaScript — no frameworks, no build step. Deployable directly to GitHub Pages.

## Folder structure
```
BestFriendBirthday/
├── index.html
├── style.css
├── script.js
├── images/     ← put your real photos here
└── assets/     ← put your song file here
```

## Before you deploy — replace these placeholders

### 1. Photos (`/images`)
Add 7 photos with these exact filenames (or edit the `src` paths in `index.html`):
- `hero.jpg` — the floating photo in the hero section
- `photo1.jpg` through `photo6.jpg` — used across About, Gallery, and Memory Wall

Recommended: square-ish or portrait photos, at least 800px on the shortest side, compressed to keep the site fast (JPEG/WebP, under ~400KB each).

### 2. Music (`/assets`)
Add an MP3 file named `song.mp3` in `/assets`. The "Play our song" button in the final section will play it automatically once the file exists. No file? The button just shows a gentle prompt instead of breaking.

## Deploying to GitHub Pages
1. Create a new GitHub repository.
2. Upload the entire `BestFriendBirthday` folder contents (index.html, style.css, script.js, images/, assets/) to the repo root.
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", choose **Deploy from a branch**, select the `main` branch and `/root`, then save.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Notes
- Everything is vanilla HTML/CSS/JS — no build tools, no dependencies to install.
- The site is fully responsive (mobile, tablet, laptop, desktop) and respects `prefers-reduced-motion`.
- Custom cursor and mouse-parallax effects automatically disable on touch devices.
