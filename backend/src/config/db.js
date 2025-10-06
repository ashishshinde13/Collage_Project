const mongoose = require('mongoose');

/**
 * Connect to MongoDB with a small retry/backoff strategy and helpful logs.
 * - Reads connection string from process.env.MONGO_URI (ensure dotenv is loaded by server.js)
 * - Throws an Error if MONGO_URI is missing
 */
const connectDB = async (opts = {}) => {
  const {
    maxRetries = 5,
    retryDelayMs = 2000, // initial retry delay
  } = opts;

  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not set in environment variables');
  }

  // Helpful mongoose event logging
  mongoose.connection.on('connected', () => {
    console.log('MongoDB: connected');
  });
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });
  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB: disconnected');
  });
  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB: reconnected');
  });

  let attempts = 0;
  const connectWithRetry = async () => {
    attempts += 1;
    try {
      // Mongoose v6 sets good defaults; pass options here if you need them
      const conn = await mongoose.connect(uri, {
        // Example options (optional)
        // serverSelectionTimeoutMS: 5000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    } catch (err) {
      console.error(`MongoDB connect attempt ${attempts} failed:`, err.message);
      if (attempts < maxRetries) {
        const delay = retryDelayMs * attempts;
        console.log(`Retrying MongoDB connection in ${delay}ms...`);
        await new Promise((r) => setTimeout(r, delay));
        return connectWithRetry();
      }
      // After max retries, rethrow so caller can decide what to do (exit or keep going)
      throw err;
    }
  };

  return connectWithRetry();
};

module.exports = connectDB;
