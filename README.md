# LocalFix — Hyperlocal Services Finder
**Web Technology Project | Davangere**

---

## Problem Statement
Finding nearby service providers (plumbers, electricians, mechanics, etc.) is
difficult for common people. LocalFix solves this by listing local professionals
with ratings, availability, and one-tap booking.

---

## Pages Included
| File            | Page              | Description                                  |
|-----------------|-------------------|----------------------------------------------|
| `index.html`    | All pages         | Single-page app — all 5 pages in one file    |
| `css/style.css` | Styles            | All CSS — variables, layout, components      |
| `js/main.js`    | JavaScript        | Navigation, filtering, booking, auth logic   |

---

## Features
- **Home** — Hero, stats bar, category grid, how-it-works, CTA
- **Services** — Live search, category filter, dynamic provider cards
- **Profile** — Provider detail with reviews, tags, availability sidebar
- **Book** — Form with validation, service chips, localStorage save
- **Login/Register** — Tabbed auth form, Google login button, demo auth

---

## File Structure
```
localfix/
├── index.html        ← Main HTML (all 5 pages)
├── css/
│   └── style.css     ← All styles
├── js/
│   └── main.js       ← All JavaScript
└── README.md         ← This file
```

---

## How to Run
1. Download and unzip the files.
2. Open `index.html` in any browser — **no server needed**.
3. Navigate using the top nav bar.

---

## Tech Stack
- **HTML5** — Semantic structure, accessibility attributes
- **CSS3** — Custom properties (variables), Flexbox, CSS Grid, animations
- **Vanilla JS** — DOM manipulation, localStorage, dynamic rendering

---

## Key Concepts Used (for Viva)
| Concept              | Where Used                                  |
|----------------------|---------------------------------------------|
| CSS Variables        | `:root` in `style.css` — design tokens      |
| CSS Grid             | `.card-grid`, `.cat-grid`, `.how-steps`     |
| CSS Flexbox          | Nav, cards, filter bar, stats               |
| CSS Animations       | `@keyframes fadeIn` on page transitions     |
| DOM Manipulation     | `renderProviders()`, `populateProfile()`    |
| Event Listeners      | Search input, filter buttons, form chips    |
| localStorage         | Booking storage, user registration (demo)   |
| Form Validation      | `submitBooking()`, `submitAuth()` in JS     |
| Responsive Design    | `@media` queries for mobile/tablet          |
| Single Page App      | Page switching via `goPage()` function      |

---

## Credits
Built as a Web Technology assignment.  
Fonts: [Syne](https://fonts.google.com/specimen/Syne) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts.
