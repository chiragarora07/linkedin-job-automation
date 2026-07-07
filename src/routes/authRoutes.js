const express = require("express");
const {
  handleGoogleCallback,
  startGoogleAuth,
} = require("../controllers/authController");

const router = express.Router();

router.get("/google", startGoogleAuth);
router.get("/google/callback", handleGoogleCallback);

module.exports = router;
