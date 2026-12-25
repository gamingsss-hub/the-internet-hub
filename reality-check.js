
/* =========================================
   VYRO — REALITY CHECK
   Daily Updates + Public Reports
   Stable Editorial Story IDs
========================================= */

const SUPABASE_URL = "https://qbwkaueqrilxezhtnddc.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ewu9qRUPRgN2evFCelDaow_SNo4G3g4";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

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

/* ---------- MOBILE NAVIGATION ---------- */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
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

const dailyDate = document.getElementById("dailyDate");

if (dailyDate) {
  dailyDate.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

/* ---------- DAILY UPDATES ---------- */

async function loadDailyContent() {
  const feed = document.getElementById("dailyFeed");
  const status = document.getElementById("dailyStatus");

  if (!feed) return;

  feed.innerHTML = `
    <article class="loading-card">
      <div class="loading-image"></div>
      <p>Loading latest discoveries...</p>
    </article>
    <article class="loading-card">
      <div class="loading-image"></div>
      <p>Gathering public information...</p>
    </article>
    <article class="loading-card">
      <div class="loading-image"></div>
      <p>Preparing VYRO updates...</p>
    </article>
  `;

  try {
    const [dailyResponse, editorialResponse] = await Promise.all([
      fetch(`daily-content.json?v=${Date.now()}`),
      fetch(`editorial-content.json?v=${Date.now()}`)
    ]);

    if (!dailyResponse.ok) {
      throw new Error("Daily content could not be loaded.");
    }

    const data = await dailyResponse.json();

    // Editorial file is optional for the RSS feed.
    let editorialArticles = [];

    if (editorialResponse.ok) {
      const editorialData = await editorialResponse.json();

      editorialArticles = Array.isArray(editorialData.articles)
        ? editorialData.articles
        : [];
    }

    const items = Array.isArray(data)
      ? data
      : Array.isArray(data.items)
        ? data.items
        : [];

    const uniqueItems = [];
    const seen = new Set();

    items.forEach(item => {
      const title = String(item.title || "").trim();
      const source = safeURL(item.source_url);

      if (!title || !source) return;

      const key = normalizeURL(source);

      if (seen.has(key)) return;

      seen.add(key);
      uniqueItems.push(item);
    });

    const stories = uniqueItems.slice(0, 9);

    if (!stories.length) {
      feed.innerHTML = `
        <p class="loading-text">
          No recent updates are available right now.
          Please check again later.
        </p>
      `;

      if (status) {
        status.textContent = "No updates available";
      }

      return;
    }

    feed.innerHTML = stories.map(item => {
      const title = escapeHTML(item.title);
      const category = escapeHTML(item.category || "Discovery");

      const summary = escapeHTML(
        item.summary || "Explore this public information update."
      );

      const date = formatDate(item.date);
      const image = safeURL(item.image_url);

      const storyId = String(item.id || "").trim();

      // Match editorial by stable ID or normalized source URL.
      const editorial = editorialArticles.find(article => {
        const sameId = storyId && article.id === storyId;

        const sameURL =
          normalizeURL(article.source_url) &&
          normalizeURL(article.source_url) ===
          normalizeURL(item.source_url);

        return sameId || sameURL;
      });

      // Use a stable ID for the story link.
      // Old records without IDs temporarily use their source URL.
      const storyLink = storyId
        ? `daily-story.html?id=${encodeURIComponent(storyId)}`
        : `daily-story.html?url=${encodeURIComponent(item.source_url)}`;

      const imageHTML = image
        ? `
          <div class="daily-card-image">
            <img
              src="${escapeHTML(image)}"
              alt=""
              loading="lazy"
              onerror="this.style.display='none';"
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
    }).join("");

    if (status) {
      status.textContent = `${stories.length} recent updates`;
    }

  } catch (error) {
    console.error("VYRO Daily Updates:", error);

    feed.innerHTML = `
      <p class="loading-text">
        Daily updates are temporarily unavailable.
        Please try again later.
      </p>
    `;

    if (status) {
      status.textContent = "Updates unavailable";
    }
  }
}

/* ---------- APPROVED PUBLIC REPORTS ---------- */

async function loadApprovedReports() {
  const container = document.getElementById("reportsList");

  if (!container) return;

  container.innerHTML = `
    <p class="loading-text">Loading approved public reports...</p>
  `;

  try {
    const { data, error } = await supabase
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

    container.innerHTML = data.map(report => `
      <article class="report-card">
        <span class="report-category">
          ${escapeHTML(report.category || "GENERAL")}
        </span>

        <h3>${escapeHTML(report.title || "Untitled report")}</h3>

        <p>
          ${escapeHTML(
            String(report.description || "").slice(0, 180)
          )}${String(report.description || "").length > 180 ? "..." : ""}
        </p>

        <p class="report-date">
          ${formatDate(report.created_at)}
        </p>

        <a href="report-details.html?id=${encodeURIComponent(report.id)}">
          VIEW REPORT →
        </a>
      </article>
    `).join("");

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

const reportForm = document.getElementById("reportForm");

if (reportForm) {
  reportForm.addEventListener("submit", async event => {
    event.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const message = document.getElementById("formMessage");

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

    if (!title || !category || !observationDate || !description) {
      message.textContent = "Please complete all required fields.";
      return;
    }

    if (sourceRaw && !safeURL(sourceRaw)) {
      message.textContent = "Please enter a valid public source URL.";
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

    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMITTING...";
    message.textContent = "";

    try {
      const { error } = await supabase
        .from("reports")
        .insert([report]);

      if (error) throw error;

      message.textContent =
        "Report submitted successfully. It will appear publicly only after moderation.";

      reportForm.reset();

    } catch (error) {
      console.error("VYRO Submission:", error);

      message.textContent =
        "Submission failed. Please check your connection and try again.";

    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "SUBMIT REPORT";
    }
  });
}

/* ---------- REALTIME REPORT REFRESH ---------- */

supabase
  .channel("vyro-approved-reports")
  .on(
    "postgres_changes",
    {
      event: "*",
      schema: "public",
      table: "reports"
    },
    () => {
      loadApprovedReports();
    }
  )
  .subscribe();

/* ---------- INITIAL LOAD ---------- */

document.addEventListener("DOMContentLoaded", () => {
  loadDailyContent();
  loadApprovedReports();
});
