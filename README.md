# Portfolio Website

Akansh Rawat - Personal Portfolio
This is my clean, modern, and fully responsive personal portfolio website showcasing my work, skills, projects and contact information.

Tech Stack Used:
HTML5
CSS
JavaScript

Live Site: http://wakkawakka3.github.io/akansh-portfolio/

## Akansh AI backend

The portfolio assistant uses a Node.js/Express backend and the Google Gemini API. The API key belongs only in `chatbot/backend/.env`; never add it to frontend files.

1. In `chatbot/backend`, copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
2. Run `npm install`, then `npm start`.
3. Open `http://127.0.0.1:3000` to use the portfolio and chat on the same origin.
4. Run `npm test` from `chatbot/backend` for backend validation tests.

The frontend API base URL is in `assets/js/assistant-config.js`. Keep it empty for same-origin hosting, or set it to the deployed backend origin when the static GitHub Pages site and backend are hosted separately. Configure the matching site origin in the backend's `ALLOWED_ORIGINS`.
