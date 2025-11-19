# **Task 2 — CRUD API (Backend)**

A lightweight, clean, and well-structured **CRUD API** built using Node.js, Express, and MongoDB.
This backend handles Create, Read, Update, and Delete operations for a simple resource.

---

## **Features**

### Create Item

Add new records using POST requests.

### Get All Items

Fetch all stored records from MongoDB.

### Update Item

Modify existing items (PUT or PATCH).

### Delete Item

Remove items permanently.

### MongoDB Database

Uses Mongoose for modeling & schema validation.

### CORS Enabled

Frontend can connect without issues.

### Clean Project Structure

Controller + Routes + Model separation.

---

## **Tech Stack**

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* Nodemon (Dev only)

---

## **Folder Structure**

```
task-2-backend-crud/
│── src/
│── config/
│   │   └── db.js
│   │── models/
│   │   └── Task.js
│   │── controllers/
│   │   └── taskController.js
│   │── routes/
│   │   └── taskRoutes.js
│   │── server.js
│
│── .env
│── package.json
│── .gitignore
│── README.md
```

---

## **Environment Variables (`.env`)**

Create a `.env` file inside this folder containing:

```
MONGO_URI=your_mongo_uri
```

---

#**Installation & Setup**

### 1️. Navigate to the folder

```
cd task-2-backend-crud
```

### 2️. Install dependencies

```
npm install
```

### 3. Start server

```
npm start
```

Server will run on: [http://localhost:5000](http://localhost:5000)