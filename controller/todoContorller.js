// import the Todo model
const Todo = require('../model/TodoModel');


// define the route handler function
const createTodo = async (req, res) => {
  try {
    // extract title and description from request body
    const { title, description } = req.body;
    // create a new Todo document and save it to the database
    const newTodo = await Todo.create({
      title,
      description
    });
    // send a success response with the created Todo
    res.status(201).json(
        {success: true,
        message: 'Todo created successfully',
        todo: newTodo });
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// creating getTodos controller
const getTodos = async (req, res) => {
  try {
    // fetch all Todo documents from the database
    const todos = await Todo.find();
    // respond with the list of todos
    res.status(200).json({ success: true, todos });
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const getsingleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById({ _id: id });
    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }
    res.status(200).json({ success: true, todo });
  } catch (error) {
    console.error('Error fetching todo:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      { _id: id },
      { title, description },
      { new: true }
    );
    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }
    res.status(200).json({ success: true, todo });
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete({ _id: id });
    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    } 
    res.status(200).json({ success: true, message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { createTodo, getTodos, getsingleTodo, updateTodo, deleteTodo};