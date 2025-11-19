import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import socketHandler from "./socketHandler.js";

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",  // allow frontend (React or HTML)
    methods: ["GET", "POST"]
  },
});

// Handle sockets in a separate file
io.on("connection", (socket) => {
  socketHandler(socket);
});

app.get("/", (req, res) => {
  res.send("Real-time Chatbot Backend is Running");
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
