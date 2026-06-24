const express = require("express");
const Comment = require("../models/Comment");
const protect = require("../middleware/authMiddleware");
const Task = require("../models/Task");
const Activity = require("../models/Activity");
const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { taskId, text } = req.body;

    const comment = await Comment.create({
      task: taskId,
      user: req.user._id,
      text
    });
    const task = await Task.findById(taskId);

await Activity.create({
  user: req.user._id,
  workspace: task.workspace,
  action: "Added a comment"
});

    res.status(201).json(comment);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/:taskId", protect, async (req, res) => {
  try {

    const comments = await Comment.find({
      task: req.params.taskId
    }).populate("user", "name");

    res.json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;