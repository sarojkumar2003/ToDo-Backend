const express = require('express');
const app = express();
// Load config from .env file
const dotenv = require('dotenv');
dotenv.config();
// set the port from environment variables or default to 4000
const PORT = process.env.PORT || 4000;

// middleware to parse JSON request bodies 
app.use(express.json());

// import the database connection function
const dbConnection = require('./config/database.js');
dbConnection();
// import the todo routes
const todoRoutes = require('./routes/todo.js'); 

// mount the todo routes at /api/v1
app.use('/api/v1', todoRoutes);

// default route for health check
app.get('/', (req, res) => {
  res.send('<h1>This is Home Page</h1>');
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`); 
});