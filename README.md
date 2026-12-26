# Krish Dhanani Portfolio

A static, responsive portfolio with an animated neural sphere, project filters, case study dialogs, journey timeline and competition section.

## Run locally

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. The 3D avatar uses JavaScript modules, so open it through the local server.

The rigged avatar is loaded from `avatar.glb`. It needs a `Head` bone (and optionally a `Neck` bone) for gaze tracking. If the model fails to load, only the ring appears and the error is logged in the browser console.

## Add content

Edit content.js. Copy an existing object in the projects array and change its name, category, code, description, stack, details and date. An optional url field adds a project link to its case study. Categories and filter buttons update automatically. Add competitions and journey entries in their respective arrays.

Replace Krish-Dhanani-CV.pdf when your CV changes. The current CV contains personal contact details, including a street address. Review it before publishing.

## Publish

Upload the contents of this folder to any static hosting service, such as GitHub Pages or Cloudflare Pages. No build step is required.
