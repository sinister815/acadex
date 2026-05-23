# Smart Notes API

Express REST API for the Smart College Notes platform.

## Setup

1. Copy `.env.example` to `.env`
2. Fill MongoDB Atlas URI, JWT secrets, Cloudinary credentials
3. `npm install && npm run dev`

## Create Admin User

After registering, update role in MongoDB:

```js
db.users.updateOne({ email: "admin@college.edu" }, { $set: { role: "admin" } })
```

## API Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | - | Register |
| POST | `/api/v1/auth/login` | - | Login |
| POST | `/api/v1/auth/refresh` | Cookie | Refresh token |
| POST | `/api/v1/auth/logout` | ✓ | Logout |
| GET | `/api/v1/notes` | Optional | List notes |
| POST | `/api/v1/notes` | ✓ | Upload note |
| GET | `/api/v1/admin/dashboard` | Admin | Analytics |

See `src/routes/` for full route list.
