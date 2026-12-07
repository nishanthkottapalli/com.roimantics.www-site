# ROImantics website — v0.1.0

Static, responsive website for ROImantics. No build step, framework, external fonts, analytics or runtime dependencies.

## Local preview

Run `python3 -m http.server 8000` at the repository root and open `http://localhost:8000/`.

## Structure

- `index.html`: public website, semantic sections and metadata
- `assets/brand/`: approved Heritage wordmark and sketched heart SVGs; original vector geometry retained
- `assets/css/brand.css`: approved Signature palette
- `assets/css/site.css`: responsive layout, light and dark themes
- `assets/js/site.js`: theme toggle and copyright year
- `.github/workflows/deploy-gh-pages.yml`: existing Pages workflow

## Deployment

In repository Settings → Pages, select **GitHub Actions** as the source if not already selected. The existing workflow runs on pushes to main and supports manual dispatch.

Expected project URL: https://nishanthkottapalli.github.io/com.roimantics.www-site/

No CNAME or DNS changes are included. Use the project URL until custom domain ownership and DNS configuration are confirmed.

## Launch notes

The site uses the agreed ROImantics business positioning. The two technology products are explicitly labelled planned; no customers, metrics, testimonials or product launch claims are invented. The editorial headlines and Georgia/system-font supporting typography are proposed implementation choices. Public contact details have not been supplied, so no email, contact form or external social link is published; add an approved channel before promoting enquiries. Public site copy avoids personal/legal details pending confirmation for publication.
