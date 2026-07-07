const { chromium } = require("playwright");
const fs = require("fs");

const AUTH_FILE = "linkedin-auth.json";

const extractEmail = (text) => {
  const emailRegex =
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

  const emails = text.match(emailRegex);

  return emails ? emails[0] : null;
};

const isWithin24Hours = (text) => {
  const timeMatch = text.match(
    /(?:^|\n)(\d+)\s*(m|h|d|w)\s*(?:•|$)/i
  );

  if (!timeMatch) {
    return false;
  }

  const value = Number(timeMatch[1]);
  const unit = timeMatch[2].toLowerCase();

  if (unit === "m") {
    return true;
  }

  if (unit === "h") {
    return value <= 24;
  }

  return false;
};

const isRelevantPost = (text) => {
  const normalized = text.toLowerCase();

  return (
    normalized.includes("java developer") &&
    normalized.includes("contract") &&
    !normalized.includes("staffing agencies") &&
    !normalized.includes("staffing agency")
  );
};

const searchLinkedInPosts = async () => {
  const browser = await chromium.launch({
    headless: false,
  });

  try {
    const context = await browser.newContext(
      fs.existsSync(AUTH_FILE)
        ? { storageState: AUTH_FILE }
        : {}
    );

    const page = await context.newPage();

    await page.goto(
      "https://www.linkedin.com/search/results/content/?keywords=%22JAVA%20DEVELOPER%22%20CONTRACT",
      {
        waitUntil: "domcontentloaded",
      }
    );

    if (
  page.url().includes("/login") ||
  page.url().includes("/uas/login")
) {
  console.log("LinkedIn session expired. Login manually.");

  if (fs.existsSync(AUTH_FILE)) {
    fs.unlinkSync(AUTH_FILE);
  }

  await page.goto("https://www.linkedin.com/login");

  console.log("Complete LinkedIn login in the browser.");

  await page.waitForURL(
    (url) =>
      url.hostname.includes("linkedin.com") &&
      !url.pathname.includes("/login") &&
      !url.pathname.includes("/uas/login"),
    {
      timeout: 120000,
    }
  );

  await context.storageState({
    path: AUTH_FILE,
  });

  console.log("Fresh LinkedIn session saved.");

  await page.goto(
    "https://www.linkedin.com/search/results/content/?keywords=%22JAVA%20DEVELOPER%22%20CONTRACT",
    {
      waitUntil: "domcontentloaded",
    }
  );
}

    await page.waitForTimeout(5000);

    for (let i = 0; i < 5; i++) {
      await page.mouse.wheel(0, 1500);
      await page.waitForTimeout(1500);
    }

    const mainText = await page
      .locator("main")
      .innerText();

    const rawPosts = mainText
      .split(/(?=Feed post\n\n)/i)
      .map((text) => text.trim())
      .filter((text) =>
        text.toLowerCase().startsWith("feed post")
      );

    console.log("Raw posts detected:", rawPosts.length);

    const recentPosts = rawPosts.filter(isWithin24Hours);

    console.log(
      "Posts within 24 hours:",
      recentPosts.length
    );

    const jobs = recentPosts
      .filter(isRelevantPost)
      .map((text, index) => ({
        id: `linkedin-${index + 1}`,
        title: "Java Developer",
        company: "LinkedIn Post",
        location: "Unknown",
        jobType: "Contract",
        postedAt: "within-24-hours",
        source: "linkedin",
        contactEmail: extractEmail(text),
        description: text,
      }))
      .filter((job) => job.contactEmail);

    console.log("Contactable jobs:", jobs.length);

    return jobs;
  } finally {
    await browser.close();
  }
};

module.exports = {
  searchLinkedInPosts,
};