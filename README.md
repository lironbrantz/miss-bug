# MissBug

**Full-Stack Bug Tracking & Management System**

MissBug is a full-stack web application for tracking and managing software bugs, featuring user authentication, role-based access control, personal user profiles, and an administration dashboard.

[Live Demo](https://miss-bug-fyss.onrender.com) · [Source Code](https://github.com/lironbrantz/miss-bug)

## Features

### Bug Management

- Create, view, update, and delete bugs.
- Server-side filtering, sorting, and pagination.
- Filter bugs by title, severity, and labels.

### Authentication & Authorization

- User registration, login, and logout.
- Cookie-based authentication with encrypted tokens.
- Session management using Session Storage.
- Bug ownership and role-based permissions.

### User Profile

- Personal dashboard displaying bugs created by the authenticated user.
- Update and delete owned bugs.

### Admin Dashboard

- View and manage registered users.
- Edit and delete any bug in the system.
- Prevent deletion of users who own existing bugs.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS3 |
| Backend | Node.js, Express |
| API | REST API, Axios |
| Authentication | Cryptr, Cookie Parser |
| Data Storage | JSON files, Session Storage |
| Deployment | Render |
| Version Control | Git, GitHub |

## Project Highlights

- Client-server architecture with reusable React components and dedicated service layers.
- Server-side authentication and authorization.
- State management and conditional rendering.
- Responsive layouts for desktop and mobile devices.
- Environment-based server configuration.

## Run Locally

```bash
git clone https://github.com/lironbrantz/miss-bug.git
cd miss-bug
npm ci
npm start
```

Open [http://localhost:3030](http://localhost:3030) in your browser.

## Deployment

The application is deployed on Render. Server configuration uses environment variables for the port and encryption key.

This project was developed as part of the Coding Academy Full-Stack Bootcamp. It uses JSON file storage and a simplified authentication implementation for educational purposes rather than production use.

## Author

**Liron Brantz** — [GitHub](https://github.com/lironbrantz) · [LinkedIn](https://www.linkedin.com/in/lironbrantz/)
