const Task = require("../models/Task");

// Get all tasks
const getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

// Add new task
const addTask = async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Task title is required" });

  const newTask = await Task.create({ title });
  res.status(201).json(newTask);
};

// Delete task
const deleteTask = async (req, res) => {
  const { id } = req.params;
  await Task.findByIdAndDelete(id);
  res.json({ message: "Task deleted" });
};

module.exports = { getTasks, addTask, deleteTask };
