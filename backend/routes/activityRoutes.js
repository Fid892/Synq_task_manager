const express = require("express");
const Activity = require("../models/Activity");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:workspaceId", protect, async (req, res) => {
  try {
    const activities = await Activity.find({
      workspace: req.params.workspaceId
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(activities);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;