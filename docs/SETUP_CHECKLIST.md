# Setup Checklist — What You Need to Provide

Copy this checklist, fill in values locally in `.env` files (never commit `.env` to Git).

---

## Required (app will not run fully without these)

### 1. MongoDB Atlas

| Field | Example | Where to get it |
|-------|---------|-----------------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/smart-notes?retryWrites=true&w=majority` | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) → Database → Connect → Drivers |

**You must also:**
- Create a free cluster
- Database user (username + password)
- Network Access → Add IP → `0.0.0.0/0` (for dev) or your IP
- Replace `<password>` in URI with URL-encoded password

---

### 2. JWT Secrets (you can generate random strings)

| Field | Notes |
|-------|--------|
| `JWT_ACCESS_SECRET` | Min 32 random characters |
| `JWT_REFRESH_SECRET` | Different from access, min 32 chars |

Generate in terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
(Run twice — one for access, one for refresh.)

---

### 3. Cloudinary (file uploads)

| Field | Where |
|-------|--------|
| `CLOUDINARY_CLOUD_NAME` | Cloudinary Dashboard |
| `CLOUDINARY_API_KEY` | Dashboard → API Keys |
| `CLOUDINARY_API_SECRET` | Same page |

Sign up: [cloudinary.com](https://cloudinary.com)

---

## Required for local dev (defaults usually fine)

### 4. Server `.env` (copy `server/.env.example` → `server/.env`)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=<your Atlas URI>
JWT_ACCESS_SECRET=<generated>
JWT_REFRESH_SECRET=<generated>
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
COOKIE_SECURE=false
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=<yours>
CLOUDINARY_API_KEY=<yours>
CLOUDINARY_API_SECRET=<yours>
```

### 5. Client `.env` (copy `client/.env.example` → `client/.env`)

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## Optional (for advanced features we can add)

### 6. OpenAI — AI summaries & quizzes

| Field | Feature |
|-------|---------|
| `OPENAI_API_KEY` | Note summaries, quiz generation |

### 7. Deployment (when we deploy)

| Service | What you need |
|---------|----------------|
| **Vercel** | GitHub repo connected, `VITE_API_URL` = your Render API URL |
| **Render** | GitHub repo, all server env vars, `CLIENT_URL` = Vercel URL |
| **MongoDB Atlas** | Production IP allowlist / same cluster |

### 8. App customization (tell us in chat, no secrets)

- College name (branding text)
- Default branches list (e.g. CSE, ECE, ME)
- Default subjects list
- Your admin email (we promote to `admin` in DB after you register)

---

## Security — How to share with the agent

**Do NOT paste API secrets in chat** if you can avoid it.

**Preferred:**
1. Create `server/.env` and `client/.env` on your machine yourself using the table above.
2. Tell the agent: *"`.env` files are created locally"* — we run the app on your machine where env is loaded.

**If you must share:** use placeholders in chat (`MONGODB_URI=set`) and only put real values in local `.env`.

---

## Quick verification

After `.env` is set:

```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

- Health: http://localhost:5000/api/v1/health  
- App: http://localhost:5173  

Register → upload a PDF → promote your user to admin in Atlas → approve note in Admin panel.
