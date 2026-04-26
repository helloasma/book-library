# Book Library — Full Stack Web Application

A full-stack book library application built with:
- React + Vite
- Node.js + Express
- MongoDB + Mongoose

## Features
- Browse all books
- View book details
- Add new books
- Delete books

## Setup Instructions

```bash
git clone https://github.com/yourusername/book-library.git
cd book-library

cd server
npm install

cd ../client
npm install

cd ../server
cp .env.example .env
node index.js

cd ../client
npm run dev