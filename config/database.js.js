const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();


const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log('Database connected successfully'));
  } catch (err) {
    console.error('Database connection error:', err);
  }
};

module.exports = dbConnection;
