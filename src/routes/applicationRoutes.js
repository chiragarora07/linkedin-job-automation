const express = require("express");

const {
  previewApplications,
  sendApplication,
} = require("../controllers/applicationController");

const router = express.Router();

router.get("/preview", previewApplications);
router.post("/send", sendApplication);

module.exports = router;