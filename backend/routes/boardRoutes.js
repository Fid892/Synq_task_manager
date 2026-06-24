const express = require("express");
const Board = require("../models/Board");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { name, workspaceId } = req.body;

    const board = await Board.create({
      name,
      workspace: workspaceId
    });

    res.status(201).json(board);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
router.get("/:workspaceId", protect, async (req, res) => {
  try {

    const boards = await Board.find({
      workspace: req.params.workspaceId
    });

    res.json(boards);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
module.exports = router;