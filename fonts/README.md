# Avenir Next (web fonts)

**Avenir Next** is a commercial font (Monotype / Adobe). It is not available as a free npm package.

To use it on all platforms (not just macOS):

1. **If you have a license**: Place your `.woff2` (or `.woff`) files here and name them:
   - `AvenirNext-Regular.woff2`
   - `AvenirNext-Medium.woff2`
   - `AvenirNext-DemiBold.woff2`
   The app will load them from `/fonts/` automatically.

2. **Adobe Fonts**: If your team uses Adobe Fonts, add the Adobe embed code in `index.html` and ensure the font family name matches `Avenir Next`. The existing CSS will use it.

3. **macOS only**: If you don’t add any files, the app still uses the system **Avenir Next** on macOS. Other platforms will fall back to system UI fonts.
