const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for testing
  },
});



// Socket.IO connection test
io.on("connection", (socket) => {
  console.log("A client connected:", socket.id);

  // Send welcome message
  socket.emit("welcome", "Hello from server!");

  // Listen for messages from client
  socket.on("message", (data) => {
    console.log("Message from client:", data);
    socket.emit("reply", `Server received: ${data}`);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start server
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
