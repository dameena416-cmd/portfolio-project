# PortfolioAI

A responsive developer portfolio built with React + Vite, Express, and an optional Gemini AI bio generator.

## Features
- Responsive dark portfolio landing page
- About, skills, projects, and contact sections
- AI Studio bio generator
- Demo bio generation works without an API key
- Optional Gemini API integration (key stays on the server)
- Mobile navigation

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP.
2. Open the `portfolio-ai` folder in VS Code.
3. Open the VS Code terminal.
4. Install packages:

   ```bash
   npm install
   ```

5. Start the frontend and backend:

   ```bash
   npm run dev
   ```

6. Open http://localhost:5173

The frontend uses Vite's dev proxy to send `/api` requests to the Express server at port 5000.

## Enable real Gemini AI (optional)
1. Copy `.env.example` to `.env`.
2. Put your Gemini API key in `.env`:

   ```env
   GEMINI_API_KEY=your_real_key_here
   PORT=5000
   ```

3. Restart `npm run dev`.

Without a key, the AI Studio returns a clearly labelled demo-mode bio. Never put API keys in React frontend code or commit your `.env` file.

## Customize before publishing
- Replace `Your Name`, role, skills, projects, and contact email in `src/App.jsx`.
- Replace the sample project links (`#`) with your GitHub repository/demo links.
- Update social profile URLs.
- Change the page title and description in `index.html`.

## Build frontend
```bash
npm run build
```
The production frontend output is created in `dist/`. The Express API is a separate server and should also be deployed.
