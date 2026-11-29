# Harshita Jangra — Portfolio

Personal developer portfolio of Harshita Jangra, Full Stack Developer — where algorithms meet full stack.

**Live site:** URL will be added after deployment.

## Tech Stack

- **UI:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **3D Graphics:** Three.js with React Three Fiber v8

## Features

- Dark and light theme toggle
- Circuit-board skills section
- Projects showcase
- Lightweight 3D hero visual with SVG fallback
- Reduced-motion support (`prefers-reduced-motion`)
- Responsive layout across screen sizes

## Project Structure

```text
├── docs/              # Project planning brief
├── public/            # Static assets (favicon, apple-touch-icon, robots.txt, 404.html)
│   └── images/        # Optimized portrait images
└── src/
    ├── components/    # Reusable UI, navigation, animations, and 3D scene components
    │   └── three/     # Hero 3D visual and SVG fallback
    ├── data/          # Personal content and portfolio data
    ├── hooks/         # Theme and active-section hooks
    ├── sections/      # Page sections (Hero, About, Skills, Projects, Open Source, Profiles, Contact)
    ├── styles/        # Tailwind CSS v4 entry point and Steel Blueprint theme tokens
    └── utils/         # WebGL detection and profile handle helpers
```

> **Note:** All personal content shown on the site lives in `src/data/`.

## Running Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

Run the linter:

```bash
npm run lint
```
