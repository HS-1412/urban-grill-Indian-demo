# Urban Grill — Indian Fine Dining Restaurant Website

A complete, production-ready website for a fictional award-winning Indian fine dining restaurant, built with React 18, Vite, Tailwind CSS, Framer Motion, React Router and Lucide icons.

## Tech Stack

- **React 18** + **Vite** — fast dev/build tooling
- **Tailwind CSS** — utility-first styling with a custom black/gold luxury theme
- **Framer Motion** — scroll, fade, slide, scale and hover animations throughout
- **React Router v6** — client-side routing with page transitions
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

The optimized output is generated in `dist/`.

## Project Structure

```
src/
  assets/          # static assets (currently images are loaded from Unsplash URLs)
  components/      # reusable UI components (Navbar, Footer, DishCard, Button, etc.)
  data/            # static content: menu items, testimonials, awards, timeline, gallery
  hooks/           # custom hooks (scroll position, animated count-up)
  pages/           # route-level pages (Home, Menu, About, Reservations, Gallery, Contact, 404)
  App.jsx          # route definitions & layout shell
  main.jsx         # app entry point
  index.css        # Tailwind directives + design system utility classes
```

## Pages

| Route            | Description                                              |
|-------------------|-----------------------------------------------------------|
| `/`                | Home — hero, stats, featured dishes, chef, awards, testimonials, Instagram, newsletter |
| `/menu`            | Full menu with search bar and category filters            |
| `/about`           | Restaurant story, philosophy, chef, kitchen gallery, timeline, awards |
| `/reservations`    | Validated reservation form (no backend — shows confirmation message) |
| `/gallery`         | Filterable image gallery with lightbox                    |
| `/contact`         | Contact info, hours, map placeholder, WhatsApp button, contact form |
| `*` (any unknown)  | Custom 404 page                                            |

## Notes

- All imagery is sourced from royalty-free Unsplash URLs — swap these for your own photography before going live.
- Menu prices are shown in Indian Rupees (₹) using `en-IN` locale formatting (e.g. ₹1,245).
- Forms (Reservations, Contact, Newsletter) are fully validated client-side and simulate submission with a success state; wire them up to your backend or a service like EmailJS/Formspree for production use.
- The WhatsApp button and footer/contact links use a placeholder `+91` number — update it with your real contact number.
- Zomato and Swiggy links throughout the site (Footer, Home, Menu, Contact) point to the generic homepages — replace them with your restaurant's actual Zomato/Swiggy listing URLs once available.
- Update the Google Maps section in `Contact.jsx` with a real embedded map (e.g. `<iframe>` from Google Maps) for your restaurant's actual Mumbai address once you have an API key or embed URL.
- SEO meta tags (title, description, Open Graph, Twitter card) are set in `index.html` and reference the Indian restaurant context.
