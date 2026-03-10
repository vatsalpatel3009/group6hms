# Hospital Management System (MERN)

This folder contains a complete starter solution for a Hospital Management System using:
- Frontend: React + Vite + HTML + CSS + JavaScript
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose

## Main features
- JWT authentication
- Role-based access (patient, doctor, admin)
- Patient registration and profile
- Appointment booking and status update
- Doctor dashboard and patient listing
- Admin dashboard, user management, and bill generation

## Setup

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Default accounts after seeding
- Admin: `admin@hms.com` / `Admin@123`
- Doctor: `doctor1@hms.com` / `Doctor@123`
- Doctor: `doctor2@hms.com` / `Doctor@123`

Patients can register from the frontend.
