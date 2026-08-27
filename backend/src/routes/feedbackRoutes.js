const express = require("express");
const {
  getFeedback,
  createFeedback,
  getStats
} = require("../controllers/feedbackController");

const router = express.Router();

router.get("/", getFeedback);
router.post("/", createFeedback);
router.get("/stats", getStats);

module.exports = router;
