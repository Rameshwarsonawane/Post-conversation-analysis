#Full-Stack Post-Conversation Analysis Tool

This is a full-stack web application built with a Django backend and a React frontend. The application provides a user interface to submit chat conversations, which are then analyzed by a backend service using an AI model. The results are stored in a database and displayed back to the user.

##Architecture

-Backend: Django and Django REST Framework, handling API requests, business logic, database interactions, and communication with the Gemini API.
-Frontend: React, TypeScript, and Vite, providing a modern, dynamic user interface that communicates with the Django backend.
-Database: SQLite (default, easily configurable for PostgreSQL).



##Final File Structure

To avoid confusion, your final project folder should look exactly like this. *Delete any React-related files (`package.json`, `index.html`, `vite.config.ts`, `src/` folder, etc.) from the root directory.

```
.
├── .env
├── README.md
├── api/                  <-- Django App
├── conversation_analyzer/  <-- Django Project
├── frontend/             <-- React App (All frontend code lives here)
│   ├── index.html
│   ├── package.json      <-- The ONLY package.json
│   ├── vite.config.ts
│   └── src/
├── manage.py
└── requirements.txt
```



##Prerequisites

-   [Python](https://www.python.org/) (3.8+ recommended)
-   [Node.js](https://nodejs.org/) (LTS version is recommended)
-   [npm](https://www.npmjs.com/) (comes with Node.js)

##Project Setup

Follow these steps to get the project up and running on your local machine.

###Backend Setup (Django)

First, set up and run the backend server from the project's *root directory*.

*Create and Activate a Python Virtual Environment**

```bash
# In the project root directory
python -m venv venv
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate
```

*Install Python Dependencies*

```bash
pip install -r requirements.txt
```

*Set Up Environment Variables*

Create a `.env` file in the project root. You can copy the example file: `cp .env.example .env`. Then, open the `.env` file and add your Google Gemini API key:

```
# .env
DEBUG=True
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
```

*Run Database Migrations*

```bash
python manage.py migrate
```

*Run the Django Server*

Start the backend server. It will run on `http://localhost:8000`.

```bash
python manage.py runserver
```

*Leave this terminal running.*

---

#Frontend Setup (React)

Open a *new terminal* to set up and run the frontend.

Navigate to the Frontend Directory

```bash
# In the new terminal, from the project root
cd frontend
```

*Install Frontend Dependencies*

```bash
npm install
```

*Run the Frontend Development Server*

This will start the Vite development server on `http://localhost:5173`.

```bash
npm run dev
```

The Vite server is configured to automatically proxy API requests to your running Django backend, so you won't have any CORS issues.

##Access the Application

Open your web browser and navigate to the frontend URL: **`http://localhost:5173`**.
