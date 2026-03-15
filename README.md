# Hala Technical Solutions Website

Multi-page React website for Hala Technical Solutions, built with Vite, React Router, and Tailwind CSS.

## Run locally

1. Install dependencies:

	npm install

2. Start development server:

	npm run dev

3. Build for production:

	npm run build

## GitHub Pages deployment

Deployment is automated via GitHub Actions using the workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

### What is configured

1. Vite base path is set to /halatech/ in [vite.config.js](vite.config.js).
2. React Router uses import.meta.env.BASE_URL basename in [src/App.jsx](src/App.jsx).
3. On every push to main, GitHub Actions builds and deploys the dist folder to GitHub Pages.

### One-time GitHub repository setting

In your GitHub repo settings:

1. Go to Settings > Pages.
2. Under Build and deployment, set Source to GitHub Actions.

After that, each push to main automatically redeploys the site.
