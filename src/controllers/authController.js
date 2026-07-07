const {
  exchangeCodeForTokens,
  generateGoogleAuthUrl,
} = require("../services/googleAuthService");

const startGoogleAuth = (req, res) => {
  try {
    const authUrl = generateGoogleAuthUrl();

    res.json({
      status: "success",
      message: "Open this URL in your browser to connect Gmail.",
      authUrl,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const handleGoogleCallback = async (req, res) => {
  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.status(400).json({
        status: "error",
        message: `Google OAuth failed: ${error}`,
      });
    }

    if (!code || !state) {
      return res.status(400).json({
        status: "error",
        message: "Missing OAuth code or state.",
      });
    }

    const tokens = await exchangeCodeForTokens(code, state);

    res.json({
      status: "success",
      message:
        "Gmail connected successfully. Save the refresh_token securely for the next step.",
      tokens,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  handleGoogleCallback,
  startGoogleAuth,
};
