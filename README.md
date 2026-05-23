# Smart College Notes & PYQ Sharing Platform

Production-grade MERN stack platform for students to share notes, PYQs, and study materials.

## Tech Stack

- **Frontend:** React, Vite, Tailwind, Zustand, TanStack Query, Framer Motion
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** JWT + refresh tokens (httpOnly cookies)
- **Files:** Multer + Cloudinary

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### Backend

```bash
cd server
cp .env.example .env
# Fill in MONGODB_URI, JWT secrets, Cloudinary credentials
npm install
npm run dev
```

### Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## Documentation

- [System Architecture](./docs/ARCHITECTURE.md)

## Project Structure

```
notesapp/
├── client/          # React frontend
├── server/          # Express API
└── docs/            # Architecture & guides
```

## API Base URL

`http://localhost:5000/api/v1`

## License

MIT
