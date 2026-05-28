const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const { initSocket } = require('./sockets/socketHandler');

const PORT = process.env.PORT || 5000;

// ─── HTTP server ──────────────────────────────────────────────────────────────
const server = http.createServer(app);

// ─── Socket.io ────────────────────────────────────────────────────────────────
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST'],
  },
});

// ─── Start ────────────────────────────────────────────────────────────────────
const start = async () => {
  // Attempt MongoDB — non-fatal so the simulation still runs without a local DB
  try {
    await connectDB();
  } catch (err) {
    console.warn(
      `[WARN] MongoDB unavailable — sensor data will NOT be persisted. (${err.message})`
    );
  }

  server.listen(PORT, () => {
    console.log(`AirSense server running at http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    // Start simulation AFTER the port is open
    initSocket(io);
  });
};

start();
