# Krish Dhanani — Portfolio

A responsive, static portfolio for my AI engineering, backend, and computer vision work. It features an interactive neural orb, project case studies, a journey timeline, skills, competitions, and a 3D avatar. Clicking the avatar in the expanded network opens the About Me panel.

## Run locally

Serve this folder over HTTP so the JavaScript modules and avatar model can load:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Update content

Edit `content.js`:

- Add or update projects in `projects`. Each project can have `image`, `gallery`, `url` (source link), and `liveUrl` (deployed demo link) fields. Set `liveUrl` when a project is live; empty values show “Live demo · coming soon.”
- Add entries to `journey`, `skills`, and `competitions` in their matching arrays.
- Project preview art and category filters are generated from the project data.

The About Me text is in `app.js` in `showAbout()`.

## Avatar and Three.js

`avatar3d.js` creates the Three.js scene and loads `avatar.glb` through `avatar.js`. The avatar is clickable to open About Me and tracks the open project card with its head. Three.js and the GLTF loader modules are vendored under `vendor/` so the site does not need a build step or a CDN connection.

## Publish with GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/(root)`, then save.
5. Open the published URL shown on the Pages settings screen.

This is a static site: it has no build command. The CV is linked from the page and will be publicly accessible when the site is published; review its contents before deploying.
