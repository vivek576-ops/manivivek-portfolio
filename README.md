# Manivivek Portfolio — MERN starter

A minimal-light personal portfolio with a React public site and Express/MongoDB API.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- File uploads: Cloudinary (resume and certificates)
- Admin authentication: JWT

## 1. Requirements
- Node.js 20+
- MongoDB Atlas connection string
- Cloudinary account

## 2. Run locally

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Create the first admin account:
```bash
npm run create-admin
```

Add the initial project and skill records:
```bash
npm run seed
```
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` first.

### Frontend
In another terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

## 3. Configure
Backend `.env`:
- `MONGO_URI`
- `JWT_SECRET` (long random secret)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `CLIENT_ORIGIN=http://localhost:5173`

Frontend `.env`:
- `VITE_API_URL=http://localhost:5000/api`

## 4. Current starter functionality
- Public portfolio landing page
- Skills and project cards from API
- Project category filtering
- Admin login
- Admin panel to add projects and skills
- Upload resume and certificates to Cloudinary
- Public resume download link and certificate listing

## 5. Before production
- Update the profile details, email, GitHub, and LinkedIn placeholders in `frontend/src/App.jsx`
- Use a strong unique JWT secret
- Restrict CORS to your deployed frontend domain
- Add rate limiting, request validation, backups and HTTPS
- Never commit `.env`
