const Project = require("../models/Project");
const Task = require("../models/Task");

const allowedFields = [
  "name",
  "description",
  "status",
  "priority",
  "startDate",
  "deadline",
];

const getProjectData = (body) => {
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

// CREATE PROJECT
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...getProjectData(req.body),
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET ALL USER PROJECTS
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET SINGLE PROJECT
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// UPDATE PROJECT
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      {
        $set: getProjectData(req.body),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE PROJECT
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const deletedTasks = await Task.deleteMany({
      project: project._id,
      owner: req.user._id,
    });

    await project.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Project and associated tasks deleted successfully",
      deletedTasks: deletedTasks.deletedCount,
    });
  } catch (error) {
    return handleError(res, error);
  }
};