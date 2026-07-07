const express = require("express");
const cors = require("cors");
require("dotenv").config();

const healthRoutes = require("./src/routes/healthRoutes");
const jobRoutes = require("./src/routes/jobRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

const emailRoutes = require("./src/routes/emailRoutes");
const applicationRoutes = require("./src/routes/applicationRoutes");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use("/api/health", healthRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "LinkedIn Job Automation API is running",
    status: "success",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
