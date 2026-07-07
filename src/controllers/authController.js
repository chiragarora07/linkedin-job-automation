const {
  exchangeCodeForTokens,
  generateGoogleAuthUrl,
} = require("../services/googleAuthService");

const startGoogleAuth = (req, res) => {
  try {
    const authUrl = generateGoogleAuthUrl();

    res.redirect(authUrl);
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
      return res.redirect("/?gmail=error");
    }

    if (!code || !state) {
      return res.redirect("/?gmail=error");
    }

    const tokens = await exchangeCodeForTokens(code, state);

    global.googleTokens = tokens;

    console.log("Gmail connected successfully.");

    res.redirect("/?gmail=connected");
  } catch (error) {
    console.error("Google OAuth callback error:", error);

    res.redirect("/?gmail=error");
  }
};

module.exports = {
  handleGoogleCallback,
  startGoogleAuth,
};
