const crypto = require("crypto");
const { google } = require("googleapis");

const GMAIL_SCOPES = ["https://www.googleapis.com/auth/gmail.send"];
const pendingStates = new Set();

const hasGoogleCredentials = () => {
  return (
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_REDIRECT_URI &&
    !process.env.GOOGLE_CLIENT_ID.includes("your_") &&
    !process.env.GOOGLE_CLIENT_SECRET.includes("your_")
  );
};

const createOAuthClient = () => {
  if (!hasGoogleCredentials()) {
    throw new Error("Google OAuth credentials are missing in .env");
  }

  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
};

const generateGoogleAuthUrl = () => {
  const oauth2Client = createOAuthClient();
  const state = crypto.randomBytes(32).toString("hex");

  pendingStates.add(state);

  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    include_granted_scopes: true,
    prompt: "consent",
    scope: GMAIL_SCOPES,
    state,
  });
};

const exchangeCodeForTokens = async (code, state) => {
  if (!pendingStates.has(state)) {
    throw new Error("Invalid OAuth state. Please start the Google auth flow again.");
  }

  pendingStates.delete(state);

  const oauth2Client = createOAuthClient();
  const { tokens } = await oauth2Client.getToken(code);

  return tokens;
};

module.exports = {
  exchangeCodeForTokens,
  generateGoogleAuthUrl,
  GMAIL_SCOPES,
};
