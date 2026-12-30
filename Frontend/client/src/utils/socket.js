import { io } from "socket.io-client";

// Connect to backend WebSocket TCP socket
const SOCKET_URL = "https://ai-powered-grievance-management.onrender.com";

export const socket = io(SOCKET_URL, {
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 2000,
});

export default socket;

