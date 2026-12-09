HE & SHE A+ UNISEX SALON — PHASE 2

This update adds shared service and price management using Supabase.

BEFORE UPLOADING:
1. Open Supabase Dashboard > SQL Editor > New Query.
2. Open supabase-migration-phase2.sql, copy all its contents, paste into SQL Editor, and press Run.
3. Confirm the query succeeds.

PUBLISH TO GITHUB:
1. Extract this ZIP.
2. Open the Heandshesalonassam-main folder.
3. Upload the files INSIDE that folder to the ROOT of the existing GitHub repository.
4. Replace matching files when prompted; do not delete unrelated repository files.
5. Commit changes and wait for GitHub Pages to deploy.

WHAT THIS PHASE ADDS:
- Service list is loaded from Supabase on public pages.
- Admin can add, edit, change category/price/description/image URL, and delete services.
- Existing starter services are copied to Supabase the first time an authorised admin signs in, only if the services table is empty.
- Public pages show active services. Changes saved in Supabase are shared across devices.

IMPORTANT:
- This update does not yet move gallery/header/franchise media or salon settings into Supabase.
- Service photo upload is not enabled in this phase; use an image URL in the service editor. Supabase Storage media management is a later phase.
- Test admin login and service changes after deployment. Keep the previous ZIP as a backup.
