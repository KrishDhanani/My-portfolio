"""Build the static site, resolving the single PDF in cv/ to a stable URL."""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "dist"
SOURCE_FILES = ("index.html", "style.css", "app.js", "content.js")


def build() -> Path:
    candidates = sorted(path for path in (ROOT / "cv").iterdir()
                        if path.is_file() and path.suffix.lower() == ".pdf")
    if len(candidates) != 1:
        raise SystemExit(
            f"Expected exactly one PDF in cv/, found {len(candidates)}. "
            "Remove the old CV before adding the new one."
        )

    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for name in SOURCE_FILES:
        shutil.copy2(ROOT / name, OUTPUT / name)
    shutil.copytree(ROOT / "assets", OUTPUT / "assets")
    (OUTPUT / "cv").mkdir()
    shutil.copy2(candidates[0], OUTPUT / "cv" / "current.pdf")
    print(f"Built {OUTPUT} using cv/{candidates[0].name}")
    return OUTPUT


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--serve", action="store_true", help="Serve the built site locally")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    output = build()
    if args.serve:
        handler = partial(SimpleHTTPRequestHandler, directory=str(output))
        with ThreadingHTTPServer(("", args.port), handler) as server:
            print(f"Preview at http://localhost:{args.port}")
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                print("Preview stopped")


if __name__ == "__main__":
    main()
