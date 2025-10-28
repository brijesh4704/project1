# data-analysis-cars (with simple frontend)

This project was created by adding a simple static frontend to your uploaded project.

## Frontend
- Location: `frontend/`
- Files: `index.html`, `style.css`, `script.js`
- Behavior: The frontend calls `/api/summary` (GET) to retrieve a JSON summary. Update the fetch URLs in `script.js` if your backend uses different endpoints or runs on a different origin (remember CORS).

## Deploying on Render
- If your backend is a web service (Flask, FastAPI, etc.), deploy it separately and point the frontend to the backend URL.
- For a static site service on Render, you can serve the `frontend/` folder. A sample `render.yaml` file is included to deploy the static site as a separate service (adjust `name`, `branch`, and `buildCommand` as needed).

## render.yaml (example)
See `render.yaml` in the project root for an example static site service configuration.

