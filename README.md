# My Portfolio — Full-stack setup

The existing React + Vite + Tailwind portfolio UI is retained. An Express API and MongoDB persistence layer are added for contact messages and project management.

## Requirements
- Node.js 20.19+ (or 22.12+)
- MongoDB database (local or MongoDB Atlas)

## Install
```bash
npm install
cp .env.example .env
```
Fill in `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH` in `.env`.
Generate the admin password hash:
```bash
node -e "const bcrypt=require('bcryptjs'); console.log(bcrypt.hashSync('your-strong-password', 12))"
```

## Run locally
Open two terminals:
```bash
npm run server
```
```bash
npm run dev
```
Vite proxies `/api` requests to `http://localhost:5000` during development. The contact form stores messages in MongoDB. The portfolio displays database projects when any have been created; otherwise it keeps showing the original built-in projects.

## API
- `GET /api/health` — API/database health
- `POST /api/contact` — validate and save a contact message
- `GET /api/projects` — public project list
- `POST /api/admin/login` — admin login; returns a JWT
- `GET /api/admin/messages` — list contact messages (Bearer token)
- `PATCH /api/admin/messages/:id/read` — mark a message read (Bearer token)
- `DELETE /api/admin/messages/:id` — delete a message (Bearer token)
- `POST /api/admin/projects` — create a project (Bearer token)
- `PUT /api/admin/projects/:id` — update a project (Bearer token)
- `DELETE /api/admin/projects/:id` — delete a project (Bearer token)

For production, deploy the API and frontend, set the environment variables on the host, and configure `CLIENT_ORIGIN` to your frontend origin. Never commit `.env` or expose the admin password hash/JWT secret in frontend code.
