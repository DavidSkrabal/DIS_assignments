# Program that uses a NoSQL and an SQL database - Assignment 4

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
