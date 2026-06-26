# 🚀 Backend API Development

## 📌 Project Overview

This project is a Backend API Development project created as part of the DecodeLabs Full Stack Internship.

The goal of this project is to build a REST API using Node.js, Express.js, and PostgreSQL.

The API can handle client requests, process JSON data, store information in a database, and send responses.

This project demonstrates backend concepts like API routing, CRUD operations, database integration, request handling, and validation.

---

## 🛠 Technologies Used

- Node.js
- Express.js
- JavaScript
- PostgreSQL
- pgAdmin 4
- Postman (API Testing)

---

# ✨ Features

## ✅ Backend Server

- Created a backend server using Express.js
- Handles HTTP requests and responses
- Uses JSON data format

---

## ✅ CRUD Operations

This API supports complete CRUD functionality:

### 1. Create Student

**Method:**


POST


**Endpoint:**


/students


Example JSON:

```json
{
    "name":"Afreen",
    "course":"Backend Development"
}
2. Read Students

Method:

GET

Endpoint:

/students

Fetches all student records from PostgreSQL database.

3. Update Student

Method:

PUT

Endpoint:

/students/:id

Updates existing student information.

4. Delete Student

Method:

DELETE

Endpoint:

/students/:id

Deletes student records from database.

📂 Project Structure
Backend-API

│
├── config
│   └── db.js
│
├── controllers
│   └── studentController.js
│
├── routes
│   └── studentRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
▶️ How to Run
Step 1: Install Dependencies
npm install
Step 2: Start Server
node server.js

Server runs on:

http://localhost:3000
🔗 API Testing

Use Postman to test APIs.

Base URL:

http://localhost:3000

Available APIs:

GET     /students

POST    /students

PUT     /students/:id

DELETE  /students/:id
🎯 Learning Outcomes

Through this project I learned:

Creating backend servers
Working with Express.js
Building REST APIs
Connecting PostgreSQL database
Performing CRUD operations
Testing APIs using Postman
Handling JSON data
Organizing backend code using routes and controllers
👩‍💻 Author

Afreen

Full Stack Developer Intern Candidate

🙏 Acknowledgement

Thanks to DecodeLabs for providing this internship opportunity and helping me improve my Full Stack Development skills.


After pasting:

Click **Commit changes** ✅

Your GitHub README will now match your actual Project 3. 🚀
