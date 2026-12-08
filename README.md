# Grammar Gamma

Grammar Gamma is a prototype for a conversational grammar-learning assistant. A learner sends a message and sees a response in a chat history. The current interface is a work in progress: its login and profile details are placeholders, and the AI integration is not a finished learning product. It is separate from a personal book tracker.

## Stack and structure

- **Frontend:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Sonner.
- **Backend:** Node.js, Express 5, TypeScript, Mongoose and MongoDB; Google Gen AI SDK for the intended responses.
- `frontend/src/app` contains the routes and layouts; `frontend/src/component` contains the chat UI.
- `backend/src/router`, `controller`, `service`, `repository` and `model` contain the API layers.

## Run locally with mock data

The mock mode needs no Google credentials, Gemini key or MongoDB. It bypasses the unfinished login in the Next.js **development server only** and returns a fixed response; it does not correct grammar. Chat history lives in backend memory and is lost when the backend restarts. Do not use this mode for real users.

Use Node.js 22 and npm. Copy the example environment files from the repository root, without overwriting any existing local configuration:

```powershell
if (!(Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
if (!(Test-Path frontend/.env.local)) { Copy-Item frontend/.env.example frontend/.env.local }
```

If either destination already exists, review it and add the values from the corresponding example instead. In particular, Next.js gives `.env.local` precedence over `.env`. Never commit real credentials.

Install dependencies and start the apps in two PowerShell terminals from the repository root:

```powershell
cd backend
npm install
npm run dev
```

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000, send a message, and reload to see the in-memory history. Environment variables set in the terminal take precedence over values in the files. The backend allows the frontend origin `http://localhost:3000`.

The examples enable `MOCK_MODE` in the backend and `LOCAL_MOCK_MODE` in the frontend, and point the frontend at the backend's port 5001. The frontend bypass works only with `npm run dev`. The backend example also lists the MongoDB, Gemini, and OAuth settings used by the unfinished real integrations; their blank values are not needed for mock mode. `NODE_ENV` is supplied by Next.js and should not be set in the example file.

## Checks

```powershell
cd backend
npm run build
cd ../frontend
npm run lint
npm run build
```

There is no automated test suite yet; the backend's `npm test` is a placeholder. For a manual mock smoke test, send a message and reload the page; an empty prompt should be rejected by `POST /api/chat`. `GET /api/get-chat` returns history and optionally accepts `_id`.

## Existing integration and unfinished work

Outside mock mode, the backend expects `DATABASE_URL` and `GEMINI_API_KEY` in its environment, and the frontend expects `NEXT_PUBLIC_BE_BASE_URL` ending in `/api`. Real MongoDB and Gemini calls have not been verified in this review. Chat records currently have no user ownership, and the API is not authenticated.

The login buttons are placeholders. The Google OAuth draft in `backend/src/auth` is not connected to routes and needs further work before use. The frontend proxy checks only for the presence of a cookie, not its validity. Consequently this is not a working authentication or authorization system. The mock bypass is intentionally restricted to the development server.

Recommended next steps if development resumes:

1. Decide whether authentication is needed, then complete and review the OAuth flow, session verification, user model, and API authorization; scope chat history to each user.
2. Verify the configured Gemini model and response handling with real credentials, and exercise the MongoDB path with an isolated test database.
3. Add automated API and frontend tests, including failures and empty history. Improve loading and error handling as needed.
4. Replace the static profile, discussion label, and placeholder sign-in/legal controls with real content or remove them.

No deployment setup is required for the local mock walkthrough.
