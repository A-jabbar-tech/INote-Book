iNotebook
A MERN stack cloud-based notebook application where users can securely create, edit, delete, and manage their personal notes. Authentication is implemented using JWT for a personalized and secure experience.

Features

User Authentication (Signup / Login with JWT)

Create, Read, Update, Delete (CRUD) Notes

Cloud-based – access notes from anywhere

Edit Notes in real-time

Delete Notes securely

Responsive Frontend built with React

RESTful APIs powered by Express & Node.js

MongoDB for data storage

Tech Stack

Frontend: React, Context API, Bootstrap

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ODM)

Authentication: JWT (JSON Web Token)

Project Structure
iNotebook/
backend/ -> Express + MongoDB backend APIs
routes/ -> Auth & Notes routes
models/ -> Mongoose models
middleware/ -> JWT middleware
frontend/ -> React app
src/
context/ -> Notes Context API
components/ -> UI Components
App.js
README.md

Installation

Clone the repo
git clone https://github.com/your-username/inotebook.git

cd inotebook

Backend Setup
cd backend
npm install
npx nodemon ./index.js

Frontend Setup
cd frontend
npm install
npm ru dev 
or 
npm run both

Environment Variables
Create a .env file in the backend folder and add:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key