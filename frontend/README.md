# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Running this app locally (simple local-only mode)

To run the frontend without the Postgres/backend, start Vite with the `VITE_LOCAL_ONLY` env var set to `true`.

On Windows (PowerShell):

```powershell
$env:VITE_LOCAL_ONLY = "true"
npm run dev
```

On macOS / Linux:

```bash
VITE_LOCAL_ONLY=true npm run dev
```

When `VITE_LOCAL_ONLY=true` the app stores todos in `localStorage` under the key `pern_todo_app_todos` so you can add, edit, delete and toggle tasks without running the backend.

To run the full stack (backend + frontend) you will also need a Postgres database and the backend configured with `DATABASE_URL` in the `backend/.env`.
