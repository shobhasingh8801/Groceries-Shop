# Online Grocery Shop

## Local development

1. Start MongoDB locally, then copy `BackEndNode/.env.example` to
   `BackEndNode/.env` and set `JWT_SECRET`.
2. In `BackEndNode`, run `npm install` once and `npm start`.
3. Copy `my-react-app/.env.example` to `my-react-app/.env`.
4. In `my-react-app`, run `npm install` once and `npm run dev`.

The backend listens on port `8080` locally and the Vite frontend on port `5173`.

## Deploy the backend to Render

Create a Blueprint from the repository root using `render.yaml` (or create a
Node web service with `BackEndNode` as its root directory). Configure:

- `MONGODB_URI`: a MongoDB Atlas connection string; allow Render's outbound
  connections in the Atlas network access settings.
- `JWT_SECRET`: a long, unique random value.
- `FRONTEND_URL`: the exact Vercel production origin, without a trailing slash.
  Multiple comma-separated origins can be supplied for preview deployments.

Render uses the `PORT` provided by its environment. `/health` is the configured
health check and reports unhealthy until MongoDB is connected.

Product images bundled in `BackEndNode/uploads` are served as static files.
Files uploaded through the app need a persistent Render disk to survive
restarts and deployments. Mount a disk and set `UPLOADS_DIR` to its mount path;
the bundled image directory remains available as a read-only fallback.

## Deploy the frontend to Vercel

Import the repository and set `my-react-app` as the Vercel project root.
Vercel uses `vercel.json` to build `dist` and route client-side paths to the
React app. Set `VITE_API_URL` to the Render service's HTTPS origin (for example,
`https://your-service.onrender.com`) and redeploy. Add that same Vercel origin
to the Render `FRONTEND_URL` variable.
