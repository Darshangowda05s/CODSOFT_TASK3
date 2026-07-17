import Task from "../models/task.model.js";

// Create Task
export const createTask = async (req, res,next) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// Get All Tasks
export const getAllTasks = async (req, res, next) => {
  try {
    const { completed, search } = req.query;

    const filter = {};

    // Filter by completion status
    if (completed !== undefined) {
      filter.completed = completed === "true";
    }

    // Search by title
    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const tasks = await Task.find(filter);

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// Get Single Task
export const getTaskById = async (req, res,next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// Update Task
export const updateTask = async (req, res,next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// Delete Task
export const deleteTask = async (req, res,next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};