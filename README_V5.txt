SK FIT PRO V5.0 UPDATE PACK — WITH INTERACTIVE 3D ANATOMY

This pack adds the V5 features as an add-on and replaces the old anatomy panel with the author's interactive human-muscle-rig web viewer.

FILES
- v5-update.js
- assets/sk-fit-pro-v5-logo.png
- README_V5.txt

MOBILE GITHUB INSTALL
1. Extract this ZIP on your phone.
2. Upload v5-update.js to the ROOT of your GitHub repository.
3. Upload assets/sk-fit-pro-v5-logo.png to the repository's assets/ folder.
4. Open index.html in GitHub and tap Edit.
5. Find the final </body> tag. Add this line immediately ABOVE it:
   <script src="./v5-update.js"></script>
6. Commit changes, wait for GitHub Pages to publish, then refresh the app.

V5 FEATURES
- Interactive human anatomy viewer: 360-degree rotation, zoom, selectable anatomy structures and layer controls, hosted by the model author.
- Multi-set workout tracker: independent weight/reps per set; edit/delete.
- Personal calorie estimator: age, sex, height, weight and activity; maintenance/loss/gain estimates.
- Editable meal plan rows.
- Food log with optional photo, calories, protein, carbs, fat; edit/delete.
- SK FIT PRO logo.

IMPORTANT 3D DETAILS
The 3D model viewer is loaded from https://robin38n.github.io/human-muscle-rig/ (the author's public web viewer). It requires an internet connection. The viewer provides the model's own anatomy/layer controls and structure selection. It is not bundled offline in this ZIP.
Model licence/credit: human-muscle-rig © 2026 Robin Neubauer, licensed CC BY 4.0; adapted from BodyParts3D, © Database Center for Life Science, CC BY 4.0.
License details: https://github.com/robin38n/human-muscle-rig

DATA SAFETY
This add-on uses a separate localStorage key `skfitpro_v5_addon`. It does not delete or overwrite the old app's stored records. Existing 3D panel is replaced visually by the interactive viewer.
Calorie results are estimates, not medical advice. Avoid aggressive calorie restriction.

NOTE
Because the model author's web viewer is hosted externally, its interface and availability are controlled by that project. Test the iframe on your phone after publishing. If the host blocks embedding in a browser, use the included "Open 3D viewer full screen" link.
