# User Authentication & Profile Management

A responsive React application for user signup, login, and authenticated profile management. It connects to the companion Express API and MySQL database.

## Tech stack

- React 19 and React Router
- Vite
- Axios
- Node.js and Express API
- MySQL

## Features

- User registration and login
- Client-side form validation and API error feedback
- Authenticated profile dashboard
- View and update profile information
- Delete account and log out
- Protected dashboard route
- Session token retained in browser session storage

## Requirements

- Node.js 20.19+ or 22.12+ (recommended: a current LTS release)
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

   The application uses this URL by default when the variable is not set.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (normally http://localhost:5173).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Backend

The frontend expects the companion API to expose these routes under `/api`:

- `POST /auth/signup`
- `POST /auth/login`
- `GET /users/profile`
- `PUT /users/profile`
- `DELETE /users/profile`

Backend repository: https://github.com/ydvkundan2005/authentication-backend

For local development, the backend should be available at `http://localhost:5001` and allow the frontend origin `http://localhost:5173`.

## Production build

Run:

```bash
npm run lint
npm run build
```

Deploy the generated `dist/` directory to a static hosting provider. Set `VITE_API_URL` to the deployed API base URL (including `/api`) in the hosting provider's build environment, then rebuild and deploy.

Do not put database credentials, JWT secrets, or other private values in frontend environment variables. Vite exposes variables prefixed with `VITE_` to the browser.

## Security notes

- Authentication is handled by the backend; do not trust client-side route protection as API authorization.
- The API must verify the JWT and authorize profile operations for the authenticated account.
- Never commit local `.env` files or private credentials.
