SK FIT PRO - VERSION 4

What's new:
- Interactive front/back muscle explorer with drag rotation and front/back controls.
- Muscle group selection linked to the existing exercise guide library and add-to-workout flow.
- Food search with food thumbnails, nutrition per 100 g, quantity shortcuts, and meal categories.
- Expanded starter food database with Indian meals, staples, fruits, vegetables, dairy, oils, snacks and more.
- Meals & Recipes page with breakfast, lunch, dinner and snacks filters.
- 12 recipe cards with ingredient quantities, measured oil, cooking steps and approximate nutrition.
- About page: Created by Sahid Saiyad (no photo).
- Service worker cache bumped to v4.

Important notes:
- Existing localStorage key is unchanged to preserve existing records. Export a backup before updating as a precaution.
- Food values and recipe nutrition are estimates per 100 g or per serving and vary by recipe, brand and cooking method. Use package labels where available.
- Food/recipe photos are loaded from Unsplash over the internet; they may not show offline.
- Open Food Facts online product search needs internet.
- Muscle explorer is an interactive illustrated front/back map with drag rotation, not a medical-grade 3D anatomical model. The muscle buttons open matching exercise groups.
- Existing browser reminders still are not guaranteed when the app is closed.

Upload the CONTENTS of this folder to the GitHub repository root and replace files with matching names. Do not upload the enclosing folder or ZIP file.


Version 4.1 Real 3D anatomy: uses the Écorché GLB model by Charleeh, licensed CC BY-SA 4.0. The 3D model is streamed from jsDelivr on first load, so internet is required. Drag to rotate, pinch to zoom, tap a muscle mesh, and switch superficial/deep/all layers. Educational use only, not medical advice.


VERSION 4.2 UPDATE
- Fixed Three.js module resolution using an import map (the controls/loaders import the bare 'three' module).
- Added 10 distinct exercise variations to each selectable group: Chest, Back, Shoulders, Biceps, Triceps, Legs and Core. Existing exercises are retained.
- Recipe cards now request dish-specific food imagery by recipe name/search phrase instead of reusing broad generic food photos. Image search requires an internet connection.
- Service worker cache version updated to v4-2.

IMPORTANT 3D MODEL NOTE
The anatomical GLB is still hosted remotely on jsDelivr and requires internet on first load. This package corrects the browser module-resolution problem that can prevent the 3D viewer from starting. Actual loading speed also depends on the phone, browser, network and CDN availability.


VERSION 4.2 UPDATE
- Fixed Three.js module resolution using an import map (the controls/loaders import the bare 'three' module).
- Added 10 distinct exercise variations to each selectable group: Chest, Back, Shoulders, Biceps, Triceps, Legs and Core. Existing exercises are retained.
- Recipe cards now request dish-specific food imagery by recipe name/search phrase instead of reusing broad generic food photos. Image search requires an internet connection.
- Service worker cache version updated to v4-2.

IMPORTANT 3D MODEL NOTE
The anatomical GLB is still hosted remotely on jsDelivr and requires internet on first load. This package corrects the browser module-resolution problem that can prevent the 3D viewer from starting. Actual loading speed also depends on the phone, browser, network and CDN availability.
