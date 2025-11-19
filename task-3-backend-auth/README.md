# **Task 3 — Authentication System (Backend)**

A complete authentication backend built using **Node.js**, **Express.js**, and **MongoDB**.
Includes secure login, registration, password reset via email, and JWT-based authentication.

---

## **Features**

### User Registration

* Stores name, email, and hashed password
* Rejects duplicate emails
* Validates email format

### User Login

* JWT-based login
* Checks hashed password using bcrypt
* Returns token on successful login

### Forgot Password

* Generates secure 32-byte reset token
* Sends reset link to user email
* Token + expiry stored in MongoDB

### Reset Password

* Validates reset token + expiry
* Updates password securely
* Deletes token after use

### Security

* Password hashing with bcrypt
* JWT secret stored in `.env`
* Reset tokens expire in 10 minutes
* Nodemailer with secure app password

---

## **Tech Stack**

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT
* BcryptJS
* Nodemailer
* CORS
* Crypto

---

## **Folder Structure**

```
task-3-backend-auth/
│── src/
│   │── config/
│   │   └── db.js
│   │── controllers/
│   │   └── authController.js
│   │── models/
│   │   └── User.js
│   │── routes/
│   │   └── authRoutes.js
│   │── utils/
│   │       └── sendEmail.js
│   │── server.js
│
│── .env
│── .gitignore
│── package.json
│── README.md
```

---

## **Environment Variables (`.env`)**

Create a `.env` file inside this folder containing:

```
MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail_or_mailtrap_user
EMAIL_PASS=your_app_password
```

---

## **Installation & Setup**

### 1️. Navigate to project folder

```
cd task-3-backend-auth
```

### 2️. Install dependencies

```
npm install
```

### 3️. Start the server

```
npm start
```

Server will run on: [http://localhost:5000](http://localhost:5000)

---

## **How Forgot Password Works (Simple Explanation)**

1.  User enters email
2.  Backend creates secure token
3.  Saves token + expiry in database
4.  Sends an email like:

```
http://localhost:3000/reset-password/<token>
```

5.  User resets password
6.  Token is deleted
