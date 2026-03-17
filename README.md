# Bennett Eatery - Campus Food Ordering & Pickup System

Simple MERN project for Bennett University campus food ordering.

## Features
- Student register/login with college email
- Browse outlets and menu
- Cart + place order
- Track order status (`Placed -> Preparing -> Ready -> Picked Up`)
- Vendor dashboard to update statuses
- Admin panel for menu management and role updates
- Email sent when order becomes `Ready` (if SMTP configured)
- Animated premium UI with responsive layouts and subtle meme references

## Tech Stack
- Frontend: React + TypeScript + Vite + Framer Motion
- Backend: Node.js + Express + TypeScript
- Database: MongoDB + Mongoose

## Folder Structure
- `backend/` Express API + Mongo models
- `frontend/` React web app

## Setup
### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Seed Demo Data
```bash
cd backend
npm run seed
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Run Both Together
```bash
cd ..
./run-dev.sh
```

## Default URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health: `GET http://localhost:5000/api/health`

## Important Notes
- Register with Bennett email domain (`@bennett.edu.in` or `@bennettuniversity.in`).
- First registered user will be `student` unless role is manually changed in DB or by admin API.
- To test vendor/admin flows quickly:
  - Use seed command to create demo users/outlets/menu

## Demo Credentials (After Seed)
- Admin: `admin@bennett.edu.in` / `Password123`
- Vendor: `vendor@bennett.edu.in` / `Password123`
- Student: `student@bennett.edu.in` / `Password123`

## Main APIs
- Auth
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- Outlets/Menu
  - `GET /api/outlets`
  - `GET /api/outlets/menu/:outletId`
- Orders
  - `POST /api/orders`
  - `GET /api/orders/my`
  - `GET /api/orders/vendor`
  - `PUT /api/orders/:id/status`
- Admin
  - `POST /api/admin/outlets`
  - `POST /api/admin/menu`
  - `PUT /api/admin/menu/:id`
  - `DELETE /api/admin/menu/:id`
  - `GET /api/admin/users`
  - `PUT /api/admin/users/:id/role`

## UI Theme and Asset Licenses
- UI theme uses custom tokenized CSS and Framer Motion animations.
- Asset links and license notes are listed in `ASSETS_ATTRIBUTION.md`.

## Future Scope
- UPI payment integration
- Real-time socket updates
- Advanced analytics dashboard
