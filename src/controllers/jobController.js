const {
  searchLinkedInPosts,
} = require("../services/linkedinService");

const {
  DEFAULT_KEYWORDS,
  getContactableRecentJobs,
  getRecentFilteredJobs,
  getSampleJobs,
} = require("../services/jobService");

const getJobs = (req, res) => {
  const jobs = getSampleJobs();

  res.json({
    status: "success",
    count: jobs.length,
    data: jobs,
  });
};

const getRecentJobs = (req, res) => {
  const keywords = req.query.keywords
    ? req.query.keywords.split(",").map((keyword) => keyword.trim())
    : DEFAULT_KEYWORDS;

  const jobs = getRecentFilteredJobs(keywords);

  res.json({
    status: "success",
    filters: {
      postedWithinHours: 24,
      keywords,
    },
    count: jobs.length,
    data: jobs,
  });
};

const getContactableJobs = (req, res) => {
  const keywords = req.query.keywords
    ? req.query.keywords.split(",").map((keyword) => keyword.trim())
    : DEFAULT_KEYWORDS;

  const jobs = getContactableRecentJobs(keywords);

  res.json({
    status: "success",
    message:
      "Only jobs with permitted contact emails from provided job data are returned.",
    filters: {
      postedWithinHours: 24,
      keywords,
      requiresPermittedEmail: true,
    },
    count: jobs.length,
    data: jobs,
  });
};
const getLinkedInJobs = async (req, res) => {
  try {
    const jobs = await searchLinkedInPosts();

    res.json({
      status: "success",
      message: "LinkedIn post search completed",
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("LinkedIn search error:", error);

    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
module.exports = {
  getContactableJobs,
  getJobs,
  getRecentJobs,
  getLinkedInJobs,
};
