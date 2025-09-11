# Tasket - Employee Task Management System

Tasket is a comprehensive employee task management system built with React. It provides features for managing departments, employees, and tasks with real-time updates.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Deployment to Railway](#deployment-to-railway)
- [Project Details](#project-details)
  - [Authentication](#authentication)
  - [Role-Based Access Control](#role-based-access-control)
  - [Real-Time Features](#real-time-features)
  - [File Uploads](#file-uploads)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Development](#development)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

## Features

- User authentication (Admin, Manager, Employee roles)
- Department management
- Employee management with photo uploads
- Task management with attachments
- Calendar view for tasks
- Real-time updates using WebSockets
- Role-based access control
- File upload support for task attachments
- Responsive design for mobile and desktop
- Live notifications

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Context API for state management
- Socket.IO Client for real-time communication

## Project Structure

```
tasket/
├── src/
│   ├── components/
│   ├── context/
│   ├── lib/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── vite.config.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tasket
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5002/api
VITE_WS_BASE_URL=http://localhost:5002
```

## Deployment to Railway

1. Create a new Railway project
2. Connect your GitHub repository
3. Configure the build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Add environment variables:
   - `VITE_API_BASE_URL` = `https://your-backend-url.up.railway.app/api`
   - `VITE_WS_BASE_URL` = `https://your-backend-url.up.railway.app`

## Project Details

### Authentication

The application uses JWT tokens for authentication:
- Users log in with email and password
- Tokens are stored in localStorage
- Tokens are automatically refreshed
- Protected routes require authentication

Default admin user:
- Email: admin@example.com
- Password: admin123

### Role-Based Access Control

There are three user roles:
1. **Admin**: Full access to all features
2. **Manager**: Department-level access
3. **Employee**: Personal task access

### Real-Time Features

- Live task updates using WebSockets
- Real-time notifications
- Concurrent user editing indicators
- Instant UI updates without page refresh

### File Uploads

- Employee photos
- Task attachments (documents, images, links)
- File validation and storage
- Proper URL handling for uploaded files

## API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Database Schema

```
