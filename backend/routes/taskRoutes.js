const express = require("express");
const Task = require("../models/Task");
const protect = require("../middleware/authMiddleware");
const Activity = require("../models/Activity");
const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      description,
      boardId,
      workspaceId,
      assignedTo,
      priority,
      dueDate,
      tags
    } = req.body;

    const task = await Task.create({
      title,
      description,
      board: boardId,
      workspace: workspaceId,
      assignedTo,
      priority,
      dueDate,
      tags
    });
    await Activity.create({
        user: req.user._id,
        workspace: workspaceId,
        action: `Created task ${title}`
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



router.get("/:workspaceId", protect, async (req, res) => {
  try {
    const tasks = await Task.find({
      workspace: req.params.workspaceId
    })
      .populate("board", "name")
      .populate("assignedTo", "name email");

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.put("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.put("/:id/move", protect, async (req, res) => {
  try {
    const { boardId } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { board: boardId },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    await Activity.create({
        user: req.user._id,
        workspace: task.workspace,
        action: "Moved task to another board"
        });
    res.json({
      message: "Task moved successfully",
      task
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;