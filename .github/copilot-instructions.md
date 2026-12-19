# Copilot Instructions

## Repository layout

- `client/` is a Vite React application. Source entry points are `client/src/main.jsx` and `client/src/App.jsx`; the main screen owns application state and all CRUD calls.
- `server/` is an Express 5/CommonJS API. `server/index.js` creates the HTTP server and connects to MongoDB; `server/routes/applications.js` defines REST handlers; `server/models/Application.js` defines the Mongoose model.
- The packages are independent npm projects. There is no root `package.json`, so run npm commands inside `client/` or `server/`.

## Running and validation

### Client

Use PowerShell and run from `client/`:

```powershell
npm install
npm run dev
npm run build
npm run lint
```

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production bundle in `client/dist/`.
- `npm run lint` runs ESLint across `client/`; it applies React Hooks and React Refresh rules.
- `npm run preview` serves the existing production build locally.

No client test runner or test files are configured.

### Server

Run from `server/`:

```powershell
npm install
node index.js
```

The server listens on port `5000` and requires `MONGO_URI` in `server/.env` or the environment.

There is no server start script, test suite, or lint script. `npm test` intentionally fails because no test framework or tests are configured.

## Architecture and data flow

- The browser calls `http://localhost:5000/api/applications` directly; there is no Vite proxy or shared API client. Keep the hard-coded API origin in mind when adding or changing endpoints.
- `GET /api/applications` returns all applications.
- `POST /api/applications` creates an application from the request body and returns it with its MongoDB `_id`.
- `PATCH /api/applications/:id` updates only `req.body.status`.
- `DELETE /api/applications/:id` removes an application.
- The Mongoose `Application` schema requires `company`, `role`, and `date`; `status` defaults to `Applied`.

The React screen loads applications once with `useEffect`, then updates its local `applications` array after create, delete, or status update responses. Filtering is performed in the browser by company/role text and status.

## Code conventions

- Use CommonJS (`require`/`module.exports`) in `server/`; use ES modules and JSX in `client/`.
- Express route modules export a router and are mounted at `/api/applications` in `server/index.js`.
- Route handlers return JSON and use `500` for database/read/delete failures and `400` for create/update validation or casting failures.
- The application status values are `Applied`, `Assessment`, `Interview`, `Selected`, and `Rejected`. They are currently repeated in both React controls and server data, so update all relevant UI locations when changing statuses.
- The client stores `date` as a display string created with `toLocaleDateString()`; do not assume it is a parsed JavaScript `Date` or ISO timestamp.
- Keep client CRUD updates consistent with Mongo records: use `_id` as the React list key and identify records for PATCH/DELETE by `_id`.
- Client styles are in `App.css`; `index.css` contains shared/root styles. Preserve the two-level CSS split and add responsive rules for the existing breakpoints when changing the layout.
