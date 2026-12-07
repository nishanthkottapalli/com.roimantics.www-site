# ROImantics website — v0.1.1

Static, responsive website for ROImantics. No build step, framework, external fonts or analytics. Optional Ionicons 8.1.0 web components load from a version-pinned CDN; text labels and core functionality work without them.

## Local preview

Run `python3 -m http.server 8000` at the repository root and open `http://localhost:8000/`.

## Structure

- `index.html`: public website, semantic sections and metadata
- `assets/brand/`: approved Heritage wordmark and sketched heart SVGs; original vector geometry retained
- `assets/css/brand.css`: approved Signature palette
- `assets/css/site.css`: responsive layout, light and dark themes
- `assets/js/site.js`: theme toggle and copyright year
- `.github/workflows/deploy-2-gh-pages.yml`: existing Pages workflow

## Deployment

In repository Settings → Pages, select **GitHub Actions** as the source if not already selected. The existing workflow runs on pushes to main and supports manual dispatch.

Expected project URL: https://nishanthkottapalli.github.io/com.roimantics.www-site/

No CNAME or DNS changes are included. Use the project URL until custom domain ownership and DNS configuration are confirmed.

## Launch notes

The site uses the agreed ROImantics business positioning. Public product names, section labels and About copy follow the latest owner edits; no new product availability, customer, metric or testimonial claims have been added. The editorial headlines and Georgia/system-font supporting typography are proposed implementation choices. Public contact details have not been supplied, so no email, contact form or external social link is published; add an approved channel before promoting enquiries. Public site copy avoids personal/legal details pending confirmation for publication.

## Icons

Ionicons v8.1.0 (MIT) outline variants: https://ionic.io/ionicons/usage#accessibility-outline

Decorative icons use `aria-hidden="true"`; the theme button retains its dynamic accessible label and visible text. Icon size and stroke width are controlled in CSS. The Heritage wordmark and sketched heart are separate brand artwork, not Ionicons. The CDN is an optional presentation dependency, not an application framework.
