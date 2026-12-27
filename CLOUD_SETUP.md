# Google login and cloud sync — configuration checklist

This branch is deliberately not a production deployment yet. No Google credentials, Supabase project, or Netlify environment values are committed. Guest mode works without cloud configuration.

## 1. Database and auth (Supabase)
- Use/create a Supabase project under the site owner's account. Confirm pricing before provisioning anything paid.
- Apply `supabase/001_study_progress.sql` as a migration. It creates one revisioned row per authenticated user and enables row-level security. Anonymous users cannot read/write the table; authenticated users can access only their own row.
- Google OAuth setup: https://supabase.com/docs/guides/auth/social-sign-in/auth-google
- Create a **Web application** OAuth client in Google Auth Platform, set the actual Netlify origin under authorized origins, and add the exact Supabase callback URL displayed in the Google provider settings as the authorized redirect URI. Enable Google in Supabase Auth with the client ID and secret. Store the Google secret only in Supabase, never in frontend files, GitHub, or chat.
- In Supabase Authentication > URL Configuration, use the existing Netlify production URL as Site URL and allow its exact callback URL (the site root, normally ending in /). If necessary add an exact test deployment URL temporarily. Avoid broad wildcard redirects.
- Use the project URL and **publishable key** (or legacy anon key) for the browser. Do NOT use a service role key.

## 2. Netlify
- Configure the existing site to deploy from this branch for testing; do not overwrite the main production site until authentication and data preservation are verified.
- Set build environment variables `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. They are public client config, not Google credentials. The build command is `npm run build`, publish directory `dist`. The build bundles the Supabase client and writes public config dynamically.
- Verify `npm install`, `npm test`, and `npm run build` in the deployed build environment.
- Confirm Google login on desktop and mobile using the same Google account, with two independent browser contexts. Verify a second Google account cannot see the first account's history.

## 3. Preserve existing data
- On the original Netlify URL and original computer browser, use **Lịch sử làm bài → Xuất bản sao dữ liệu** before changing anything.
- Sign in **on the original computer first**. If this account has no cloud record, there is a confirmation before copying the guest state. The original guest state remains unchanged.
- Wait until "Đã đồng bộ" appears; then sign in on the phone using the same account and exact website URL.
- New attempts, scores, answer statistics, bookmarks, wrong-answer mastery, and the active attempt are saved per account. Only one active attempt is supported per account.
- If two devices change a snapshot before syncing, the revision check blocks overwrites. Export both versions and select which to keep; the unselected snapshot is also saved in a recoverable local cache. There is no automatic history merge on a conflict.
- For existing guest data on a second device with an existing cloud record, the guest data stays intact and is not silently merged or uploaded. Export it if necessary before signing in.
- If offline, account progress already cached on that device remains available and can retry synchronization. A first sign-in requires connectivity.
- Verify with tests and actual devices before production merge. The mocked coordinator tests do not replace live OAuth/RLS checks.

## 4. Local tests
`npm test` (Node.js). Without credentials, `npm run build` generates guest-only config. Do not commit generated config or SDK files containing production values; the checked-in files are empty placeholders.

