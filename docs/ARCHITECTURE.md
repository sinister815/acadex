# Smart College Notes & PYQ Platform — System Architecture

## 1. Problem & Solution

**Problem:** Students waste time hunting scattered notes, PYQs, and study material across WhatsApp, Drive, and seniors.

**Solution:** A centralized SaaS-style platform with search, filters, moderation, bookmarks, and optional AI/OCR.

---

## 2. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Vercel)                          │
│  React + Vite + Tailwind + Zustand + TanStack Query + Axios     │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS (REST + optional Socket.IO)
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API SERVER (Render)                        │
│  Express → Routes → Controllers → Services → Repositories       │
│  Middleware: auth, roles, validation, upload, rate-limit        │
└────────────┬───────────────────────────────┬────────────────────┘
             │                               │
             ▼                               ▼
   ┌─────────────────┐           ┌─────────────────┐
   │ MongoDB Atlas   │           │   Cloudinary    │
   │ (metadata,      │           │ (PDFs, images)  │
   │  indexes, text) │           │                 │
   └─────────────────┘           └─────────────────┘
```

### Why this stack?

| Layer | Choice | Why (scalability & interviews) |
|-------|--------|--------------------------------|
| **Frontend** | React + Vite | Fast HMR, code-splitting, huge ecosystem |
| **State** | Zustand + TanStack Query | UI state vs server cache separation (industry pattern) |
| **API** | REST + Express | Predictable contracts, easy to version (`/api/v1`) |
| **DB** | MongoDB | Flexible schema for notes metadata, text indexes for search |
| **Files** | Cloudinary | CDN delivery, transforms, no self-managed S3 ops at MVP |
| **Auth** | JWT + refresh in httpOnly cookies | Short-lived access token limits XSS damage; refresh rotation |

---

## 3. Backend Layered Architecture

```
Request
  → Routes          (URL mapping, mount middleware)
  → Controllers     (HTTP in/out, status codes)
  → Services        (business rules, orchestration)
  → Repositories    (DB queries, pagination)
  → Models          (Mongoose schemas, indexes)
```

**Rule:** Controllers stay thin; services hold business logic; repositories isolate MongoDB.

---

## 4. Database Entities & Relationships

```
User 1───* Note (author)
User 1───* Comment
User 1───* Bookmark ──* Note
User 1───* Report
Note 1───* Comment
Note *───* User (upvotes, bookmarks via refs)
```

### Index strategy (production)

- `Note`: compound `{ subject, semester, branch }`, text index on `title + description + tags`
- `User`: unique `email`, index `role`
- `Bookmark`: unique `{ user, note }`
- Pagination: cursor or `skip/limit` with `createdAt` sort + index

---

## 5. Authentication Flow

```
Register/Login
  → bcrypt hash verify
  → issue access JWT (15m) + refresh JWT (7d)
  → refresh stored in httpOnly cookie
  → access token in memory (Zustand) or short-lived cookie

API call with expired access
  → POST /auth/refresh
  → rotate refresh token (optional but recommended)
  → new access token

Logout
  → clear cookies + invalidate refresh in DB (token version / blacklist)
```

---

## 6. File Upload Flow

```
Client (multipart) → Multer (memory/disk) → validate MIME/size
  → Cloudinary upload → store public_id + URL in Note document
  → MongoDB metadata only (not binary in DB)
```

---

## 7. API Versioning & Response Contract

Base: `/api/v1`

```json
// Success
{ "success": true, "message": "...", "data": {} }

// Error
{ "success": false, "message": "...", "errors": [] }
```

---

## 8. Frontend Architecture

```
pages/          → route-level composition
features/       → domain hooks + feature components
components/ui/  → design system (Button, Modal, Skeleton)
store/          → Zustand (auth, theme)
api/            → axios instance + interceptors
hooks/          → useDebounce, useAuth, etc.
```

**Code splitting:** `React.lazy` per major route (dashboard, admin).

---

## 9. Security Checklist

- [x] Helmet, CORS whitelist, rate limiting
- [x] bcrypt passwords, JWT secrets in env
- [x] httpOnly + Secure + SameSite cookies (production)
- [x] express-mongo-sanitize, validator on all inputs
- [x] Role middleware for admin routes
- [x] File type whitelist for uploads

---

## 10. Deployment Topology

| Service | Host | Notes |
|---------|------|-------|
| Frontend | Vercel | `VITE_API_URL` env |
| Backend | Render | Web service, health check `/api/v1/health` |
| DB | MongoDB Atlas | IP allowlist + connection string |
| Media | Cloudinary | API keys on server only |

---

## 11. Development Phases (this repo)

1. Architecture ✅
2. Backend setup ✅
3. Frontend setup ✅
4. Schemas & auth
5. Uploads & notes APIs
6. Frontend integration
7. Search/filters
8. Admin dashboard
9. AI / Socket.IO (optional)
10. Deploy & harden

---

## 12. Interview Talking Points

- **Why separate access vs refresh tokens?** Limits blast radius if access token leaks; refresh can be rotated and revoked server-side.
- **Why service layer?** Test business logic without HTTP; swap DB or storage later.
- **Why text index vs Elasticsearch?** MongoDB text search is enough for MVP; ES when scale/search ranking demands it.
- **How would you scale to 100k users?** CDN for files, Redis for sessions/rate limits, read replicas, paginated APIs, job queue for OCR/AI.
