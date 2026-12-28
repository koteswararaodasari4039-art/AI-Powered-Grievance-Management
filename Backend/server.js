import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

// Connect to MongoDB
connectDB();

// Create HTTP Server for socket integration
const server = http.createServer(app);

// Initialize Socket.io WebSocket Server
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
  pingInterval: 10000, // Send TCP ping packet every 10 seconds
  pingTimeout: 5000,   // Socket timeout after 5 seconds
});

// Store io instance on app context for access in controllers
app.set("io", io);

// WebSocket Network Event Handlers
io.on("connection", (socket) => {
  console.log(`🔌 [Network] Client Socket Connected: ${socket.id} (IP: ${socket.handshake.address})`);

  // Join role-specific socket channels/rooms
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`📡 [Network] Socket ${socket.id} joined channel: ${room}`);
  });

  // Client Ping RTT Probe
  socket.on("ping_probe", (data, callback) => {
    if (typeof callback === "function") {
      callback({
        serverTime: Date.now(),
        clientSentTime: data?.clientTimestamp || Date.now(),
      });
    }
  });

  socket.on("disconnect", (reason) => {
    console.log(`❌ [Network] Client Socket Disconnected: ${socket.id} (Reason: ${reason})`);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Network & WebSocket API Server running on port ${PORT}`);
  console.log(`🌐 Application Protocol: HTTP/1.1 & WebSockets (TCP Port ${PORT})`);
});