# Spice Garden — Restaurant Website

React + Tailwind CSS. Single-page site with smooth-scroll navigation between
Home, Menu, About Us, Gallery, and Contact. No backend/database required.

## 1. Install

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## 3. Build for production

```bash
npm run build
```

This creates a `dist/` folder — upload its contents to any static host
(Netlify, Vercel, GitHub Pages, cPanel, etc.).

## 4. Customize before going live

- **WhatsApp number**: search for `919999999999` in `src/components/Navbar.jsx`,
  `Hero.jsx`, `Contact.jsx`, and `WhatsAppButton.jsx` — replace with your
  number in international format, no `+` or spaces (e.g. `919812345678`).
- **Google Maps**: go to Google Maps → search your restaurant → Share →
  Embed a map → copy the `src` URL → paste into `src/components/GoogleMap.jsx`.
- **Menu items & prices**: edit the `items` array in `src/components/Menu.jsx`.
- **Photos**: swap the Unsplash URLs in `Hero.jsx`, `TodaysSpecial.jsx`,
  `About.jsx`, and `Gallery.jsx` with your own food photography.
- **Reviews, hours, address, socials**: edit `Reviews.jsx` and `Footer.jsx`.
- **Colors/fonts**: all design tokens live in `tailwind.config.js` under
  `theme.extend.colors` and `fontFamily`.

## Notes on the contact form

Since there's no database or backend, the contact form forwards the
submitted details straight to WhatsApp as a pre-filled message. If you'd
rather receive emails, swap the `handleSubmit` logic in `Contact.jsx` for a
form service like Formspree or EmailJS (both work without a backend).
