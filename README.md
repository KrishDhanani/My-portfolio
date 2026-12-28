# Krish Dhanani — Portfolio

A responsive, static portfolio for AI engineering and backend work. The homepage has a portrait-led landing, bottom-up entrance motion, scroll reveals, an orange dot cursor on desktop, and project case-study dialogs. Motion respects reduced-motion preferences.

## Run locally

```bash
python3 build_site.py --serve
```

Open <http://localhost:8000>. The script builds the site into `dist/` before serving it. Restart it after changing files. A plain `python3 -m http.server 8000` preview also works: the page reads that server’s `cv/` directory listing and finds the single PDF.

## Update the CV

Keep exactly **one PDF** in [`cv/`](cv/). Its filename can be anything. To replace the CV, remove the old PDF and add the new one there. `build_site.py` copies that file to `dist/cv/current.pdf`, which is the stable URL used by every CV link. The build stops with a clear error if the folder contains zero or multiple PDFs.

## Update content

Edit `content.js` for projects, skills, and the journey timeline. Project cards and case studies render from the `projects` array. The introductory and About text is in `index.html`.

## Publish with GitHub Pages

In the repository, select **Settings → Pages → Build and deployment → Source: GitHub Actions** once. The workflow in `.github/workflows/pages.yml` builds and publishes the site on each push to `main`. Future CV updates need only the PDF swap in `cv/` and a push. Review the included CV before publishing it publicly.

The landing clock and displayed year use the Europe/Berlin timezone and refresh while the page is open.
