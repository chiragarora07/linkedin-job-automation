const express = require("express");
const {
  getContactableJobs,
  getJobs,
  getRecentJobs,
  getLinkedInJobs,
} = require("../controllers/jobController");

const router = express.Router();

router.get("/", getJobs);
router.get("/recent", getRecentJobs);
router.get("/contactable", getContactableJobs);
router.get("/linkedin", getLinkedInJobs);
module.exports = router;
