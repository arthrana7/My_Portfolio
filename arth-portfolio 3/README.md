# 🚀 Arth Rana — Portfolio

A modern, aesthetic portfolio website built with **React + Vite + Tailwind CSS v4** featuring glassmorphism design, dark/light mode toggle, smooth animations, and a fully responsive layout.

---

## ✨ Features

- 🌗 **Dark / Light mode toggle** with smooth CSS transitions
- 🪟 **Glassmorphism** cards, navbar, and UI elements
- 🎞️ **Page loader** with animated progress bar on first visit
- 🖱️ **Custom cursor** with magnetic ring effect (desktop only)
- 🌠 **Meteor shower** background animation in Hero
- ✍️ **Typing effect** for role titles in Hero
- 📈 **Animated skill bars** triggered on scroll
- 🃏 **Project cards** with hover lift + gradient accent
- 📜 **Scroll reveal** — sections fade in as you scroll
- ⬆️ **Scroll-to-top** button with smooth animation
- 📱 **Fully responsive** — mobile hamburger menu included
- 🎨 **CSS variables** for complete theming via `index.css`

---

## 📁 File Structure

```
arth-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky nav + theme toggle
│   │   ├── Hero.jsx            # Landing section with typing + meteors
│   │   ├── About.jsx           # Bio, stats, animated avatar ring
│   │   ├── Skills.jsx          # Skill bars + tech grid with filter
│   │   ├── Projects.jsx        # Project cards with hover effects
│   │   ├── Education.jsx       # Timeline layout
│   │   ├── Contact.jsx         # Contact form + social links
│   │   ├── Footer.jsx          # Footer
│   │   ├── CursorGlow.jsx      # Custom cursor (desktop)
│   │   ├── ScrollToTop.jsx     # Floating scroll-up button
│   │   ├── PageLoader.jsx      # Intro loading screen
│   │   └── SectionDivider.jsx  # Dot divider between sections
│   ├── hooks/
│   │   ├── useTheme.jsx        # ThemeContext + ThemeProvider
│   │   └── useReveal.js        # IntersectionObserver for scroll reveal
│   ├── data/
│   │   └── portfolio.js        # ⭐ All your data lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind + custom animations + CSS vars
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠️ Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start dev server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

---

## ✏️ Customising Your Content

All personal data is in **one file**: `src/data/portfolio.js`

Edit:
- `projects[]` — your project title, description, tags, links
- `skills[]` — your skills and proficiency levels (0–100)
- `education[]` — your degrees and grades
- `navLinks[]` — navigation items

To update contact info and bio text, edit `src/components/Contact.jsx` and `src/components/About.jsx`.

---

## 🎨 Theming

All colors are CSS variables in `src/index.css` under `:root` (light) and `.dark` (dark). Change `--primary`, `--secondary`, `--accent` to retheme the entire site instantly.

---

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Fonts | Syne + DM Sans (Google Fonts) |
| Animations | Pure CSS keyframes |
| State | React Context (theme) |

---

## 🚀 Deploy

Works with **Vercel**, **Netlify**, or **GitHub Pages**.

```bash
# Vercel (recommended)
npx vercel --prod

# Netlify
npm run build && netlify deploy --dir=dist --prod
```

---

Made with ♥ by **Arth Rana**
