# Titan Fitness Studio

A premium responsive fitness gym website built with React, Vite, React Router DOM, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- Five pages: Home, About, Membership Plans, Trainers, Contact
- Responsive desktop, tablet, and mobile layouts
- Premium dark visual system with a light mode toggle
- Animated route transitions and scroll reveal effects
- Mobile navigation menu
- Testimonial carousel, stats counters, pricing cards, trainer cards
- Contact form with client-side toast notification
- Google Maps embed and realistic gym content

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/   Reusable UI and layout components
  data/         Site content and sample data
  hooks/        Theme and animation helpers
  pages/        Route-level pages
  styles/       Tailwind and global CSS
```

## Notes

The website uses remote gym and fitness imagery from Unsplash as realistic placeholders. Replace the image URLs in `src/data/siteData.js` with client-owned assets before production deployment.
