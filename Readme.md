Mobile Shop Inventory Management System
 Project Description

The Mobile Shop Inventory Management System is a full-stack application designed to manage mobile phone inventory efficiently.
The system uses Data Structures (Hash Table with Separate Chaining) for fast operations and SQLite database with SQL export for persistent storage.

 Key Features

Add, search, update, and delete mobile products

Hash Table–based inventory management (DSA implementation)

SQLite database for permanent storage

Automatic SQL file export after every CRUD operation

RESTful API using Flask

Responsive web-based GUI using HTML, CSS, and JavaScript

Inventory statistics (total products, total items, total value)

 Technologies Used

Frontend: HTML, CSS, JavaScript

Backend: Python (Flask)

Database: SQLite + SQL file export

DSA: Hash Table with Separate Chaining

API Communication: REST API (JSON)

Others: Flask-CORS

 How to Install Dependencies
 Prerequisites

Make sure you have:

Python 3.9 or above

pip (Python package manager)

Web browser (Chrome / Edge / Firefox)

🔧 Install Required Python Packages

Open terminal or command prompt and run:

pip install flask flask-cors

▶ How to Run the Server (Backend)

Open terminal inside the Backend folder

Run the Flask server:

python app.py


If successful, you will see:

Server running at: http://localhost:5000


📌 The backend API will now be active.

🌐 How to Run the GUI / Web App (Frontend)
Method 1 (Recommended – Flask serves frontend)

Start the backend server

Open your browser

Visit:

http://localhost:5000


✔ The HTML, CSS, and JavaScript UI will load automatically.

Method 2 (Direct Frontend – Optional)

Open the ui or Frontend folder

Double-click index.html

Ensure backend server is running for API calls

📁 Folder Structure Explanation
MobileShopInventoryManagementSystem/
│
├── Code/
│   ├── app.py                 # Flask backend server
│   ├── hash_table.py          # DSA Hash Table implementation
│   ├── mobile_shop.sql        # Auto-generated SQL export
│   ├── data/
│   │   └── mobile_shop.db     # SQLite database
│
├── ui/ (or Frontend/)
│   ├── index.html             # Main GUI page
│   ├── style.css              # UI styling
│   └── script.js              # Frontend logic & API calls
│
├── TestCases/
│   └── test_cases.txt         # Manual test cases
│── demo.mp4                   # Demo of 
|
├── README.md                  # Project documentation
└── Project_Report.pdf         # Final project report