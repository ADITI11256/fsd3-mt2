const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME || 'CampusLostFoundDB';

  if (!mongoUri) {
    throw new Error(
      'MONGO_URI is not defined. Please configure it in backend/.env or your deployment environment.'
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName,
    });
    console.log(
      `MongoDB Connected: ${conn.connection.host} (Database: ${conn.connection.name})`
    );
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
