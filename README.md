# Student Services Marketplace — Web Development I

Project 2: Student Services Marketplace (11 pages, HTML + CSS + JavaScript + Bootstrap 5).

## Structure
- `index.html` + the `html/` folder (10 pages)
- `css/style.css` — styling
- `js/data.js` — services and categories data
- `js/app.js` — forms (validation + saving) and the home page cards
- `js/vue-app.js` — the Services and Service Details pages built with **Vue 3** (Front-End Framework bonus)
- `js/db.js` — storage layer (Firestore or localStorage)
- `js/firebase-config.js` — Firebase settings (Firestore bonus)
- `js/vendor/vue.global.prod.js` — local copy of the Vue library

## Enabling Firebase (Firestore bonus)
1. Create a project at https://console.firebase.google.com
2. Build > Firestore Database > Create database (Test mode)
3. Project settings > Your apps > Web (`</>`) and copy the config
4. (Already done: project student-market-d7bea) — the settings are in `js/firebase-config.js`. The Firestore Test mode rules expire on 12-01-2027.

Form submissions are stored in these collections: `requests`, `services`, and `messages`.
Services added from the "Add Service" page appear immediately on the Services page.
If Firebase is not enabled, data is saved in the browser (localStorage) and the site still works normally.

## Uploading to the university server
Upload the folder contents as they are (without changing the folder structure) and make sure `index.html` is in the root.
