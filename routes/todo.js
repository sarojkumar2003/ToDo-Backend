
const express = require('express');
// create a router instance
const router = express.Router();
// import the controller
const {createTodo, getTodos, getsingleTodo, updateTodo, deleteTodo} = require('../controller/todoContorller.js');

// define the route for creating a new todo
router.post('/createTodos', createTodo);
// get todos route
router.get('/getTodos', getTodos);
// get single todo route
router.get('/getTodos/:id', getsingleTodo);
// update todo route
router.put('/updateTodo/:id', updateTodo);
// delete todo route
router.delete('/deleteTodo/:id', deleteTodo);

module.exports = router;