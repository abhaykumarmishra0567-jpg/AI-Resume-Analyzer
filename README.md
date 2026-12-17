# ResumeLens — Day 01/21
Browser-only resume matching with skill coverage, TF-IDF cosine similarity, keyword gaps, recommendations and JSON export. No backend, account, API key or runtime CDN. Text-based PDFs only; scanned documents require pasted text. Score is a heuristic, not a certified ATS score.

## Publish on GitHub Pages
1. Extract this ZIP. Create a public GitHub repository named `AI-Resume-Analyzer`.
2. Upload **all** extracted files including `.github/workflows/pages.yml` to the repository root on `main`. Do not upload the ZIP itself or a virtual environment.
3. In repository Settings → Pages → Build and deployment, select **GitHub Actions** (not Deploy from a branch).
4. Go to Actions → Deploy ResumeLens → Run workflow → main. The workflow runs tests, downloads the pinned PDF.js package from npm, copies it into the deployed site, and deploys to Pages. GitHub is the sole hosting service; npm is a build-time dependency only.
5. Open the URL displayed in the deployment or Settings → Pages.

## Local preview
Run `python -m http.server 8000` from this folder and visit http://localhost:8000. Paste-text and sample mode work without PDF.js. To enable PDF upload locally, run `npm install --no-save --ignore-scripts pdfjs-dist@4.10.38` and copy `build/pdf.min.mjs`, `build/pdf.worker.min.mjs`, `cmaps`, `standard_fonts` and `LICENSE` from `node_modules/pdfjs-dist` into `libs/` (rename LICENSE to PDFJS-LICENSE). No CDN is used. GitHub Actions performs this automatically for the hosted site.

## Tests
`node --test analyzer.test.mjs`

PDF.js is Apache-2.0 licensed. The application is MIT licensed. Uploaded documents are processed in browser memory; no resume content is sent to a server by this application.
