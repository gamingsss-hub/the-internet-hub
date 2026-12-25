
/* =========================================
   VYRO — REALITY CHECK
   Daily Updates + Public Reports
   Independent Daily Feed + Safe Supabase
========================================= */

const SUPABASE_URL = "https://qbwkaueqrilxezhtnddc.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ewu9qRUPRgN2evFCelDaow_SNo4G3g4";

// Supabase is optional for Daily Updates.
let supabaseClient = null;

if (window.supabase && typeof window.supabase.createClient === "function") {
  try {
    supabaseClient = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_KEY
    );
  } catch (error) {
    console.error("VYRO Supabase initialization:", error);
  }
}

/* ---------- HELPERS ---------- */

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function safeURL(value) {
  try {
    const url = new URL(value);

    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : "";
  } catch {
    return "";
  }
}

function normalizeURL(value) {
  const safe = safeURL(value);
  if (!safe) return "";

  try {
    const url = new URL(safe);
    url.hash = "";

    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "fbclid",
      "gclid"
    ].forEach(parameter => {
      url.searchParams.delete(parameter);
    });

    return url.href.replace(/\/$/, "");
  } catch {
    return safe;
  }
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* ---------- MOBILE NAVIGATION ---------- */

function initializeNavigation() {
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.setAttribute(
      "aria-expanded",
      String(navLinks.classList.contains("active"))
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- DAILY DATE ---------- */

function initializeDailyDate() {
  const dailyDate = document.getElementById("dailyDate");
  if (!dailyDate) return;

  dailyDate.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

/* ---------- EDITORIAL MATCHING ---------- */

async function loadEditorialArticles() {
  try {
    const response = await fetch(
      `editorial-content.json?v=${Date.now()}`,
      { cache: "no-store" }
    );

    if (!response.ok) return [];

    const data = await response.json();

    return Array.isArray(data.articles)
      ? data.articles
      : [];

  } catch (error) {
    console.warn("VYRO editorial file unavailable:", error);
    return [];
  }
}

/* ---------- DAILY CARD ---------- */

function createDailyCard(item, editorialArticles) {
  const title = escapeHTML(item.title || "Untitled discovery");
  const category = escapeHTML(item.category || "DISCOVERY");
  const summary = escapeHTML(
    item.summary || "Explore this public information update."
  );

  const date = formatDate(item.date);
  const image = safeURL(item.image_url);
  const source = safeURL(item.source_url);

  if (!source) return "";

  const storyId = String(item.id || "").trim();

  const editorial = editorialArticles.find(article => {
    const sameId = storyId && article.id === storyId;

    const sameURL =
      normalizeURL(article.source_url) === normalizeURL(source);

    return sameId || sameURL;
  });

  const storyLink = storyId
    ? `daily-story.html?id=${encodeURIComponent(storyId)}`
    : `daily-story.html?url=${encodeURIComponent(source)}`;

  const imageHTML = image
    ? `
      <div class="daily-card-image">
        <img
          src="${escapeHTML(image)}"
          alt=""
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <div class="daily-image-fallback">
          <span>VYRO</span>
          <small>DAILY DISCOVERY</small>
        </div>
      </div>
    `
    : `
      <div class="daily-card-image">
        <div class="daily-image-fallback">
          <span>VYRO</span>
          <small>DAILY DISCOVERY</small>
        </div>
      </div>
    `;

  return `
    <article class="daily-card">
      <a
        class="daily-card-main"
        href="${escapeHTML(storyLink)}"
        aria-label="Explore ${title}"
      >
        ${imageHTML}

        <div class="daily-card-body">
          <div class="meta">
            ${category} · ${date}
          </div>

          <h3>${title}</h3>

          <p>${summary}</p>

          <span class="daily-open-link">
            ${editorial ? "READ VYRO INVESTIGATION →" : "EXPLORE STORY →"}
          </span>
        </div>
      </a>
    </article>
  `;
}

/* ---------- DAILY UPDATES ---------- */

async function loadDailyContent() {
  const feed = document.getElementById("dailyFeed");
  const status = document.getElementById("dailyStatus");

  if (!feed) {
    console.error("VYRO: dailyFeed element not found.");
    return;
  }

  feed.innerHTML = `
    <article class="loading-card">
      <div class="loading-image"></div>
      <p>Loading latest discoveries...</p>
    </article>
  `;

  if (status) {
    status.textContent = "Connecting to public information sources...";
  }

  try {
    // Load daily JSON independently of Supabase.
    const response = await fetch(
      `daily-content.json?v=${Date.now()}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(`Daily JSON returned HTTP ${response.status}`);
    }

    const data = await response.json();

    const items = Array.isArray(data)
      ? data
      : Array.isArray(data.items)
        ? data.items
        : [];

    const uniqueItems = [];
    const seen = new Set();

    items.forEach(item => {
      if (!item || typeof item !== "object") return;

      const title = String(item.title || "").trim();
      const source = safeURL(item.source_url);

      if (!title || !source) return;

      const key = normalizeURL(source);

      if (!key || seen.has(key)) return;

      seen.add(key);
      uniqueItems.push(item);
    });

    if (!uniqueItems.length) {
      feed.innerHTML = `
        <p class="loading-text">
          No valid daily discoveries are available right now.
        </p>
      `;

      if (status) {
        status.textContent = "No updates available";
      }

      return;
    }

    // Editorial content is optional.
    const editorialArticles = await loadEditorialArticles();

    const stories = uniqueItems.slice(0, 12);

    const cards = stories
      .map(item => createDailyCard(item, editorialArticles))
      .filter(Boolean);

    if (!cards.length) {
      throw new Error("No valid story cards could be created.");
    }

    feed.innerHTML = cards.join("");

    if (status) {
      status.textContent =
        `${cards.length} recent updates · Public information sources`;
    }

    console.log("VYRO Daily Updates loaded:", cards.length);

  } catch (error) {
    console.error("VYRO Daily Updates:", error);

    feed.innerHTML = `
      <p class="loading-text">
        Daily updates are temporarily unavailable.
        Please refresh the page or try again later.
      </p>
    `;

    if (status) {
      status.textContent = "Unable to load daily updates";
    }
  }
}

/* ---------- APPROVED PUBLIC REPORTS ---------- */

async function loadApprovedReports() {
  const container = document.getElementById("reportsList");

  if (!container) return;

  if (!supabaseClient) {
    container.innerHTML = `
      <p class="loading-text">
        Public reports are temporarily unavailable.
      </p>
    `;
    return;
  }

  container.innerHTML = `
    <p class="loading-text">Loading approved public reports...</p>
  `;

  try {
    const { data, error } = await supabaseClient
      .from("reports")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(9);

    if (error) throw error;

    if (!data || data.length === 0) {
      container.innerHTML = `
        <p class="loading-text">
          No approved public reports are available yet.
        </p>
      `;
      return;
    }

    container.innerHTML = data.map(report => {
      const description = String(report.description || "");
      const shortDescription = description.slice(0, 180);

      return `
        <article class="report-card">
          <span class="report-category">
            ${escapeHTML(report.category || "GENERAL")}
          </span>

          <h3>${escapeHTML(report.title || "Untitled report")}</h3>

          <p>
            ${escapeHTML(shortDescription)}
            ${description.length > 180 ? "..." : ""}
          </p>

          <p class="report-date">
            ${formatDate(report.created_at)}
          </p>

          <a href="report-details.html?id=${encodeURIComponent(report.id)}">
            VIEW REPORT →
          </a>
        </article>
      `;
    }).join("");

  } catch (error) {
    console.error("VYRO Reports:", error);

    container.innerHTML = `
      <p class="loading-text">
        Public reports could not be loaded right now.
      </p>
    `;
  }
}

/* ---------- REPORT SUBMISSION ---------- */

function initializeReportForm() {
  const reportForm = document.getElementById("reportForm");

  if (!reportForm) return;

  reportForm.addEventListener("submit", async event => {
    event.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const message = document.getElementById("formMessage");

    if (!supabaseClient) {
      if (message) {
        message.textContent =
          "Report submission is temporarily unavailable. Please try again later.";
      }
      return;
    }

    const formData = new FormData(reportForm);

    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const location = String(formData.get("location") || "").trim();

    const observationDate = String(
      formData.get("observation_date") || ""
    ).trim();

    const description = String(
      formData.get("description") || ""
    ).trim();

    const sourceRaw = String(
      formData.get("source_url") || ""
    ).trim();

    if (!title || !category || !location || !observationDate || !description) {
      if (message) {
        message.textContent = "Please complete all required fields.";
      }
      return;
    }

    if (sourceRaw && !safeURL(sourceRaw)) {
      if (message) {
        message.textContent = "Please enter a valid public source URL.";
      }
      return;
    }

    const report = {
      title,
      category,
      location,
      observation_date: observationDate,
      description,
      source_url: sourceRaw ? safeURL(sourceRaw) : null
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "SUBMITTING...";
    }

    if (message) message.textContent = "";

    try {
      const { error } = await supabaseClient
        .from("reports")
        .insert([report]);

      if (error) throw error;

      if (message) {
        message.textContent =
          "Report submitted successfully. It will appear publicly only after moderation.";
      }

      reportForm.reset();

    } catch (error) {
      console.error("VYRO Submission:", error);

      if (message) {
        message.textContent =
          "Submission failed. Please check your connection and try again.";
      }

    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "SUBMIT FOR REVIEW ↗";
      }
    }
  });
}

/* ---------- REALTIME REPORT REFRESH ---------- */

function initializeRealtimeReports() {
  if (!supabaseClient) return;

  supabaseClient
    .channel("vyro-approved-reports")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "reports"
      },
      () => loadApprovedReports()
    )
    .subscribe();
}

/* ---------- INITIAL LOAD ---------- */

function initializeVYRO() {
  initializeNavigation();
  initializeDailyDate();

  // Daily feed does not depend on Supabase.
  loadDailyContent();

  // These features use Supabase independently.
  loadApprovedReports();
  initializeReportForm();
  initializeRealtimeReports();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeVYRO);
} else {
  initializeVYRO();
}
