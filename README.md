# National Constituency Management Platform (NCMP - Uganda)

This repository implements the official NCMP system as specified in the design document by Reagan. It consists of a React/Tailwind frontend and a Node.js/Express backend with PostgreSQL storage.

## Structure

```
ncmp-uganda/
  frontend/    # React application
  backend/     # Express API server
  database/    # SQL schema and related resources
  docs/
  README.md    # this file
```

## Getting started

### Backend

1. Navigate to `./backend` and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Configure your database in `backend/.env` (default points to `postgres://localhost:5432/ncmp`).
3. Create the PostgreSQL database and load the schema:
   ```bash
   createdb ncmp
   psql -d ncmp -f ../database/schema.sql
   ```
4. Seed initial data (MP accounts, officials):
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   The API will run on `http://localhost:5000` by default.

### Frontend

1. From the workspace root or the `frontend` folder:
   ```bash
   cd frontend
   npm install
   ```
2. Make sure `VITE_API_URL` in the root `.env` (or `frontend/.env`) points to your backend, e.g. `http://localhost:5000/api`.
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` (or the port shown by Vite) in your browser.

### Authentication

- Register a new citizen account or use seeded MP/official credentials (password `Welcome@123`).
- Tokens are stored in local storage; protected routes require authentication.

## Features implemented

- User registration/login with JWT, bcrypt hashing, role assignment.
- Seeded MP and government official accounts with verified profiles.
- MP directory and individual MP profile pages dynamically driven by backend.
- Role‑based access middleware on API endpoints.
- Simple navigation, footer with national symbol animation.
- Skeleton routes for posts, comments, messaging, projects, analytics, notifications.

## Next steps

The current codebase provides a functional foundation. To complete the platform:

1. Implement remaining controllers and database operations for posts, comments, messages, projects, etc.
2. Add real‑time Socket.IO messaging and WebRTC voice/video features on the frontend.
3. Build out additional pages (dashboards for MPs/citizens/leadership, notifications, issues, constituencies, committees).
4. Integrate Firebase Cloud Messaging for push notifications.
5. Apply caching, indexing, and performance optimizations for high scale.
6. Provision in Render or other cloud provider and set up CI/CD pipelines.

The specification in the project overview document serves as the blueprint; the current repository mirrors that spec closely and is ready for production polishing.

---

*Design Credit: Reagan*

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
