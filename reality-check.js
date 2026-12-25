
/* ==========================================
   VYRO REALITY CHECK
   Main JavaScript
========================================== */

/* SUPABASE CONFIGURATION */
const SUPABASE_URL = "https://qbwkaueqrilxezhtnddc.supabase.co";

const SUPABASE_KEY = "sb_publishable_Ewu9qRUPRgN2evFCelDaow_sNo4G3g4";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

/* HELPERS */
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function safeURL(value, allowRelative = false) {
  try {
    const url = new URL(value, window.location.origin);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      if (
        allowRelative ||
        url.origin !== window.location.origin
      ) {
        return url.href;
      }
    }
  } catch (error) {}

  return "";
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

/* MOBILE NAVIGATION */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

/* DAILY DATE */
const dailyDate = document.getElementById("dailyDate");

if (dailyDate) {
  dailyDate.textContent =
    "DAILY EDITION · " +
    new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).toUpperCase();
}

/* ==========================================
   DAILY CONTENT FEED
========================================== */

async function loadDailyContent() {
  const container = document.getElementById("dailyFeed");
  const status = document.getElementById("dailyStatus");

  if (!container) return;

  try {
    const response = await fetch(
      "daily-content.json?v=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Daily content is not available yet.");
    }

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];

    if (!items.length) {
      throw new Error("No daily discoveries are available yet.");
    }

    container.innerHTML = items.slice(0, 9).map(item => {
      const title = escapeHTML(item.title || "Untitled discovery");
      const category = escapeHTML(item.category || "DISCOVERY");
      const summary = escapeHTML(item.summary || "Explore this public information source.");
      const date = escapeHTML(formatDate(item.date));
      const image = safeURL(item.image_url);
      const source = safeURL(item.source_url);

      return `
        <article class="daily-card">
          ${
            image
              ? `<img src="${escapeHTML(image)}" alt="${title}" loading="lazy">`
              : `<div class="loading-image" role="img" aria-label="Image unavailable"></div>`
          }

          <div class="daily-card-body">
            <span class="meta">${category} · ${date}</span>
            <h3>${title}</h3>
            <p>${summary}</p>

            ${
              source
                ? `<a href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">READ ORIGINAL SOURCE ↗</a>`
                : `<span class="source-note">Source link unavailable</span>`
            }
          </div>
        </article>
      `;
async function loadDailyContent() {
  const container = document.getElementById("dailyFeed");
  const status = document.getElementById("dailyStatus");

  if (!container) return;

  try {
    const response = await fetch(
      "daily-content.json?v=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) throw new Error("Daily content unavailable.");

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];

    if (!items.length) throw new Error("No discoveries available.");

    container.innerHTML = items.slice(0, 9).map((item, index) => {
      const title = escapeHTML(item.title || "Untitled discovery");
      const category = escapeHTML(item.category || "DISCOVERY");
      const summary = escapeHTML(item.summary || "Explore this discovery.");
      const date = escapeHTML(formatDate(item.date));
      const image = safeURL(item.image_url);

      return `
        <article class="daily-card">
          <a class="daily-card-main"
             href="daily-story.html?story=${index}"
             aria-label="Read ${title} on VYRO">

            <div class="daily-card-image">
              <div class="daily-image-fallback">
                <span>VYRO</span>
                <small>${category}</small>
              </div>

              ${
                image
                  ? `<img src="${escapeHTML(image)}"
                          alt="${title}"
                          loading="lazy"
                          onerror="this.style.display='none'">`
                  : ""
              }
            </div>

            <div class="daily-card-body">
              <span class="meta">${category} · ${date}</span>
              <h3>${title}</h3>
              <p>${summary}</p>
              <span class="daily-open-link">EXPLORE STORY →</span>
            </div>
          </a>
        </article>
      `;
    }).join("");

    if (status) {
      status.textContent =
        "Latest feed update: " +
        (data.updated_at ? formatDate(data.updated_at) : "Date unavailable");
    }

  } catch (error) {
    container.innerHTML = `
      <article class="report-card">
        <span class="report-category">DAILY DISCOVERIES</span>
        <h3>Daily feed is being connected.</h3>
        <p>New discoveries will appear here soon.</p>
      </article>
    `;

    if (status) status.textContent = error.message;
    console.warn("VYRO daily feed:", error);
  }
}
/* ==========================================
   APPROVED PUBLIC REPORTS
========================================== */

async function loadApprovedReports() {
  const container = document.getElementById("reportsList");

  if (!container) return;

  container.innerHTML =
    '<p class="loading-text">Loading approved reports...</p>';

  try {
    const { data, error } = await db
      .from("reports")
      .select("id,title,category,location,observation_date,description,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(12);

    if (error) throw error;

    if (!data || data.length === 0) {
      container.innerHTML = `
        <article class="report-card">
          <span class="report-category">COMMUNITY</span>
          <h3>No public reports yet</h3>
          <p>Approved community reports will appear here.</p>
        </article>
      `;
      return;
    }

    container.innerHTML = data.map(report => {
      const id = encodeURIComponent(report.id);
      const title = escapeHTML(report.title);
      const category = escapeHTML(report.category);
      const location = escapeHTML(report.location || "Not specified");
      const description = escapeHTML(
        (report.description || "").slice(0, 180)
      );

      return `
        <article class="report-card">
          <span class="report-category">${category}</span>
          <h3>${title}</h3>
          <p>${description}${report.description?.length > 180 ? "..." : ""}</p>
          <p>Location: ${location}</p>
          <p>Submitted: ${escapeHTML(formatDate(report.created_at))}</p>
          <a href="report-details.html?id=${id}">VIEW FULL REPORT ↗</a>
        </article>
      `;
    }).join("");

  } catch (error) {
    console.error("VYRO reports:", error);

    container.innerHTML = `
      <article class="report-card">
        <h3>Reports temporarily unavailable</h3>
        <p>Please try again later.</p>
      </article>
    `;
  }
}

/* ==========================================
   REPORT SUBMISSION
========================================== */

const reportForm = document.getElementById("reportForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

const dateInput = reportForm?.querySelector(
  '[name="observation_date"]'
);

if (dateInput) {
  dateInput.max = new Date().toISOString().split("T")[0];
}

if (reportForm) {
  reportForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!reportForm.reportValidity()) return;

    const formData = new FormData(reportForm);

    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const observationDate = String(
      formData.get("observation_date") || ""
    );
    const description = String(
      formData.get("description") || ""
    ).trim();

    const sourceInput = String(
      formData.get("source_url") || ""
    ).trim();

    if (new Date(observationDate) > new Date()) {
      formMessage.textContent =
        "Observation date cannot be in the future.";
      return;
    }

    let sourceURL = null;

    if (sourceInput) {
      sourceURL = safeURL(sourceInput);

      if (!sourceURL) {
        formMessage.textContent =
          "Please enter a valid public HTTP or HTTPS source URL.";
        return;
      }
    }

    const payload = {
      title,
      category,
      location,
      observation_date: observationDate,
      description,
      source_url: sourceURL
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMITTING...";

    formMessage.textContent = "Sending report for review...";

    try {
      const { error } = await db
        .from("reports")
        .insert([payload]);

      if (error) throw error;

      formMessage.textContent =
        "Success! Your report has been submitted for moderator review.";

      reportForm.reset();

      if (dateInput) {
        dateInput.max = new Date().toISOString().split("T")[0];
      }

    } catch (error) {
      console.error("VYRO submission:", error);

      formMessage.textContent =
        "Submission failed. Please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "SUBMIT FOR REVIEW ↗";
    }
  });
}

/* ==========================================
   REALTIME REPORT REFRESH
========================================== */

db.channel("vyro-public-reports")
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

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadDailyContent();
  loadApprovedReports();
});

