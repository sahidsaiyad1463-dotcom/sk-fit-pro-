SK FIT PRO V5.1 UPDATE PACK

IMPORTANT: This is an add-on patch for the existing repository, not a replacement index.html. It does not modify your repository automatically.

FILES
- v5.1-update.js

INSTALL (Android phone)
1. Upload v5.1-update.js to the repository root (same folder as index.html).
2. Open index.html in GitHub editor.
3. Find the existing line: <script src="./v5-update.js"></script>
4. Replace that one line with: <script src="./v5.1-update.js"></script>
5. Commit the changes. Do not keep both script tags.
6. Reinstall/refresh the PWA after the Pages deployment completes.

WHAT CHANGES
- Removes the old 3D anatomy panel and old image/legacy exercise library panel from the visible Workout page.
- Adds muscle group -> muscle part -> 10 exercises per part, with starting position, performance cues, breathing and common mistakes.
- Replaces the old single-set form and V5.0 tracker with one multi-set tracker. Each set has independent weight and reps; edit/delete supported.
- Updates About version to 5.1 and adds the exact quote: “It won't happen in a day, but it will happen one day.”
- Updates browser page title to SK FIT PRO 5.1.

DATA
- Reuses localStorage key skfitpro_v5_addon and retains saved V5.0 multi-set workouts.
- Does not clear the existing app localStorage. Existing legacy single-set workout records are not migrated into multi-set entries.
- The V5.0 calorie planner and food logger are left untouched.

NOTE
Muscle regions are training targets, not completely separate muscles in every case (for example, upper/middle/lower chest are regions of pectoralis major). Compound exercises can train several muscles. Use controlled technique and stop if an exercise causes pain.
