const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Enable CORS for Socket.IO
const io = socketIo(server, {
  cors: {
    origin: "*", // Allow all origins for testing
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Enable CORS for Express
app.use(cors());

const PORT = process.env.PORT || 3000;

// Basic route to test if server is running
app.get('/', (req, res) => {
  res.send('Socket.IO Server is running! 🚀');
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('🔌 User connected:', socket.id);
  
  // Example event listeners
  socket.on('message', (data) => {
    console.log('📨 Received message:', data);
    // Broadcast message to all connected clients
    io.emit('message', data);
  });
  
  socket.on('join_room', (room) => {
    socket.join(room);
    console.log(`👥 User ${socket.id} joined room: ${room}`);
    socket.to(room).emit('user_joined', `User ${socket.id} joined the room`);
  });
  
  socket.on('room_message', (data) => {
    console.log('🏠 Room message:', data);
    socket.to(data.room).emit('room_message', data);
  });
  
  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.IO server ready for connections`);
});