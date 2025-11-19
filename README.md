# GoldJar Full Stack Assignment

This repository contains all **4 tasks** required for the GoldJar Full-Stack Developer assignment.
Each task is stored in its own folder and runs independently.

---

## **Folder Structure**

```
goldjar-assignment/
│── task-1-todo-frontend/
│── task-2-backend-crud/
│── task-3-auth-backend/
│── task-4-realtime-chatbot/
│── README.md
```

---

# Task 1 — Todo App (Frontend)

### **Tech Stack:**

* React

### **Features:**

* Add / Edit / Delete / Complete tasks
* LocalStorage persistence
* Responsive UI
* Beautiful modern glass design
* Placeholder message when empty

### **Run Project:**

```
cd task-1-frontend-react
npm install
npm start
```

---

# Task 2 — CRUD API (Backend)

### **Tech Stack:**

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS

### **Features:**

* Create / Read / Update / Delete API
* Clean controller & route structure
* Full RESTful design
* ThunderClient tested

### **Run Project:**

```
cd task-2-backend-crud
npm install
npm start
```

---

# Task 3 — Authentication System (Backend)

### **Tech Stack:**

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Bcrypt
* Nodemailer (Gmail/Mailtrap)

### **Features:**

* Register
* Login (JWT)
* Forgot password (email link)
* Reset password (secure token + expiry)
* Email format validation
* Password hashing

### **Run Project:**

```
cd task-3-backend-auth
npm install
npm start
```

⚠️ Add your environment variables inside `.env`:

```
MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email (gmail)
EMAIL_PASS=your_app_password (gmail)
```

---

# Task 4 — Real-Time Chatbot (Frontend + Backend)

### **Tech Stack:**

* Node.js
* Express.js
* Socket.io
* HTML / CSS / JS

### **Features:**

* Real-time messaging
* AI-like smart responses
* Responsive layout
* Timestamps

### **Run Backend:**

```
cd task-4-realtime-chatbot/backend
npm install
npm start
```

### **Run Frontend:**

Simply open:

```
task-4-realtime-chatbot/frontend/index.html
```

in browser.

---

# Installation (All Tasks)

Clone the repo:

```
git clone https://github.com/Knight9876/goldjar-assignment.git
cd goldjar-assignment
```

Each task has its own setup instructions inside.
