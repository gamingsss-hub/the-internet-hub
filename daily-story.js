
/* =====================================
   VYRO — DAILY STORY ENGINE
===================================== */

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

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return "";
    }

    return url.href;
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
    month: "long",
    year: "numeric"
  });
}

/* ---------- MOBILE NAVIGATION ---------- */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.setAttribute(
      "aria-expanded",
      navLinks.classList.contains("active")
    );
  });
}

/* ---------- STORY ERROR ---------- */

function showStoryError() {
  const page = document.querySelector(".story-page");

  if (!page) return;

  page.innerHTML = `
    <section class="story-error">
      <div class="story-label">
        VYRO / DAILY INTELLIGENCE
      </div>

      <h1>Story Not Found<span style="color:#e50914">.</span></h1>

      <p>
        This story may have expired or the link may be invalid.
        Return to Reality Check to explore available updates.
      </p>

      <a href="reality-check.html#daily" class="btn-primary">
        BACK TO DAILY UPDATES
      </a>
    </section>
  `;
}

/* ---------- STORY IMAGE ---------- */

function showStoryImage(imageURL) {
  const container = document.getElementById("storyImageContainer");

  if (!container) return;

  const image = safeURL(imageURL);

  if (!image) return;

  const img = document.createElement("img");

  img.src = image;
  img.alt = "Story image";
  img.loading = "eager";
  img.referrerPolicy = "no-referrer";

  img.addEventListener("error", () => {
    img.remove();
  });

  container.appendChild(img);
}

/* ---------- STORY CONTENT ---------- */

async function loadStory() {
  const params = new URLSearchParams(window.location.search);
  const storyIndex = params.get("story");

  const index = Number(storyIndex);

  if (
    storyIndex === null ||
    !Number.isInteger(index) ||
    index < 0
  ) {
    showStoryError();
    return;
  }

  try {
    const response = await fetch(
      `daily-content.json?v=${Date.now()}`
    );

    if (!response.ok) {
      throw new Error("Could not load stories.");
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
      const title = String(item.title || "").trim();
      const source = safeURL(item.source_url);

      if (!title || !source) return;

      const key = title.toLowerCase();

      if (seen.has(key)) return;

      seen.add(key);
      uniqueItems.push(item);
    });

    const story = uniqueItems[index];

    if (!story) {
      showStoryError();
      return;
    }

    const title = String(story.title || "").trim();
    const summary = String(story.summary || "").trim();
    const category = String(story.category || "Discovery");
    const sourceURL = safeURL(story.source_url);

    if (!title || !sourceURL) {
      showStoryError();
      return;
    }

    document.title = `${title} | VYRO`;

    document.getElementById("storyTitle").textContent = title;

    document.getElementById("storyCategory").textContent =
      category.toUpperCase();

    document.getElementById("storyDate").textContent =
      formatDate(story.date);

    document.getElementById("storySource").textContent =
      story.source || "Public information";

    document.getElementById("storySummary").textContent =
      summary || "No additional summary is available for this update.";

    const originalSource = document.getElementById("originalSource");

    originalSource.href = sourceURL;

    showStoryImage(story.image_url);

  } catch (error) {
    console.error("VYRO Story:", error);
    showStoryError();
  }
}

/* ---------- INITIALIZE ---------- */

document.addEventListener("DOMContentLoaded", loadStory);
