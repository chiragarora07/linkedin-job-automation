const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (email) => {
  return typeof email === "string" && EMAIL_REGEX.test(email.trim());
};

const getPermittedContactEmail = (job) => {
  if (!job || !isValidEmail(job.contactEmail)) {
    return null;
  }

  return job.contactEmail.trim().toLowerCase();
};

module.exports = {
  getPermittedContactEmail,
  isValidEmail,
};
