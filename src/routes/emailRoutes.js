const express = require("express");
const {
  testSendEmail,
} = require("../controllers/emailController");

const router = express.Router();

router.post("/test", testSendEmail);

module.exports = router;