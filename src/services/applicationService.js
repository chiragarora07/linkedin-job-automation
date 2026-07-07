const { sendEmail } = require("./gmailService");
const { searchLinkedInPosts } = require("./linkedinService");

const prepareJobApplications = async () => {
  const jobs = await searchLinkedInPosts();

  return jobs.map((job) => {
    const subject = `Application for ${job.title} Contract Role`;

    const body = `Hello Hiring Team,

I came across your LinkedIn post regarding the ${job.title} contract opportunity.

I am interested in the position and would like to apply. Please find my resume attached for your consideration.

I am a Computer Science student with experience in web development, backend development, Node.js, Express, PostgreSQL, and building full-stack applications.

I would be happy to discuss the opportunity further.

Best regards,
Chirag Arora`;

    return {
      jobId: job.id,
      title: job.title,
      email: job.contactEmail,
      subject,
      body,
      status: "ready-to-send",
    };
  });
};

const sendJobApplication = async ({
  to,
  subject,
  body,
}) => {
  if (!to || !subject || !body) {
    throw new Error(
      "to, subject and body are required"
    );
  }

  const result = await sendEmail({
    to,
    subject,
    body,
    attachmentPath: "resume/Chirag_Arora_Resume.pdf",
  });

  return {
    email: to,
    status: "sent",
    result,
  };
};

module.exports = {
  prepareJobApplications,
  sendJobApplication,
};