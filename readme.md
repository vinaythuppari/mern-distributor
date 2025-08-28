# AgentSync - Task Distribution System

AgentSync is a MERN stack application that allows an admin to manage agents and distribute tasks. Agents can log in to see their assigned tasks and mark them as completed.  

---

## Project Structure

root/
│
├─ server/ # Backend (Express + MongoDB)
│ ├─ config/db.js
│ ├─ controllers/
│ ├─ middleware/
│ ├─ models/
│ ├─ routes/
│ ├─ index.js # Main server file
│ └─ .env # Environment variables
│
├─ client/ # Frontend (React + Tailwind CSS)
│ ├─ src/
│ ├─ index.html
│ ├─ package.json
│ └─ ...

yaml
Copy code

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <repo-folder>
2. Setup Backend
bash
Copy code
cd server
npm install
Create .env file inside server folder:
ini
Copy code
PORT=5000
MONGO_URI=<Your MongoDB Atlas URI>
JWT_SECRET=<Your JWT Secret>
3. Setup Frontend
bash
Copy code
cd ../client
npm install
Running the Project
1. Start the backend server
bash
Copy code
cd server
npm run dev
Server will run on http://localhost:5000

2. Start the frontend client
bash
Copy code
cd client
npm run dev
Client will run on http://localhost:5173 (or the port Vite assigns)

Login Credentials
Admin Login
Email: vinay@example.com

Password: admin123

Client / Agent Login
Email: agent1@gmail.com

Password: agent1

Features
Admin can:

Add and manage agents

Upload tasks via CSV or Excel

Assign tasks automatically to agents

Agents can:

View their tasks

Mark tasks as completed

Authentication & authorization with JWT

Task status tracking (pending / completed)

Tailwind CSS for styling

Frontend input validation with appropriate error messages

Notes
Make sure MongoDB Atlas connection is active.

Only users with role: agent will be assigned tasks.

Use .env to store sensitive credentials.

File upload supports CSV and Excel formats.

Scripts
Server
bash
Copy code
npm run dev     # Start server in development mode with nodemon
npm start       # Start server in production mode
Client
bash
Copy code
npm run dev     # Start React frontend
npm run build   # Build production frontend
