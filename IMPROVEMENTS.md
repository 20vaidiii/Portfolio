# Portfolio polish update

## What changed
- Reworked the global design system for more consistent spacing, readable typography, soft pastel gradients, subtle texture, and responsive behavior.
- Added a thin animated scroll-progress indicator and a floating back-to-top control.
- Simplified the app shell and removed duplicate outer section IDs so in-page navigation can target each section correctly.
- Added a branded footer and updated page title, description, theme color, and favicon.
- Preserved the existing React sections and GSAP animations rather than replacing your content.

## Before you publish
1. Replace `your-email@gmail.com` in `src/sections/Contact.jsx` with your real email address.
2. Replace the generic GitHub and LinkedIn URLs in `src/sections/Contact.jsx` with your profile URLs.
3. Check that `public/profile.jpg` is your preferred portfolio photo.
4. Run `npm install` and then `npm run dev` from the `Portfolio` folder.
5. Run `npm run build` before deploying.
