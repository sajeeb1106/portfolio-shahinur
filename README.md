# Md Shahinur Rahman — Professional Portfolio

## Project structure
- `index.html` — page structure
- `css/style.css` — all styles and responsive layouts
- `js/data.js` — editable starter portfolio content
- `js/app.js` — rendering, Firebase-backed Admin Dashboard, import/export
- `js/firebase-config.js` — public Firebase web-app configuration and admin email
- `firestore.rules` — public-read, admin-only-write database rules
- `photo/sajeeb.png` — default profile image

## Run locally
1. Extract the ZIP file.
2. Configure Firebase as described below.
3. Serve the folder over HTTP (for example, with VS Code Live Server); Firebase authentication does not work reliably from a `file://` URL.
4. Click **Admin**, sign in with the configured administrator account, and edit your content.

## Firebase setup (required for secure online administration)
1. Create a Firebase project and register a Web app. Copy its web-app configuration into `js/firebase-config.js`; replace every `REPLACE_...` value, including `adminEmail`.
2. In Firebase Authentication, enable **Email/Password** and create your own account from the Firebase console. Copy that user's UID into `adminUid` in `js/firebase-config.js` and keep the account private. Do not add a public sign-up form or share the password.
3. Create a Cloud Firestore database.
4. In `firestore.rules`, replace `REPLACE_WITH_ADMIN_EMAIL` and `REPLACE_WITH_ADMIN_UID` with the exact same administrator email and UID, then publish these rules in the Firebase console.
5. Add your website domain to Firebase Authentication's authorized domains and deploy the static site over HTTPS.
6. Sign in to **Admin** and click **Save all changes** to publish the current content. Thereafter, public visitors read it from Firestore; only the account matching the configured admin UID and email can write it.

The Firebase Web API key, admin email, and UID are public client configuration, not passwords. Firestore security rules—not a hidden button or client-side check—enforce write access for that one account. Never put a Firebase service-account/private key or your account password in this project.

## How to update your information
- Open **Admin → Profile & Links** to update your name, headline, introduction, About text, email, phone, location, CV URL and profile photo path.
- Use the other tabs to add, edit or delete education, experience, skills, projects, achievements and coding profiles.
- Use **Sections** to show or hide portfolio sections.
- Click **Save all changes** to publish edits to the live portfolio.
- Use **Export JSON** to back up your content. Use **Import JSON** to restore it in another browser.

## Add your photo and CV
- The default profile photo is `photo/sajeeb.png`. To use another image, set the Profile photo path in Admin.
- Put your CV PDF in `assets/` (for example `assets/shahinur-rahman-cv.pdf`) and set the Resume URL / file path to that path.

## Important security and publishing notes
- Without Firebase configuration and published Firestore rules, the site shows starter or browser-cached content and online admin sign-in is unavailable.
- Keep the administrator account private and use a strong, unique password. Firebase's public web configuration is expected to be visible in the browser.
- The database is readable by visitors so the public portfolio can render; writes are restricted by the admin UID and email in `firestore.rules`.
- Changes in the Admin editor are drafts until **Save all changes** successfully publishes them.

## Before publishing
1. Replace any missing email, phone, social, coding profile and resume links.
2. Add your own profile image and CV.
3. Verify every certificate and project link.
4. Test the site on desktop and mobile.
5. Publish the folder to GitHub Pages, Netlify or another static hosting service.
