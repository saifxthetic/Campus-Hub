# CampusHub

A full-stack student community app (MERN-ish: MongoDB, Express, React, Node).

Features implemented:
- **Auth** — Register/Login with JWT, persisted session, protected routes, logout.
- **Feed** — Create posts, like/unlike, delete your own posts.
- **Notes** — Upload files (title/subject/semester + actual file via multer), download, delete your own notes.
- **Groups** — Create study groups, join/leave, see member counts.
- **Chat** — General campus-wide room + a private room per group you've joined (polled every 3s).
- **Profile** — View account info, edit department/semester/bio.

---

## 1. Backend setup

```bash
cd backend
npm install
```

A `.env` file is already included with sane defaults:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campushub
JWT_SECRET=campushub_dev_secret_change_me
```

- Change `JWT_SECRET` to something random/secret before deploying anywhere real.
- If you use MongoDB Atlas instead of a local Mongo install, replace `MONGO_URI`
  with your Atlas connection string (e.g. `mongodb+srv://user:pass@cluster.mongodb.net/campushub`).

Run the server:

```bash
npm start
```

You should see:
```
MongoDB connected: mongodb://127.0.0.1:27017/campushub
Server running on port 5000
```

Uploaded note files are stored in `backend/uploads/` and served at `http://localhost:5000/uploads/<filename>`.

---

## 2. Frontend setup

```bash
cd frontend
npm install
```

A `.env` file is included:

```
VITE_API_URL=http://localhost:5000/api
```

Update this if your backend runs on a different host/port (e.g. when deploying).

Run the dev server:

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

> Note: this project's `package.json` uses very new/pre-release versions of some
> tooling (Vite 8, React 19, MUI 9, Mongoose 9, Express 5). If `npm install` /
> `npm run dev` complains about a missing native binding (rolldown), delete
> `node_modules` and `package-lock.json` and run `npm install` again on your
> own machine/OS so the correct binaries get downloaded.

---

## 3. What's left for YOU to do in the database

Mongoose creates collections automatically the first time a document is
inserted, so **you don't need to manually create tables/schemas**. Still,
here's what you should know / do:

1. **Have MongoDB running.**
   - Local: install MongoDB Community Server and make sure `mongod` is running
     on `127.0.0.1:27017` (the default in `.env`).
   - Or use a free MongoDB Atlas cluster and put its connection string in
     `backend/.env` as `MONGO_URI`. Whitelist your IP / allow access from
     anywhere while developing.

2. **Collections that will be created automatically:**
   - `users` — name, email (unique), hashed password, department, semester, bio
   - `posts` — feed posts (user ref, text, likes array)
   - `notes` — uploaded notes metadata (file lives on disk in `backend/uploads/`)
   - `groups` — study groups (members array, createdBy)
   - `messages` — chat messages (room = `"general"` or a group's `_id`)

3. **Indexes:** `email` is marked `unique` on the User schema, so Mongoose
   will build a unique index automatically on first run. No action needed.

4. **Seed/demo data (optional):** the database starts empty. Register a user
   via the `/register` page, then create posts/notes/groups from the UI to
   populate it. If you want a seed script (e.g. to pre-create demo users and
   posts), let me know and I can add one.

5. **File storage for notes:** files are saved to disk in `backend/uploads/`.
   This is fine for local dev, but for a real deployment (e.g. Vercel/Render)
   you'd want to switch to cloud storage (e.g. AWS S3 / Cloudinary) since the
   filesystem on most hosts isn't persistent. Happy to wire that up if you
   want to deploy.

6. **Production checklist (later):**
   - Replace `JWT_SECRET` with a strong random value.
   - Use a real `MONGO_URI` (Atlas).
   - Set `VITE_API_URL` in the frontend to your deployed backend URL.
   - Consider adding rate limiting / input validation (e.g. `express-validator`)
     before going live.

---

## API summary (all under `/api`, JWT required unless noted)

- `POST /auth/register`, `POST /auth/login` (no auth)
- `GET /auth/me`
- `GET /users/me`, `PUT /users/me`
- `GET /posts`, `POST /posts`, `POST /posts/:id/like`, `DELETE /posts/:id`
- `GET /notes`, `POST /notes` (multipart `file` field), `DELETE /notes/:id`
- `GET /groups`, `GET /groups/mine`, `POST /groups`, `POST /groups/:id/join`, `POST /groups/:id/leave`
- `GET /messages/:room`, `POST /messages/:room`
