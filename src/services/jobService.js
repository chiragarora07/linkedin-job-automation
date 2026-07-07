const DEFAULT_KEYWORDS = ["JAVA DEVELOPER", "CONTRACT"];
const { getPermittedContactEmail } = require("../utils/emailUtils");

const getHoursAgoDate = (hours) => {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
};

const sampleJobs = [
  {
    id: 1,
    title: "Java Developer",
    company: "TechNova Solutions",
    location: "Remote",
    jobType: "Contract",
    postedAt: getHoursAgoDate(2),
    source: "sample-data",
    contactEmail: "recruiter@technova.example",
    description:
      "Looking for a Java Developer with Spring Boot experience for a contract role.",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "BrightApps",
    location: "Bengaluru",
    jobType: "Full-time",
    postedAt: getHoursAgoDate(6),
    source: "sample-data",
    contactEmail: null,
    description:
      "Frontend role for a developer skilled in JavaScript, HTML, CSS, and React.",
  },
  {
    id: 3,
    title: "Backend Java Developer",
    company: "CloudCore Systems",
    location: "Hyderabad",
    jobType: "Contract",
    postedAt: getHoursAgoDate(10),
    source: "sample-data",
    contactEmail: "hiring@cloudcore.example",
    description:
      "Contract opening for backend Java APIs using Spring Boot and PostgreSQL.",
  },
  {
    id: 4,
    title: "Java Developer",
    company: "OldStack Labs",
    location: "Pune",
    jobType: "Contract",
    postedAt: getHoursAgoDate(30),
    source: "sample-data",
    contactEmail: "jobs@oldstack.example",
    description:
      "Older Java Developer contract role. This should not appear in last 24 hour results.",
  },
];

const getSampleJobs = () => {
  return sampleJobs;
};

const getRecentFilteredJobs = (keywords = DEFAULT_KEYWORDS) => {
  const last24Hours = Date.now() - 24 * 60 * 60 * 1000;
  const normalizedKeywords = keywords.map((keyword) => keyword.toLowerCase());

  return sampleJobs.filter((job) => {
    const postedTime = new Date(job.postedAt).getTime();
    const isRecent = postedTime >= last24Hours;

    const searchableText = [
      job.title,
      job.company,
      job.location,
      job.jobType,
      job.description,
    ]
      .join(" ")
      .toLowerCase();

    const hasKeyword = normalizedKeywords.some((keyword) =>
      searchableText.includes(keyword)
    );

    return isRecent && hasKeyword;
  });
};

const getContactableRecentJobs = (keywords = DEFAULT_KEYWORDS) => {
  return getRecentFilteredJobs(keywords)
    .map((job) => {
      const permittedContactEmail = getPermittedContactEmail(job);

      return {
        ...job,
        permittedContactEmail,
        isContactable: Boolean(permittedContactEmail),
      };
    })
    .filter((job) => job.isContactable);
};

module.exports = {
  DEFAULT_KEYWORDS,
  getContactableRecentJobs,
  getSampleJobs,
  getRecentFilteredJobs,
};
