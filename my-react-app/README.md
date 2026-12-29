# React Practice (`my-react-app`)

A React practice project built with Vite as part of an internship learning journey.

## Tech Stack

- **React** `^19.3.1`
- **Vite** `^8.4.5`
- **ESLint** `^10.17.0`

## Project Structure

```text
my-react-app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   └── EmployeeCard.jsx   # Sample employee card component (not yet rendered)
│   ├── App.css
│   ├── App.jsx                # Root component with a useState counter
│   ├── index.css              # Global styles
│   └── main.jsx               # Entry point mounting <App />
├── index.html
├── package.json
└── vite.config.js
```

## What's Included

- **Counter (`src/App.jsx`):** Displays a counter initialized to `0` using `useState` with an **Increase** button to increment it.
- **Employee Card (`src/components/EmployeeCard.jsx`):** A standalone component displaying an employee name and role (currently not imported into `App.jsx`).

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in the terminal (by default `http://localhost:5173/`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with Hot Module Replacement (HMR) |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |
