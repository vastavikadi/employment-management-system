# Employment Management System

Node.js + Express + MongoDB CRUD web app for managing employees and departments.

## Features

- Department CRUD: create, list, edit, delete departments
- Employee CRUD: create, list, edit, delete employees
- Department-to-employee relationship using MongoDB references
- Basic validations and user-facing error messages

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- EJS templates
- Method Override for PUT/DELETE forms

## Setup

1. Install dependencies:
   npm install

2. Configure environment:
   Copy .env.example to .env and update values if needed.

3. Start MongoDB locally (or use a cloud URI).

4. Run development server:
   npm run dev

5. Open:
   <http://localhost:3000>

## Routes

- /employees
- /departments
