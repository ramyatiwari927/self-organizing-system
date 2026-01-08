const mongoose = require('mongoose');
require('dotenv').config();

// Prefer explicit IPv4 localhost to avoid ::1 / IPv6 issues on some Windows setups
const uri =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/operational_signals';

async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    // eslint-disable-next-line no-console
    console.log('Connected to MongoDB');
    return mongoose.connection;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Mongo connection error', err);
    throw err;
  }
}

module.exports = { connectDB };

