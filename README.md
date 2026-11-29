# Md Shahinur Rahman — Professional Portfolio

## Project structure
- `index.html` — page structure
- `css/style.css` — all styles and responsive layouts
- `js/data.js` — editable starter portfolio content
- `js/app.js` — rendering, Admin Dashboard, LocalStorage, import/export
- `photo/sajeeb.png` — default profile image

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser. For the best development experience, use VS Code with the Live Server extension.
3. Click **Admin** to edit your content.

## How to update your information
- Open **Admin → Profile & Links** to update your name, headline, introduction, About text, email, phone, location, CV URL and profile photo path.
- Use the other tabs to add, edit or delete education, experience, skills, projects, achievements and coding profiles.
- Use **Sections** to show or hide portfolio sections.
- Click **Save all changes** after editing.
- Use **Export JSON** to back up your content. Use **Import JSON** to restore it in another browser.

## Add your photo and CV
- The default profile photo is `photo/sajeeb.png`. To use another image, set the Profile photo path in Admin.
- Put your CV PDF in `assets/` (for example `assets/shahinur-rahman-cv.pdf`) and set the Resume URL / file path to that path.

## Important publishing note
This is a static front-end portfolio. Admin edits are stored in the current browser using LocalStorage. They do not automatically sync to other devices or update the hosted website for every visitor. To publish changed content, export the JSON and import it in the target browser, or update `js/data.js` / connect a backend such as Firebase or Supabase for shared online editing. Do not store passwords or sensitive private information in this front-end admin panel.

## Before publishing
1. Replace any missing email, phone, social, coding profile and resume links.
2. Add your own profile image and CV.
3. Verify every certificate and project link.
4. Test the site on desktop and mobile.
5. Publish the folder to GitHub Pages, Netlify or another static hosting service.
