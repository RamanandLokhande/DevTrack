const mongoose = require("mongoose");
const Task = require("../models/Task");
const Project = require("../models/Project");

const allowedFields = [
  "title",
  "description",
  "type",
  "status",
  "priority",
  "dueDate",
];

const getTaskData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  return data;
};

const handleError = (res, error) => {
  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  console.error(error.message);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { projectId } = req.body;

    if (!mongoose.isObjectIdOrHexString(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const task = await Task.create({
      ...getTaskData(req.body),
      project: project._id,
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET ALL TASKS
exports.getTasks = async (req, res) => {
  try {
    const filter = {
      owner: req.user._id,
    };

    if (req.query.projectId) {
      if (!mongoose.isObjectIdOrHexString(req.query.projectId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project ID",
        });
      }

      filter.project = req.query.projectId;
    }

    if (req.query.status) {
      const statuses = ["To Do", "In Progress", "Done"];

      if (!statuses.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task status",
        });
      }

      filter.status = req.query.status;
    }

    if (req.query.priority) {
      const priorities = ["Low", "Medium", "High", "Critical"];

      if (!priorities.includes(req.query.priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task priority",
        });
      }

      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter)
      .populate("project", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET SINGLE TASK
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      owner: req.user._id,
    }).populate("project", "name");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      {
        $set: getTaskData(req.body),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};