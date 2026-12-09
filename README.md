# Akhil & Co. — Dark Editorial Website

A responsive multi-page creative-agency site for `akhilco.in`, styled with a charcoal / orange editorial direction inspired by the visual references supplied by the owner. It is an original Akhil & Co. design, not a copy of GRT Studios.

## Pages
- `/` Home
- `/services/` Services
- `/packages/` Packages and pricing
- `/work/` Selected work
- `/about/` About
- `/contact/` Project enquiry
- `/privacy-policy/` Privacy
- `/terms/` Terms

## Design details
- Near-black background, warm white type and orange accent `#ff6a2e`
- Large display typography with italic editorial serif accents
- Orange atmospheric glow panels and restrained hover motion
- Multi-column footer and responsive mobile navigation
- Desktop custom orange cursor with trailing ring and ambient glow; normal pointer on touch devices and reduced-motion settings

## Deploy / update through GitHub + Cloudflare Pages
1. Extract this ZIP.
2. In `Akhilm-ux/akhilco-website`, choose **Add file → Upload files**.
3. Upload the extracted contents, preserving folders, and replace the matching existing files.
4. Commit the changes on `main`. Cloudflare Pages should deploy from the connected repository.

Cloudflare Pages settings for this static site: framework preset `None`, build command blank, output directory `.` (repository root), root directory blank.

## Before advertising the site
- Replace the illustrative portfolio concept projects with real work, or keep them clearly labelled as concepts.
- Confirm pricing, package scope, delivery time and terms.
- Confirm that `hello@akhilco.in` is an active inbox or change it in `assets/site.js`.
- Add your WhatsApp number and Instagram URL to `assets/site.js`.
- The contact form endpoint is `functions/api/enquiry.js`. It requires Cloudflare Pages environment variables `RESEND_API_KEY`, `CONTACT_EMAIL`, and `FROM_EMAIL` for sending email via Resend. Verify your sending domain with Resend first. Do not expose API keys in frontend code.
- Review the privacy policy and terms to match your actual business and data practices.

## Editing
- `assets/styles.css`: layout, colours, typography, cursor and responsive rules.
- `assets/app.js`: shared navigation, footer, package cards, enquiry form and cursor behaviour.
- `assets/site.js`: email, social links and package data.
- Page-specific HTML files: page content.
