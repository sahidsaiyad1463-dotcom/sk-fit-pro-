SK FIT PRO v2 - Installable PWA package

FILES
- index.html: app
- manifest.webmanifest: install metadata
- sw.js: offline app-shell cache
- icon-192.png and icon-512.png: app icons

IMPORTANT
1. This is a Progressive Web App (PWA), not a signed native APK.
2. To install as an app on Android, host these files on an HTTPS static host.
3. Food search has an offline built-in sample Indian-food database. Generic cooked foods are estimates and vary by recipe/portion.
4. Online branded-product search uses Open Food Facts and requires internet. Product data is community-contributed; verify package labels.
5. User logs are stored in browser localStorage on the device. Export backups regularly. Clearing browser storage can erase data.
6. Browser reminders currently work only while the app page is active and notifications are permitted. This build does not guarantee alarms when Android/browser is closed or force-stopped.
7. Do not put private personal data in the public hosting repository. The repository contains app code only; food/workout logs stay in the browser on the device.

FREE INSTALL VIA GITHUB PAGES (PHONE)
1. Sign in/create a GitHub account at https://github.com/
2. Create a new repository named sk-fit-pro. Public is okay for hosting app code; do not upload personal backup files.
3. Upload the five package files from this ZIP to the repository root: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
4. Open repository Settings -> Pages.
5. Under Build and deployment, choose Deploy from a branch; branch main; folder /(root); Save.
6. Wait for the Pages URL shown there (usually https://YOUR-USERNAME.github.io/sk-fit-pro/).
7. Open that URL in Chrome on Android. Menu (three dots) -> Install app or Add to Home screen -> Install.
8. Open SK FIT PRO from its new home-screen icon.

UPDATES
When replacing files with a newer version, upload/commit the new files. Reopen the installed app online to receive the update. If an old cached version remains, close/reopen or clear the site's cache from Chrome settings.
