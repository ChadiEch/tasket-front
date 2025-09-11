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
# Environment variables for local development

# For local development with a backend running on localhost:5002
# Uncomment these lines if you have a local backend running on port 5002
# VITE_API_BASE_URL=http://localhost:5002/api
# VITE_WS_BASE_URL=http://localhost:5002

# For connecting to a deployed backend (recommended for Railway deployment)
# Replace these with your actual deployed backend URLs
# VITE_API_BASE_URL=https://your-actual-backend-domain.railway.app/api
# VITE_WS_BASE_URL=https://your-actual-backend-domain.railway.app

# Default configuration using Railway internal networking
# This assumes your backend service is named "tasket-back" in Railway
VITE_API_BASE_URL=http://tasket-back.railway.internal/api
VITE_WS_BASE_URL=http://tasket-back.railway.internal
```

### Backend Requirements

This frontend application requires a backend server to function properly. You have several options:

1. **Run a local backend server**:
   - Set up a Node.js backend on port 5002
   - Uncomment the localhost lines in your .env file

2. **Connect to a deployed backend**:
   - Update the environment variables in your .env file to point to your deployed backend
   - Deploy the backend separately (instructions would be in the backend documentation)

### Default Credentials

When connecting to a new backend, you can use these default credentials:

- Email: admin@example.com
- Password: admin123

### Backend Connection Status

The application includes a backend status checker that will display connection information on the login page. If you see a warning about backend connectivity, please check:

1. That your backend service is running
2. That your VITE_API_BASE_URL in .env points to the correct backend
3. That there are no network/firewall issues preventing connection

## Deployment to Railway

1. Create a new Railway project
2. Connect your GitHub repository
3. Configure the build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Add environment variables:
   - `VITE_API_BASE_URL` = `http://tasket-back.railway.internal/api`
   - `VITE_WS_BASE_URL` = `http://tasket-back.railway.internal`

### Railway Service Naming Requirements

For the internal networking to work correctly:

1. Your backend service MUST be named "tasket-back" in Railway
2. Both frontend and backend services must be in the same Railway project
3. The backend service should listen on port 8080

If your backend service has a different name, you will need to either:
- Rename your backend service to "tasket-back", or
- Update the environment variables to use your actual backend URL

### Connecting to a Deployed Backend

This frontend application requires a backend service to function. You'll need to deploy the backend separately and ensure proper connectivity.

To connect to a deployed backend:

1. Deploy your backend service on Railway
2. Ensure both frontend and backend are in the same Railway project
3. Name your backend service "tasket-back" for automatic internal networking
4. The backend should listen on port 8080

If you cannot name your backend service "tasket-back", you will need to:
1. Find the public URL of your backend service
2. Update the environment variables in your Railway project settings:
   - `VITE_API_BASE_URL` = `https://your-backend-url.up.railway.app/api`
   - `VITE_WS_BASE_URL` = `https://your-backend-url.up.railway.app`

Use the default credentials to log in:
- Email: admin@example.com
- Password: admin123

### Railway Internal Networking

This project is configured to use Railway's internal networking by default. When both the frontend and backend services are deployed on Railway with the backend service named "tasket-back", the frontend will automatically connect to the backend using the internal URL `http://tasket-back.railway.internal`.

This approach provides:
- Better performance (no external network hops)
- Enhanced security (traffic stays within Railway's internal network)
- No need to expose backend ports publicly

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

```