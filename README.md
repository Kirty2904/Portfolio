# Personal Portfolio

A modern, responsive personal portfolio built with **React** and **Tailwind CSS**.

## Features

- **Responsive** – Mobile, tablet, and desktop friendly
- **Modern UI** – Clean, minimal design with smooth animations
- **Easy to customize** – All content in `src/data/` folder
- **Performance optimized** – Vite + production builds

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Customization

### 1. Profile & Links
Edit `src/data/profile.js`:
- Name, role, intro text
- Email, GitHub, LinkedIn URLs

### 2. Skills
Edit `src/data/skills.js`:
- Add/remove skills by category
- Categories: Frontend, CS Fundamentals, Tools

### 3. Projects
Edit `src/data/projects.js`:
- Project title, description, tech stack
- GitHub and Live Demo links

### 4. Colors & Fonts
Edit `tailwind.config.js`:
- `primary` and `accent` color palettes
- `fontFamily` for typography

## Project Structure

```
src/
├── components/     # Reusable UI components
├── data/           # Profile, skills, projects (customize here)
├── App.jsx         # Main app layout
├── main.jsx        # Entry point
└── index.css       # Global styles
```

## Tech Stack

- React 18
- Tailwind CSS 3
- Vite 5

## Deployment

Build the project and deploy the `dist/` folder to any static host:
- Netlify
- Vercel
- GitHub Pages

```bash
npm run build
```
