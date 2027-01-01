# ClassPulse AI frontend

React/Vite client for the ClassPulse AI teacher and student workflows.
See the [project README](../README.md) for backend setup and demo data.

## Start development

Install Node.js and npm, and start the backend using the project README.
Run the following from `frontend/`:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).
The development server forwards `/api` requests to
`http://127.0.0.1:8000` by default.

To use a different backend, set its origin when starting Vite:

```bash
CLASS_PULSE_BACKEND_URL=http://127.0.0.1:8001 npm run dev
```

Optional local settings can also go in `frontend/.env`; use
[`.env.example`](.env.example) as a reference. Leave `VITE_API_BASE_URL`
empty to use the proxy, or set it for direct browser access to an API.
Keep provider keys in the repository-root backend environment file.
Never put secrets in `VITE_*` variables, which are exposed to the browser.

## Checks and production preview

Run from `frontend/`:

```bash
npm run test:unit
npm run lint
npm run i18n:check
npm run build
npm run preview
```

Preview serves the built frontend and uses the same API proxy configuration.
Start the backend separately; building or previewing the frontend does not
start the API.

Browser acceptance tests use Playwright and start a separate Python test API.
Follow the [project test instructions](../README.md#tests) and
[quiz demo guide](../docs/quiz_learning_loop.md) for backend preparation
before running `npm run test:e2e`.
