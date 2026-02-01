# Mentoring Platform

## Project Description

This is a comprehensive mentoring platform designed to facilitate connections between mentors and mentees. The platform allows mentors to select and schedule available time slots for mentoring sessions, while mentees can view and book these slots. This project was developed as part of a hiring task given by them.

## Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **JWT (jsonwebtoken)** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend

- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Router DOM** - Client-side routing

## Features

- User authentication (signup/login)
- Mentor slot selection and scheduling
- Calendar view for slot management
- Protected routes for authenticated users
- Responsive design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB database
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

### Environment Setup

Create a `.env` file in the backend directory with the following variables:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Running the Application

1. Start the backend server:

   ```bash
   cd backend
   npm start
   ```

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

The application will be available at `http://localhost:5173` (frontend) and `http://localhost:5000` (backend).

## API Endpoints

### Authentication

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Slots

- `POST /api/slots` - Create mentor slots
- `GET /api/slots` - Get available slots

## Test Credentials

For testing purposes, you can use the following credentials:

1. **Email:** aravind@test.com  
   **Password:** password123

2. **Email:** test@example.com  
   **Password:** test123

## Project Structure

```
mentoring-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── slotController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Slot.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── slotRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── SelectedSlotsModal.jsx
│   │   ├── pages/
│   │   │   ├── Calendar.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── ScheduledClasses.jsx
│   │   ├── utils/
│   │   │   └── calendarUtils.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Contributing

This project was developed as part of a hiring assessment. For any questions or feedback, please contact the development team.
