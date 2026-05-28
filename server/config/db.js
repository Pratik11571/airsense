const mongoose = require('mongoose');

/**
 * Establish a connection to MongoDB using MONGO_URI from environment.
 * Throws on failure — the caller (server.js) decides whether to exit or
 * continue in simulation-only mode.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    // Re-throw so server.js can handle gracefully
    throw new Error(`MongoDB connection error: ${err.message}`);
  }
};

module.exports = { connectDB };
