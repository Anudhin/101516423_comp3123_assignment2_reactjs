# COMP3123 - Assignment 1
## Student: Anudhin Thomas (101516423)

This project is a backend API built using Node.js, Express, and MongoDB.

## Features
- User signup & login (JWT authentication)
- Employee CRUD operations
- Employee search
- Profile picture upload using multer

## How to Run
1. Install dependencies:
   npm install

2. Create .env file:
   PORT=3000
   MONGODB_URI=your_mongodb_url
   JWT_SECRET=your_secret
   JWT_EXPIRES_IN=1d

3. Start server:
   npm start

## API Base URL
http://localhost:3000/api/v1

## Folders
- src/controllers
- src/routes
- src/models
- src/uploads (for images)

## Tools Used
Node.js, Express, MongoDB, Mongoose, Multer, JWT
