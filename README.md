# Akhil & Co. — Website

A responsive, multi-page editorial website for `akhilco.in`, built as a static site for Cloudflare Pages.

## Pages
- `/` — Home
- `/services/` — Services
- `/packages/` — Packages and pricing
- `/work/` — Portfolio
- `/about/` — About
- `/contact/` — Project enquiry form
- `/privacy-policy/` — Privacy
- `/terms/` — Terms

## Deploy to Cloudflare Pages
1. Extract this ZIP.
2. Upload the project folder to a GitHub repository, or use Cloudflare Pages direct upload.
3. For Git-connected deployment, set the build command to **none** and the output directory to `/` (the repository root).
4. Add your custom domain `akhilco.in` in Cloudflare Pages and follow its DNS instructions.
5. Add the environment variables below if you want enquiry emails delivered.

## Enquiry email setup (Cloudflare Pages Functions + Resend)
The contact form posts to `/api/enquiry`. The included Pages Function validates the submission and sends an email through Resend.

Set these Cloudflare Pages environment variables:
- `RESEND_API_KEY` — your Resend API key
- `CONTACT_EMAIL` — the inbox that should receive enquiries
- `FROM_EMAIL` — a verified sender address on your domain, e.g. `Akhil & Co. <hello@akhilco.in>`

You must verify the sending domain with Resend and configure its DNS records before email delivery will work. Never put the API key in frontend JavaScript.

If these variables are not configured, the form shows a helpful setup error instead of pretending the enquiry was sent.

## Before launch
- Replace the sample portfolio concept cards with your real work or clearly labelled concept projects.
- Confirm package prices, scope, delivery estimates, taxes, payment terms and exclusions.
- Add your real WhatsApp number, business email and social links in `assets/site.js`.
- Review Privacy Policy and Terms with accurate business details and actual data practices.
- Test the form after configuring Resend.
- Add your own favicon and social preview image if desired.

## Editing
Most common business details and package data are in `assets/site.js`. Shared styles are in `assets/styles.css`.
