# KUBER88 Card Studio

A static HTML/CSS/JavaScript employee card generator. All employee details and profile photos are processed in the browser; no backend, accounts, or external dependencies.

## GitHub Pages

1. Extract the GitHub Pages ZIP.
2. Create a new GitHub repository.
3. Upload the extracted `index.html`, `style.css`, `app.js` and entire `assets/` folder to its root.
4. In the repository, go to Settings → Pages. Under Build and deployment, set Source to Deploy from a branch, select main, then /(root), and save.
5. Open the GitHub Pages URL once GitHub finishes deployment.

## Use

Fill in employee name, post, job type, department, employee ID, phone, and email. Upload a photo, select horizontal/vertical and neon green/red, then download PNG or print.

The defaults are illustrative placeholders, not actual staff records. The generator does not retain data when the page reloads.

## Role and duty cards

Select Founder, CEO, Cashier, Customer Service, Manager or Other/Custom. The role preset fills the editable position and department. Staff duty cards can include a duty date, Bangladesh time, two scheduled shifts, and optional actual clock-in/out times. The split-shift preset fills 05:00–10:00 and 20:00–01:00; attendance is entered separately. Overnight durations are calculated automatically. Use the duty toggle to include or exclude that section; actual attendance is never invented.

## Signature

Upload a PNG, JPG or WebP signature image (up to 10 MB). For dark handwriting on white paper, the enabled White Ink option removes the light background and turns the signature white for contrast. Disable it to retain the original image. The signature appears in the bottom-right of landscape cards and below the information on portrait cards. It is processed locally, never sent to a server.

## Minimal official ID design

Thin outline, no corner brackets, no decorative footer bar. Leave Job Type empty to hide it. Enter an optional Issue Date, Valid Until, and Official Website. Use your company email if available and select Authorized Signature only for a signature you have permission to use. The verification URL generates an actual local QR code linking to the given address, but the generator does not validate the employee or create a verification database. Only supply an existing, company-approved verification URL. QR generation is bundled offline with its license in assets.
