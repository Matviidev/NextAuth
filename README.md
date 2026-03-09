# NextJS Authentication App

A Next.js application with authentication using NextAuth.js and MongoDB.

## Features

- User authentication (signup/login)
- Password change functionality
- Session-based authentication via NextAuth.js
- MongoDB database integration
- Protected routes

## Getting Started

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env.local` file with:

```
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
```

## Tech Stack

- Next.js
- NextAuth.js
- MongoDB
- React
- bcrypt
