
/* ==========================================
   GITHUB API SERVICE
   ========================================== */

const API_BASE = "https://api.github.com";

const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000;


/* ==========================================
   CUSTOM ERROR HANDLING
   ========================================== */

export class APIError extends Error {

  constructor(message, status, resetTime = null) {
    super(message);

    this.name = "APIError";
    this.status = status;
    this.resetTime = resetTime;
  }

}


/* ==========================================
   REUSABLE REQUEST HANDLER
   ========================================== */

async function request(endpoint, signal) {

  const cached = cache.get(endpoint);

  if (
    cached &&
    Date.now() - cached.timestamp < CACHE_DURATION
  ) {
    return {
      ...cached.result,
      cached: true
    };
  }

  const startTime = performance.now();

  const response = await fetch(
    `${API_BASE}${endpoint}`,
    {
      method: "GET",
      headers: {
        Accept: "application/vnd.github+json"
      },
      signal
    }
  );

  const remaining = response.headers.get(
    "x-ratelimit-remaining"
  );

  const resetTime = response.headers.get(
    "x-ratelimit-reset"
  );

  if (!response.ok) {

    let message = "Unable to retrieve GitHub data.";

    if (response.status === 404) {
      message = "GitHub user or resource not found.";
    }

    if (
      response.status === 429 ||
      (response.status === 403 && remaining === "0")
    ) {
      message = "API rate limit reached. Please try again later.";
    }

    throw new APIError(
      message,
      response.status,
      resetTime
    );

  }

  const data = await response.json();

  const result = {
    data,
    status: response.status,
    duration: Math.round(performance.now() - startTime),
    rateLimitRemaining: remaining,
    rateLimitReset: resetTime,
    cached: false
  };

  cache.set(endpoint, {
    timestamp: Date.now(),
    result
  });

  return result;

}


/* ==========================================
   USER PROFILE
   ========================================== */

export async function getUser(username, signal) {

  return request(
    `/users/${encodeURIComponent(username)}`,
    signal
  );

}


/* ==========================================
   PUBLIC REPOSITORIES
   ========================================== */

export async function getRepositories(username, signal) {

  const repositories = [];
  const requests = [];

  let page = 1;
  const pageSize = 100;
  const maxPages = 10;

  while (page <= maxPages) {

    const result = await request(
      `/users/${encodeURIComponent(username)}/repos` +
      `?per_page=${pageSize}&page=${page}&sort=updated`,
      signal
    );

    repositories.push(...result.data);
    requests.push(result);

    if (result.data.length < pageSize) {
      break;
    }

    page++;

  }

  return {
    data: repositories,
    requests,
    potentiallyTruncated: page > maxPages
  };

}


/* ==========================================
   DATA TRANSFORMATION
   ========================================== */

export function analyzeRepositories(repositories) {

  const languages = {};

  let stars = 0;
  let forks = 0;
  let openIssues = 0;

  repositories.forEach(repo => {

    stars += repo.stargazers_count || 0;
    forks += repo.forks_count || 0;
    openIssues += repo.open_issues_count || 0;

    const language = repo.language || "Unspecified";

    languages[language] =
      (languages[language] || 0) + 1;

  });

  const languageDistribution = Object.entries(languages)
    .map(([name, count]) => ({
      name,
      count,
      percentage: repositories.length
        ? Math.round(
            count / repositories.length * 100
          )
        : 0
    }))
    .sort((a, b) => b.count - a.count);

  return {
    totalRepositories: repositories.length,
    totalStars: stars,
    totalForks: forks,
    totalOpenIssues: openIssues,
    languageCount: Object.keys(languages)
      .filter(name => name !== "Unspecified").length,
    languageDistribution
  };

}


/* ==========================================
   CACHE MANAGEMENT
   ========================================== */

export function clearCache() {
  cache.clear();
}
