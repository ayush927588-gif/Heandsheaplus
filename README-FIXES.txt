HE & SHE A+ UNISEX SALON — FIXED WEBSITE PACKAGE

This package is based on the Phase 2 Supabase services ZIP.

Fixes applied in this pass:
- Fixed broken Services navigation links that pointed to a non-existent services.html page.
- Fixed service cards on category pages so the Book button selects the correct service.
- Added the Kids category consistently to admin service category selectors.
- Made the online service catalogue correctly show an empty state instead of silently reverting to stale browser-only services.
- Preserved service sort order when editing records.
- Added validation for service name, category, and non-negative price before saving.
- Removed misleading service-photo file-upload controls; this build supports hosted image URLs for service photos. The other photo/video admin areas remain browser-local in this phase.
- Removed a duplicate booking note field from the Supabase submission payload.
- Checked inline JavaScript and the two Supabase integration scripts for syntax errors.
- Checked local page/file references; no missing local references remain.

PUBLISHING:
1. Keep a backup of your current GitHub repository.
2. Extract this ZIP.
3. Upload the files INSIDE Heandshesalonassam-main to the ROOT of your existing GitHub repository, replacing matching files.
4. Keep unrelated repository files.
5. Commit the changes and wait for GitHub Pages to deploy.

SUPABASE:
- This package still expects your existing Supabase project, tables, salon_admins allow-list, and is_salon_admin() function to remain in place.
- Keep supabase-migration-phase2.sql available and run it in Supabase SQL Editor if it has not already been run.
- The website has not been live-tested against your Supabase project from this editing environment. After publishing, test a booking, admin sign-in, and one service edit.
- Service photos use hosted image URLs in this phase. Gallery/header/franchise photo and video management are not yet synchronised across devices.
- Never put a Supabase secret/service_role key in browser files. The publishable key in supabase-config.js is designed for browser use.

ADMIN WEBSITE EDITOR (ADDED)
- admin.html now includes a visual Website editor tab. Select a page, click a text/image/button in the preview, change its text, media URL, link, alt text, or background image URL, then save.
- Public pages load site-content.js and apply saved content overrides from Supabase.
- IMPORTANT: Run supabase-migration-site-content.sql in Supabase SQL Editor once before using the Website editor. It creates the site_content table with public read and salon-admin-only write policies.
- The editor changes page content/media/links; it does not let administrators rewrite page layout, CSS, JavaScript functionality, authentication, database policies, or arbitrary code. Service catalogue and bookings remain in their dedicated admin tabs.
- Image/video files should be uploaded to a trusted public media host or Supabase Storage, then paste the public URL into the editor. The visual editor stores URLs, not large binary uploads.
