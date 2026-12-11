# PPE Inventory Dashboard

A React and TypeScript prototype for tracking personal protective equipment. The core workflow is to add an item to the catalog, record that it was issued, then inspect the history or export a report as CSV.

- **Catalog** for managing item sizes, quantities, and status.
- **Issuance** for recording who received equipment and filtering the history.
- **Dashboard and reports** for reviewing catalog and issuance data.
- **Sign-in and registration** against the companion FastAPI service, with protected application routes.

## Run locally

Start the [PPE Inventory API](https://github.com/hertzxq/GazpromPracticaBackend) at `http://127.0.0.1:8000`. Install the frontend dependencies from the lock file and start the development server.

```bash
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000), create an account, and sign in. The catalog and issuance screens are the shortest path through the prototype. Some secondary prototype screens use sample data or depend on API routes the companion backend does not expose.

## Build and explore

```bash
npm run build
```

The UI uses React Router, Tailwind CSS, and Framer Motion. The [API client](src/utils/api.ts) contains the backend URL and request methods. The [CSV helper](src/utils/csv.ts) handles export formatting.
