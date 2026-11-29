# Md Shahinur Rahman — Professional Portfolio

## Project structure
- `index.html` — page structure
- `css/style.css` — all styles and responsive layouts
- `js/data.js` — all public portfolio information
- `js/app.js` — portfolio rendering and theme/menu behavior
- `photo/sajeeb.png` — default profile image

## Run locally
Serve the folder over HTTP (for example, with VS Code Live Server).

## How to update your information
Edit `js/data.js`.

- Update the `profile` object for name, headline, introduction, About text, email, phone, location, CV and photo.
- Edit `education`, `experience`, `skills`, `projects`, `achievements`, `coding` and `socials` arrays.
- Change `sections` values to `true` or `false` to show or hide sections.

## Add your photo and CV
- The default profile photo is `photo/sajeeb.png`. Set `profile.photo` to another relative image path or public HTTPS URL.
- Put your CV PDF in `assets/` and set `profile.cv` to its relative path or public HTTPS URL.

## Before publishing
1. Replace placeholder profiles and missing links.
2. Add your own profile image and CV.
3. Verify every certificate and project link.
4. Test the site on desktop and mobile.
5. Publish the folder to GitHub Pages, Netlify or another static hosting service.
