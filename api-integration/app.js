
import {
  getUser,
  getRepositories,
  analyzeRepositories,
  APIError
} from "./api.js";


/* ==========================================
   APPLICATION STATE
   ========================================== */

const state = {
  username: "",
  profile: null,
  repositories: [],
  metrics: null,
  controller: null,
  requestId: 0
};

const $ = id => document.getElementById(id);

const numberFormatter = new Intl.NumberFormat("en-US");

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});


/* ==========================================
   DOM UTILITIES
   ========================================== */

function setText(id, value) {
  $(id).textContent = value;
}

function createElement(tag, className, text) {

  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;

}

function formatNumber(value) {
  return numberFormatter.format(value || 0);
}

function formatDate(value) {

  const date = new Date(value);

  return value && !Number.isNaN(date.getTime())
    ? dateFormatter.format(date)
    : "Unavailable";

}

function safeURL(value, allowedHosts) {

  try {

    const url = new URL(value);

    if (
      url.protocol === "https:" &&
      allowedHosts.includes(url.hostname)
    ) {
      return url.href;
    }

  } catch {
    // Invalid URL.
  }

  return null;

}


/* ==========================================
   INTERFACE STATE
   ========================================== */

function setStatus(message, status = "default") {

  const element = $("request-status");

  element.textContent = message;
  element.dataset.state = status;

}

function setLoading(isLoading) {

  $("loading-state").hidden = !isLoading;
  $("cancel-button").hidden = !isLoading;
  $("fetch-button").disabled = isLoading;
  $("username").disabled = isLoading;

  $("fetch-button").textContent = isLoading
    ? "Fetching..."
    : "Fetch data";

  $("search-form").setAttribute(
    "aria-busy",
    String(isLoading)
  );

}

function showError(message) {

  $("error-state").hidden = false;
  $("results").hidden = true;

  setText("error-message", message);
  setStatus(message, "error");

}

function resetInterface() {

  $("error-state").hidden = true;
  $("results").hidden = true;

  setText("copy-status", "");

}


/* ==========================================
   INPUT VALIDATION
   ========================================== */

function validateUsername(username) {

  return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i
    .test(username);

}


/* ==========================================
   MAIN API REQUEST
   ========================================== */

async function loadDashboard(username) {

  username = username.trim();

  if (!validateUsername(username)) {

    showError(
      "Enter a valid GitHub username using letters, numbers or single hyphens."
    );

    return;

  }

  // Cancel any previous request.
  state.controller?.abort();

  const controller = new AbortController();
  const requestId = ++state.requestId;

  state.controller = controller;
  state.username = username;

  resetInterface();
  setLoading(true);

  setStatus("Connecting to the GitHub REST API...");

  setText(
    "endpoint-url",
    `https://api.github.com/users/${encodeURIComponent(username)}`
  );

  const startTime = performance.now();

  try {

    // Retrieve profile and repositories concurrently.
    const [profileResult, repositoryResult] =
      await Promise.all([
        getUser(username, controller.signal),
        getRepositories(username, controller.signal)
      ]);

    // Ignore responses from outdated requests.
    if (requestId !== state.requestId) {
      return;
    }

    const duration = Math.round(
      performance.now() - startTime
    );

    state.profile = profileResult.data;
    state.repositories = repositoryResult.data;

    state.metrics = analyzeRepositories(
      state.repositories
    );

    renderTelemetry(
      profileResult,
      repositoryResult,
      duration
    );

    renderProfile();
    renderMetrics();
    renderLanguageChart();
    populateLanguageFilter();
    renderRepositories();
    renderJSON();

    const truncated =
      repositoryResult.potentiallyTruncated;

    $("pagination-notice").hidden = !truncated;

    if (truncated) {

      setText(
        "pagination-notice",
        "Retrieval is limited to 1,000 repositories. Additional repositories may exist."
      );

    }

    $("results").hidden = false;

    setStatus(
      `Successfully retrieved ${formatNumber(
        state.repositories.length
      )} public repositories.`,
      "success"
    );

  } catch (error) {

    if (requestId !== state.requestId) {
      return;
    }

    // Stop any remaining parallel requests.
    controller.abort();

    if (error.name === "AbortError") {

      setStatus("Request cancelled.");
      return;

    }

    if (error instanceof APIError) {

      let message = error.message;

      if (error.resetTime) {

        const resetDate = new Date(
          Number(error.resetTime) * 1000
        );

        if (
          !Number.isNaN(resetDate.getTime()) &&
          resetDate.getTime() > Date.now() &&
          (error.status === 403 || error.status === 429)
        ) {

          message +=
            ` Rate-limit window resets around ${resetDate.toLocaleTimeString()}.`;

        }

      }

      showError(message);

    } else {

      showError(
        "Unable to connect to GitHub. Check your internet connection and try again."
      );

      console.error("API request failed:", error);

    }

  } finally {

    if (requestId === state.requestId) {

      setLoading(false);
      state.controller = null;

    }

  }

}


/* ==========================================
   RESPONSE TELEMETRY
   ========================================== */

function renderTelemetry(
  profileResult,
  repositoryResult,
  duration
) {

  const requests = [
    profileResult,
    ...repositoryResult.requests
  ];

  const cachedCount = requests.filter(
    request => request.cached
  ).length;

  let source = "Live API";

  if (cachedCount === requests.length) {
    source = "Cache";
  } else if (cachedCount > 0) {
    source = "Mixed";
  }

  const liveRequests = requests.filter(
    request => !request.cached
  );

  const remainingValues = liveRequests
    .map(request => request.rateLimitRemaining)
    .filter(value => value !== null && value !== undefined)
    .map(Number)
    .filter(Number.isFinite);

  const remaining = remainingValues.length
    ? Math.min(...remainingValues)
    : null;

  setText(
    "http-status",
    `${profileResult.status} OK`
  );

  setText("response-time", `${duration} ms`);

  setText(
    "rate-limit",
    remaining !== null
      ? formatNumber(remaining)
      : "Unavailable"
  );

  setText("cache-status", source);

}


/* ==========================================
   PROFILE RENDERING
   ========================================== */

function renderProfile() {

  const profile = state.profile;

  const avatarURL = safeURL(
    profile.avatar_url,
    ["avatars.githubusercontent.com", "github.com"]
  );

  const avatar = $("profile-avatar");

  avatar.hidden = !avatarURL;

  if (avatarURL) {

    avatar.src = avatarURL;
    avatar.alt = `${profile.login}'s GitHub avatar`;

  }

  setText(
    "profile-heading",
    profile.name || profile.login
  );

  setText(
    "profile-username",
    `@${profile.login}`
  );

  setText(
    "profile-bio",
    profile.bio || "No profile biography provided."
  );

  const profileLink = $("profile-link");

  const profileURL = safeURL(
    profile.html_url,
    ["github.com"]
  );

  profileLink.hidden = !profileURL;

  if (profileURL) {
    profileLink.href = profileURL;
  }

}


/* ==========================================
   AGGREGATED METRICS
   ========================================== */

function renderMetrics() {

  const metrics = state.metrics;

  setText(
    "total-repositories",
    formatNumber(metrics.totalRepositories)
  );

  setText(
    "total-languages",
    formatNumber(metrics.languageCount)
  );

  setText(
    "total-stars",
    formatNumber(metrics.totalStars)
  );

  setText(
    "total-forks",
    formatNumber(metrics.totalForks)
  );

}


/* ==========================================
   LANGUAGE VISUALIZATION
   ========================================== */

function renderLanguageChart() {

  const chart = $("language-chart");

  chart.replaceChildren();

  const languages =
    state.metrics.languageDistribution;

  if (!languages.length) {

    chart.appendChild(
      createElement(
        "p",
        "helper-text",
        "No repository language data available."
      )
    );

    return;

  }

  languages.forEach(language => {

    const row = createElement(
      "div",
      "language-row"
    );

    const label = createElement(
      "div",
      "language-label"
    );

    const name = createElement(
      "strong",
      "",
      language.name
    );

    const percentage = createElement(
      "span",
      "",
      `${language.count} repositories · ${language.percentage}%`
    );

    label.append(name, percentage);

    const track = createElement(
      "div",
      "language-track"
    );

    track.setAttribute("aria-hidden", "true");

    const bar = createElement(
      "div",
      "language-bar"
    );

    bar.style.width = `${
      language.count /
      state.repositories.length * 100
    }%`;

    track.appendChild(bar);

    row.append(label, track);

    chart.appendChild(row);

  });

}


/* ==========================================
   LANGUAGE FILTER
   ========================================== */

function populateLanguageFilter() {

  const select = $("language-filter");

  select.replaceChildren(
    new Option("All languages", "")
  );

  const languages = [
    ...new Set(
      state.repositories.map(
        repo => repo.language || "Unspecified"
      )
    )
  ].sort();

  languages.forEach(language => {

    select.add(
      new Option(language, language)
    );

  });

  $("repository-search").value = "";
  $("sort-order").value = "updated";

}


/* ==========================================
   FILTERING AND SORTING
   ========================================== */

function getFilteredRepositories() {

  const search = $("repository-search")
    .value.trim().toLowerCase();

  const language = $("language-filter").value;
  const sortOrder = $("sort-order").value;

  const filtered = state.repositories.filter(repo => {

    const searchableText = [
      repo.name,
      repo.description,
      repo.language
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      searchableText.includes(search);

    const matchesLanguage =
      !language ||
      (repo.language || "Unspecified") === language;

    return matchesSearch && matchesLanguage;

  });

  filtered.sort((a, b) => {

    switch (sortOrder) {

      case "stars":
        return b.stargazers_count -
          a.stargazers_count;

      case "forks":
        return b.forks_count -
          a.forks_count;

      case "name":
        return a.name.localeCompare(b.name);

      default:
        return new Date(b.updated_at) -
          new Date(a.updated_at);

    }

  });

  return filtered;

}


/* ==========================================
   REPOSITORY CARD COMPONENT
   ========================================== */

function createRepositoryCard(repo) {

  const card = createElement(
    "article",
    "repository-card"
  );

  const title = createElement("h3");

  const repositoryURL = safeURL(
    repo.html_url,
    ["github.com"]
  );

  if (repositoryURL) {

    const link = createElement(
      "a",
      "",
      repo.name
    );

    link.href = repositoryURL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    title.appendChild(link);

  } else {

    title.textContent = repo.name;

  }

  const description = createElement(
    "p",
    "",
    repo.description || "No description provided."
  );

  const language = createElement(
    "span",
    "repository-language",
    repo.language || "Unspecified"
  );

  const metadata = createElement(
    "div",
    "repository-meta"
  );

  const stars = createElement(
    "span",
    "",
    `★ ${formatNumber(repo.stargazers_count)} stars`
  );

  const forks = createElement(
    "span",
    "",
    `${formatNumber(repo.forks_count)} forks`
  );

  const issues = createElement(
    "span",
    "",
    `${formatNumber(repo.open_issues_count)} open issues/PRs`
  );

  metadata.append(stars, forks, issues);

  const date = createElement(
    "div",
    "repository-date",
    `Updated ${formatDate(repo.updated_at)}`
  );

  card.append(
    title,
    description,
    language,
    metadata,
    date
  );

  return card;

}


/* ==========================================
   DYNAMIC REPOSITORY RENDERING
   ========================================== */

function renderRepositories() {

  const repositories = getFilteredRepositories();

  const grid = $("repository-grid");

  const fragment = document.createDocumentFragment();

  repositories.forEach(repo => {

    fragment.appendChild(
      createRepositoryCard(repo)
    );

  });

  grid.replaceChildren(fragment);

  setText(
    "repository-count",
    `Showing ${formatNumber(repositories.length)} of ${
      formatNumber(state.repositories.length)
    } repositories`
  );

  $("empty-state").hidden =
    repositories.length > 0;

}


/* ==========================================
   RAW JSON RESPONSE VIEWER
   ========================================== */

function renderJSON() {

  const responseType = $("response-type").value;

  const data = responseType === "repositories"
    ? state.repositories
    : state.profile;

  setText(
    "json-output",
    JSON.stringify(data, null, 2)
  );

  setText("copy-status", "");

}


/* ==========================================
   CLIPBOARD INTEGRATION
   ========================================== */

async function copyJSON() {

  try {

    await navigator.clipboard.writeText(
      $("json-output").textContent
    );

    setText(
      "copy-status",
      "JSON copied to clipboard."
    );

  } catch {

    setText(
      "copy-status",
      "Unable to copy automatically. Select the JSON and copy it manually."
    );

  }

}


/* ==========================================
   EVENT LISTENERS
   ========================================== */

$("search-form").addEventListener(
  "submit",
  event => {

    event.preventDefault();

    loadDashboard(
      $("username").value
    );

  }
);

$("cancel-button").addEventListener(
  "click",
  () => {

    state.controller?.abort();

  }
);

$("retry-button").addEventListener(
  "click",
  () => {

    loadDashboard(
      $("username").value
    );

  }
);

$("repository-search").addEventListener(
  "input",
  renderRepositories
);

$("language-filter").addEventListener(
  "change",
  renderRepositories
);

$("sort-order").addEventListener(
  "change",
  renderRepositories
);

$("response-type").addEventListener(
  "change",
  renderJSON
);

$("copy-json").addEventListener(
  "click",
  copyJSON
);


/* ==========================================
   APPLICATION INITIALIZATION
   ========================================== */

loadDashboard(
  $("username").value
);
