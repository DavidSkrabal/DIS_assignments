# DIS_assignments
Assignments to subject Data intensive science in LUT 2026

## Airlines Management System - Assignment 2

This project is a web application developed for Assignment 2. It provides a frontend to manage airline data across three separate databases. Users can seamlessly read, add, update, and delete records (CRUD operations) for Employees, Planes, and Flight Lines.

### Features

*   **Three Separate Databases:** Uses three independent SQLite `.db` files (`employees.db`, `planes.db`, `lines.db`).
*   **Dummy Data:** Automatically seeds the databases with initial dummy data upon the first startup.
*   **Full CRUD:** Create, Read, Update, and Delete operations for all three entities.
*   **UI:** A responsive React frontend styled with Bootstrap.

### Technologies Used

*   **Frontend:** React (TypeScript, Vite), Bootstrap for styling.
*   **Backend:** Python, FastAPI.
*   **Database:** SQLite3.

### Demo video
https://lut-my.sharepoint.com/:v:/g/personal/david_skrabal_student_lut_fi/IQDoZo-fj7ktTYCKRFpfTluUAUu2D1Lg56Vq8qv0fTcV4dA?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=u0h21k

---

### How to Run the Project locally

To run this project, you will need to open two separate terminal windows: one for the backend and one for the frontend.

#### 1. Start the Backend (FastAPI)

1. Install the required dependencies:
   ```bash
   pip install "fastapi[standard]"
   ```
4. Start the server:
   ```bash
   fastapi dev main.py
   ```

The backend API will run on `http://127.0.0.1:8000` and the databases will initialize automatically.

#### 2. Start the Frontend (React)

1. Install the Node modules:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## Program that uses a NoSQL and an SQL database - Assignment 4

This project is a web application developed for Assignment 4. It provides a frontend to manage data uploaded from CSV file to SQL and NoSQL databases. Users can seamlessly read, add, update, and delete records (CRUD operations) for all records. It is possible to insert data into SQL only, NoSQL only, or both. There is a button to reseed data. Data included in both databases are synchronized using an eager centralized protocol. 

### Features

*   **Three parts of data (selected horizontally):** First 1/3 records exist in the SQL database, second 1/3 records exists in the NoSQL database and last 1/3 of records exists in both. 
*   **Dummy Data:** Automatically seeds during initialization.
*   **Full CRUD:** Create, Read, Update, and Delete operations for all three options.
*   **UI:** A responsive React frontend styled with Bootstrap.

### Technologies Used

*   **Docker & Docker Compose** 
*   **Frontend:** React (TypeScript, Vite), Bootstrap for styling.
*   **Backend:** Python, FastAPI.
*   **Database:** PostgreSQL, MongoDB.

### Demo video
https://lut-my.sharepoint.com/:v:/g/personal/david_skrabal_student_lut_fi/IQBtq4cQTrEcSKQmWo_K6FttAQHUPR1wRphDXMJ_saOs5_Q?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=nlydzw


### How to Run the Project locally

To run this project, you need to install Docker Desktop.

   ```bash
      docker compose up -d --build
   ```

The web application runs on `http://localhost:5173` and the databases will initialize automatically.