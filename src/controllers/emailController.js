const { sendEmail } = require("../services/gmailService");

const testSendEmail = async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({
        status: "error",
        message: "to, subject and body are required",
      });
    }

    const result = await sendEmail({
      to,
      subject,
      body,
      attachmentPath: "resume/Chirag_Arora_Resume.pdf",
    });

    res.json({
      status: "success",
      message: "Email sent successfully with resume attachment",
      result,
    });
  } catch (error) {
    console.error("Email sending error:", error);

    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  testSendEmail,
};