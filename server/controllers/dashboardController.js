const Project = require("../models/Project");
const Task = require("../models/Task");

exports.getDashboard = async (req, res) => {
  try {
    const owner = req.user._id;
    const now = new Date();

    const [
      totalProjects,
      activeProjects,
      completedProjects,
      plannedProjects,
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      overdueTasks,
      openBugs,
      priorityStats,
      recentProjects,
      recentTasks,
    ] = await Promise.all([
      Project.countDocuments({ owner }),

      Project.countDocuments({
        owner,
        status: "In Progress",
      }),

      Project.countDocuments({
        owner,
        status: "Completed",
      }),

      Project.countDocuments({
        owner,
        status: "Planned",
      }),

      Task.countDocuments({ owner }),

      Task.countDocuments({
        owner,
        status: "Done",
      }),

      Task.countDocuments({
        owner,
        status: "In Progress",
      }),

      Task.countDocuments({
        owner,
        status: "To Do",
      }),

      Task.countDocuments({
        owner,
        dueDate: {
          $ne: null,
          $lt: now,
        },
        status: { $ne: "Done" },
      }),

      Task.countDocuments({
        owner,
        type: "Bug",
        status: { $ne: "Done" },
      }),

      Task.aggregate([
        {
          $match: { owner },
        },
        {
          $group: {
            _id: "$priority",
            count: { $sum: 1 },
          },
        },
      ]),

      Project.find({ owner })
        .sort({ updatedAt: -1 })
        .limit(5)
        .select("name status priority updatedAt"),

      Task.find({ owner })
        .sort({ updatedAt: -1 })
        .limit(5)
        .populate("project", "name")
        .select(
          "title status priority project type updatedAt"
        ),
    ]);

    const completionRate =
      totalTasks === 0
        ? 0
        : Math.round(
            (completedTasks / totalTasks) * 100
          );

    const priorityDistribution = {
      Low: 0,
      Medium: 0,
      High: 0,
      Critical: 0,
    };

    priorityStats.forEach((item) => {
      priorityDistribution[item._id] = item.count;
    });

    res.status(200).json({
      success: true,

      projects: {
        total: totalProjects,
        active: activeProjects,
        completed: completedProjects,
        planned: plannedProjects,
      },

      tasks: {
        total: totalTasks,
        completed: completedTasks,
        inProgress: inProgressTasks,
        todo: todoTasks,
        overdue: overdueTasks,
        openBugs,
        completionRate,
      },

      priorityDistribution,
      recentProjects,
      recentTasks,
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard data",
    });
  }
};