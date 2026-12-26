# TaskFlow — Smart Task Manager (MERN Stack)

A full-stack, responsive task management web application featuring JWT authentication, Redux Toolkit state management, toast notifications, and protected CRUD APIs.

## Live Demo
- **Backend API:** https://smart-task-manager-7eab.onrender.com
- **Frontend:** https://smart-task-manager-by-k.vercel.app/register

## Key Features
- **User Authentication:** Secure signup and login with JWT (`jsonwebtoken`) and `bcryptjs` password hashing.
- **Protected CRUD APIs:** Users can only view, create, update, and delete their own tasks with ownership verification.
- **Redux Toolkit State Management:** Centralized state and async API workflows powered by `createSlice` and `createAsyncThunk` (`authSlice`, `taskSlice`).
- **Search & Multi-Filter Dashboard:** Real-time client-side filtering by title/description, status (`Pending` / `Completed`), and priority (`Low` / `Medium` / `High`).
- **Real-Time Feedback:** Instant success and error toast notifications using `react-hot-toast`.
- **Fully Responsive UI:** Mobile-first design built with React, Vite, and Tailwind CSS.
- **Production-Ready Backend:** ES Modules (`import`/`export`), Mongoose compound indexing, `.lean()` read optimizations, ObjectId validation, and mass-assignment protection.

## Tech Stack
- **Frontend:** React, Vite, Redux Toolkit, Tailwind CSS, Axios (with JWT Interceptor), React Router, Lucide React, React Hot Toast
- **Backend:** Node.js, Express.js (ES Modules), JWT, bcryptjs
- **Database:** MongoDB Atlas (Mongoose)
- **Deployment:** Vercel (Frontend), Render (Backend)

## Folder Structure
```text
smart-task-manager/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Auth & Task controllers
│   ├── middleware/      # JWT protect middleware
│   ├── models/          # Mongoose User & Task schemas
│   ├── routes/          # Express route definitions
│   └── server.js        # Entry point
└── frontend/
    └── src/
        ├── api/         # Axios instance & interceptor
        ├── components/  # Navbar, TaskCard, TaskStats, TaskFormModal, ProtectedRoute
        ├── pages/       # Login, Register, Dashboard
        └── store/       # Redux store & slices (authSlice, taskSlice)