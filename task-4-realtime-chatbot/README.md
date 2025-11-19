# **Task 4 — Real-Time Chatbot (Frontend + Backend)**

A fully functional **real-time chatbot** built using **Socket.io**, **Express**, and a modern **glass UI** frontend.

This task demonstrates real-time full-duplex communication between client and server using WebSockets.

---

## **Features**

### Real-Time Messaging

Instant communication between user and bot over Socket.io.

### Smart Bot Replies

Enhanced rule-based bot logic with:

* greetings
* follow-ups
* small-talk
* jokes
* fallback responses

### Clean & Modern UI

* Glassmorphism
* Neon blue accents
* Smooth animations
* Responsive layout
* Scrollable chat box

### Timestamps

Each message includes a readable timestamp.

### Fully Responsive

Works on mobile, tablets, and desktop.

### Simple Setup

No database or external API required.

---

## **Tech Stack**

### **Frontend**

* HTML
* CSS
* JavaScript
* Socket.io-client

### **Backend**

* Node.js
* Express.js
* Socket.io
* CORS

---

## **Folder Structure**

```
task-4-realtime-chatbot/
│── backend/
│   │── server.js
│   │── socketHandler.js
│   │── package.json
│   │── .gitignore
│
│── frontend/
│   │── index.html
│   │── style.css
│   │── script.js
│── README.md
```

---

## Backend Setup

### 1️. Navigate to backend folder

```
cd task-4-realtime-chatbot/backend
```

### 2️. Install dependencies

```
npm install
```

### 3️. Start server

```
npm start
```

Server will run on: [http://localhost:5000](http://localhost:5000)

---

## Frontend Setup

Open the frontend `index.html` file in a browser:

---

## **Socket Events**

### **Frontend → Backend**

```
socket.emit("chatMessage", message)
```

### **Backend → Frontend**

```
socket.emit("botReply", reply)
```

Connection:

```js
const socket = io("http://localhost:5000");
```

---

## 🤖 **Bot Logic Example**

Bot replies are handled inside:

```
backend/socketHandler.js
```
