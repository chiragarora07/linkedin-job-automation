const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");

const createOAuthClient = () => {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  if (!global.googleTokens) {
  throw new Error(
    "Gmail is not connected. Please connect your Google account first."
  );
}

oauth2Client.setCredentials(global.googleTokens);
  return oauth2Client;
};

const sendEmail = async ({
  to,
  subject,
  body,
  attachmentPath = null,
}) => {
  const oauth2Client = createOAuthClient();

  const gmail = google.gmail({
    version: "v1",
    auth: oauth2Client,
  });

  const boundary = `boundary_${Date.now()}`;

  const messageParts = [
    `To: ${to}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 7bit",
    "",
    body,
  ];

  if (attachmentPath) {
    const absolutePath = path.resolve(attachmentPath);

    if (!fs.existsSync(absolutePath)) {
      throw new Error(
        `Resume file not found: ${absolutePath}`
      );
    }

    const fileBuffer = fs.readFileSync(absolutePath);
    const fileName = path.basename(absolutePath);
    const encodedFile = fileBuffer.toString("base64");

    messageParts.push(
      `--${boundary}`,
      `Content-Type: application/pdf; name="${fileName}"`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename="${fileName}"`,
      "",
      encodedFile
    );
  }

  messageParts.push(`--${boundary}--`);

  const email = messageParts.join("\r\n");

  const encodedEmail = Buffer.from(email)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedEmail,
    },
  });

  return response.data;
};

module.exports = {
  sendEmail,
};