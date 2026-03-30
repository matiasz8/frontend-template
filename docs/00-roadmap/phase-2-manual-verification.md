# Phase 2 Manual Verification

Run these checks once Firebase client configuration is available.

## 1. Anonymous user is redirected from private page

1. Open `/dashboard` in a fresh anonymous session.
2. Confirm the app redirects to `/auth?next=%2Fdashboard`.
3. Confirm the auth page shows the continuation target.

Expected result:

- Anonymous access is blocked.
- Redirect target is preserved.

## 2. Sign-in continues to protected destination

1. From `/auth?next=%2Fdashboard`, click `Sign in with Google`.
2. Complete Google OAuth.
3. Confirm the app lands on `/dashboard` automatically.

Expected result:

- Auth state becomes `authenticated`.
- Post-login redirect reaches the protected page.

## 3. Authenticated user can access protected content

1. While signed in, open `/dashboard`.
2. Confirm the page renders user information and no redirect occurs.

Expected result:

- Protected content is visible.
- Session state is stable.

## 4. Sign-out returns to auth screen

1. From `/dashboard`, click `Sign out`.
2. Confirm the app returns to `/auth`.
3. Confirm protected content is no longer accessible without signing in again.

Expected result:

- Session is cleared.
- Access protection is enforced again.

## 5. Disabled configuration state does not crash

1. Run the app without `NEXT_PUBLIC_FIREBASE_*` values.
2. Open `/auth` and `/dashboard`.

Expected result:

- `/auth` remains usable as an informational screen.
- `/dashboard` does not crash; it shows disabled auth messaging.
