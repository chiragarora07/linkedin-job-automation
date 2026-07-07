const {
  prepareJobApplications,
  sendJobApplication,
} = require("../services/applicationService");

const previewApplications = async (req, res) => {
  try {
    const applications =
      await prepareJobApplications();

    res.json({
      status: "success",
      message:
        "Applications prepared for review. No emails were sent.",
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const sendApplication = async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    const result = await sendJobApplication({
      to,
      subject,
      body,
    });

    res.json({
      status: "success",
      message:
        "Application email sent with resume attached.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  previewApplications,
  sendApplication,
};