# 🚀 Backend API Development

## 📌 Project Overview

This project is a Backend API Development project created as part of the DecodeLabs Full Stack Internship.

The goal of this project is to build a simple REST API using Node.js and Express.js that can handle requests, process JSON data, and send responses.

This project demonstrates basic backend concepts like API routing, request handling, response handling, and input validation.

---

# 🛠 Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman (API Testing)

---

# ✨ Features

## ✅ API Server

- Created a backend server using Express.js
- Handles client requests and sends responses


## ✅ GET API

Fetches student information from the server.

Endpoint:


GET /students



## ✅ POST API

Creates new student data using JSON input.

Endpoint:


POST /students



## ✅ Input Validation

Checks required fields before adding data.

Example:

If name is missing, API returns an error message.

---

# 📂 Project Structure


Project-2-Backend-API

│
├── node_modules
│
├── routes
│ └── studentRoutes.js
│
├── server.js
│
├── package.json
│
├── package-lock.json
│
└── README.md


---

# ▶️ How to Run

## Step 1: Install dependencies


npm install


## Step 2: Start server


node server.js


Server runs on:


http://localhost:3000


---

# 🔗 API Testing

## GET Students

URL:


http://localhost:3000/students


Method:


GET



## Add Student

URL:


http://localhost:3000/students


Method:


POST


Example JSON:

```json
{
    "name":"Afreen",
    "course":"Backend Development"
}
🎯 Learning Outcomes

Through this project I learned:

Creating backend servers
Working with Express.js
Building REST APIs
Handling JSON data
Testing APIs using Postman
Understanding client-server communication
👩‍💻 Author

Afreen

Full Stack Developer Intern Candidate

🙏 Acknowledgement

Thanks to DecodeLabs for providing this internship opportunity and helping me improve my Full Stack Development skills.