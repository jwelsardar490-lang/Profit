# RA RGB — Quotex bookmark bot package

## Package contents
- `ra-rgb.js` — injected bot script
- `assets/ra-rgb-logo.jpg` — cropped red emblem from the supplied reference
- `bookmarklet-template.txt` — short bookmarklet template
- `README.md` — deployment and setup notes

## Deploy
1. Upload the contents of this folder to a GitHub repository (keep the `assets` folder).
2. Create a Render **Static Site** from that repository.
3. Leave the build command empty and set the publish directory to `.` (repository root).
4. After deployment, verify that these URLs load:
   - `https://YOUR-SITE.onrender.com/ra-rgb.js`
   - `https://YOUR-SITE.onrender.com/assets/ra-rgb-logo.jpg`
5. Replace `YOUR-SITE.onrender.com` in `bookmarklet-template.txt` with your actual Render hostname and use the resulting one-line URL as the Chrome bookmark URL.

## Access key
The requested key is configured in the client script. Important: a key embedded in browser JavaScript is not secret and can be discovered by anyone who can load the script. It is a visual access gate only, not server-side authentication.

## Important behavior and limitations
- The bot adds the RA RGB emblem near a visible timeframe selector when it can detect one; otherwise it uses a lower-center fallback position. It can be dragged.
- Clicking the emblem opens the access gate. After unlocking, clicking it runs a six-second visual analysis.
- The analysis requests the existing `https://api.quantexbot.pro/v1/status` endpoint and displays a CALL/PUT result only if the response contains an unambiguous matching term. Otherwise it displays `NO CLEAR SIGNAL` or `API UNAVAILABLE`.
- The animation is visual only. It does not validate signal accuracy.
- This package intentionally does **not** auto-click Quotex BUY/SELL controls or place trades. The supplied bookmarklet contained automatic trade-button clicking based on heuristic text matching; that behavior can place unintended financial trades.
- The API may reject browser requests because of CORS, authentication, rate limits, or endpoint changes. In that case the bot will show `API UNAVAILABLE`.
- The script does not alter the chart, timeframe selection, account, or existing page theme.
