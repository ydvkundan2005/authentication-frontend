# User Authentication & Profile Management

A responsive React application for user signup, login, and authenticated profile management. It connects to the companion Express API and MySQL-compatible database.

## Live application

- **Frontend:** https://authentication-frontend-qoow.onrender.com
- **Backend API:** https://authentication-backend-pldw.onrender.com
- **API health check:** https://authentication-backend-pldw.onrender.com/api/health
- **Backend repository:** https://github.com/ydvkundan2005/authentication-backend

The frontend and backend are deployed separately. The frontend sends API requests to the backend; the backend connects to the hosted database.

## Tech stack

- React 19 and React Router
- Vite
- Axios
- Node.js and Express API
- MySQL-compatible database (TiDB Cloud in the deployed environment)

## Features

- User registration and login
- Client-side form validation and API error feedback
- Authenticated profile dashboard
- View and update profile information
- Delete account and log out
- Protected dashboard route
- JWT sent with protected API requests and retained in browser session storage

## Requirements

- Node.js 20.19+ or 22.12+ (a current supported Node.js release is recommended)
- npm
- The backend API running locally or deployed

## Local setup

1. Clone this repository:

   ```bash
   git clone https://github.com/ydvkundan2005/authentication-frontend.git
   cd authentication-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. (Optional) Configure the API URL. Create a `.env` file in the project root:

   ```env
   VITE_API_URL=http://localhost:5001/api
   ```

   The application uses `http://localhost:5001/api` when this variable is not set. The URL must include the `/api` path.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (normally http://localhost:5173).

For local development, start the backend separately and configure its `FRONTEND_URL` to allow `http://localhost:5173`. See the [backend setup instructions](https://github.com/ydvkundan2005/authentication-backend#local-setup).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Backend API

The frontend expects these routes under the `/api` base path:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/signup` | Register an account |
| POST | `/auth/login` | Authenticate and receive a JWT |
| GET | `/users/profile` | Retrieve the authenticated user's profile |
| PUT | `/users/profile` | Update the authenticated user's profile |
| DELETE | `/users/profile` | Delete the authenticated user's account |

Protected requests send the JWT as a Bearer token in the `Authorization` header.

## Production deployment

This project is deployed as a Render Static Site.

1. Set the build command to `npm install && npm run build` (or `npm run build` when dependencies are installed automatically).
2. Set the publish directory to `dist`.
3. Set the build environment variable `VITE_API_URL` to the deployed backend API base URL, including `/api`. For the current deployment, this is:

   ```text
   https://authentication-backend-pldw.onrender.com/api
   ```

4. Configure the static host to serve the frontend entry point for application routes (SPA fallback), so refreshing routes such as `/signup` does not return a host-level 404.
5. Rebuild and deploy after changing build-time environment variables.

The backend must allow the deployed frontend origin through its `FRONTEND_URL` CORS setting.

## Security notes

- Authentication and authorization are enforced by the backend; client-side route protection is not a substitute for API authorization.
- The API verifies the JWT and uses the authenticated account ID for profile operations.
- Never put database credentials, JWT secrets, or other private values in frontend environment variables. Vite exposes variables prefixed with `VITE_` to the browser.
- Never commit local `.env` files or private credentials. The repository's `.gitignore` excludes them.
- The deployed services may take a short time to respond after inactivity on a free hosting tier.

## Related repository

Backend source: https://github.com/ydvkundan2005/authentication-backend
