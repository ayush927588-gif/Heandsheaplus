HE AND SHE A+ SALON — PUBLISHED ADMIN CONTENT FIX

What this fixes:
- Admin website-editor changes are saved in the Supabase site_content table.
- Every public page loads its saved changes from Supabase using the public publishable key.
- Public visitors can read published content without signing in.
- Only authenticated salon admins approved by public.is_salon_admin() can add, edit or delete content.
- After an admin saves a change, the admin preview reloads from the published database content.

REQUIRED ONE-TIME STEP:
1. Open the Supabase project connected to this website.
2. Open SQL Editor and create a new query.
3. Copy and run the complete contents of supabase-migration-site-content.sql.
4. Confirm it finishes successfully.

PUBLISHING:
1. Upload/replace the website files from this ZIP in the GitHub repository (keep the folder contents at the repository's published root, not nested inside an extra folder).
2. Wait for GitHub Pages deployment to finish.
3. Open the public website and hard-refresh/reload it.
4. Sign in at admin.html, open Website editor, change a page element and press Save selected change.
5. Open that public page in a private/incognito browser window to verify visitors can see the change.

IMPORTANT:
- Supabase stores the edits, so visitors on other devices can see them after the page loads.
- GitHub Pages does not need to be rebuilt for each text/image/link edit.
- This editor updates selected text, image/video source, links, alt text and background images. It does not replace the website's underlying HTML/CSS layout or JavaScript functionality.
- This ZIP has been checked locally, but it cannot be confirmed live until the SQL migration is run and the updated files are published to the connected GitHub Pages site.
