
const DATA_URL = "daily-content.json";
const EDITORIAL_URL = "editorial-content.json";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeURL(value = "") {
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value || "";
}

function setHTML(id, value) {
  const element = document.getElementById(id);
  if (element) element.innerHTML = value || "";
}

function cleanText(value) {
  if (Array.isArray(value)) {
    return value.map(item => {
      if (typeof item === "string") return item;
      return item?.text || item?.description || "";
    }).filter(Boolean).join(" ");
  }

  if (typeof value === "object" && value !== null) {
    return value.text || value.description || "";
  }

  return typeof value === "string" ? value : "";
}

function renderParagraphs(id, value, fallback = "") {
  const element = document.getElementById(id);
  if (!element) return;

  const paragraphs = Array.isArray(value)
    ? value.map(cleanText).filter(Boolean)
    : [cleanText(value || fallback)].filter(Boolean);

  element.innerHTML = paragraphs.length
    ? paragraphs.map(text => `<p>${escapeHTML(text)}</p>`).join("")
    : "<p>Additional editorial information is not available yet.</p>";
}

function renderTimeline(value) {
  const element = document.getElementById("storyTimeline");
  if (!element) return;

  if (!Array.isArray(value) || !value.length) {
    element.innerHTML = "<p>No verified timeline is available yet.</p>";
    return;
  }

  element.innerHTML = value.map(item => `
    <article class="timeline-item">
      <span>${escapeHTML(item.date || "Date unavailable")}</span>
      <h3>${escapeHTML(item.title || "Development")}</h3>
      <p>${escapeHTML(item.description || "")}</p>
    </article>
  `).join("");
}

function renderFactList(id, value) {
  const element = document.getElementById(id);
  if (!element) return;

  if (!Array.isArray(value) || !value.length) {
    element.innerHTML = "<li>No additional information available.</li>";
    return;
  }

  element.innerHTML = value.map(item => {
    const text = cleanText(item);
    return text ? `<li>${escapeHTML(text)}</li>` : "";
  }).join("");
}

function renderReferences(references, originalURL) {
  const element = document.getElementById("storyReferences");
  if (!element) return;

  const list = Array.isArray(references) ? [...references] : [];

  if (originalURL && !list.some(item => safeURL(item.url) === safeURL(originalURL))) {
    list.push({
      title: "Original publisher source",
      url: originalURL,
      description: "Original publication and source attribution."
    });
  }

  element.innerHTML = list.map(item => {
    const url = safeURL(item.url);
    if (!url) return "";

    return `
      <article class="reference-item">
        <h3>${escapeHTML(item.title || "Reference")}</h3>
        <p>${escapeHTML(item.description || "")}</p>
        <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">
          Visit source ↗
        </a>
      </article>
    `;
  }).join("") || "<p>No references available.</p>";
}

function renderImage(story) {
  const container = document.getElementById("storyImageContainer");
  if (!container) return;

  const imageURL = safeURL(story.image_url);

  if (!imageURL) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <img src="${escapeHTML(imageURL)}"
         alt="${escapeHTML(story.title || "Editorial image")}"
         loading="lazy">
  `;

  setText("storyImageCaption", "Image supplied by the original publisher, where available.");
}

function calculateReadingTime(story) {
  const fields = [
    story.introduction,
    story.developments,
    story.background,
    story.analysis,
    story.confirmed,
    story.unknown
  ];

  const words = fields.map(cleanText).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function showError(message) {
  const page = document.querySelector(".editorial-page, .story-page");
  if (page) {
    page.innerHTML = `<div class="story-error"><h2>Story unavailable</h2><p>${escapeHTML(message)}</p><a href="reality-check.html#daily">Back to Daily Updates</a></div>`;
  }
}

function initializeNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (!menuButton || !nav) return;

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("active");
  });
}

function initializeShare(story) {
  const button = document.getElementById("shareStory");
  if (!button) return;

  button.addEventListener("click", async () => {
    const shareData = {
      title: story.title,
      text: "Read this VYRO editorial story.",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        button.textContent = "LINK COPIED";
      }
    } catch (error) {
      console.log("Share cancelled or unavailable.");
    }
  });
}

function initializeProgress() {
  const bar = document.querySelector(".reading-progress");
  if (!bar) return;

  function update() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function renderRelatedStories(items, currentId) {
  const container = document.getElementById("relatedStories");
  if (!container) return;

  const related = items.filter(item => item.id !== currentId).slice(0, 3);

  container.innerHTML = related.map(item => `
    <a class="related-story-card"
       href="daily-story.html?id=${encodeURIComponent(item.id)}">
      <span>${escapeHTML(item.category || "Editorial")}</span>
      <h3>${escapeHTML(item.title || "Read story")}</h3>
      <p>${escapeHTML(item.summary || "")}</p>
    </a>
  `).join("");
}

async function loadStory() {
  try {
    const [dailyResponse, editorialResponse] = await Promise.all([
      fetch(DATA_URL),
      fetch(EDITORIAL_URL)
    ]);

    if (!dailyResponse.ok || !editorialResponse.ok) {
      throw new Error("Could not load the story databases.");
    }

    const dailyData = await dailyResponse.json();
    const editorialData = await editorialResponse.json();

    const dailyItems = Array.isArray(dailyData.items) ? dailyData.items : [];
    const editorialItems = Array.isArray(editorialData.articles)
      ? editorialData.articles
      : [];

    const requestedId = getParam("id");
    const requestedIndex = Number(getParam("story"));

    let dailyStory = requestedId
      ? dailyItems.find(item => item.id === requestedId)
      : dailyItems[requestedIndex];

    if (!dailyStory) {
      throw new Error("This story could not be found.");
    }

    const editorial = editorialItems.find(item =>
      item.id === dailyStory.id ||
      item.source_url === dailyStory.source_url
    );

    const story = editorial
      ? { ...dailyStory, ...editorial }
      : dailyStory;

    document.title = `${story.title || "Daily Story"} | VYRO`;

    setText("storyCategory", story.category || "VYRO EDITORIAL");
    setText("storyTitle", story.title);
    setText("storyDate", story.date || "Date unavailable");
    setText("storySource", story.source || "VYRO Editorial");
    setText("storyReadingTime", `${calculateReadingTime(story)} MIN READ`);

    renderParagraphs("storyIntroduction", story.introduction, story.summary);
    renderParagraphs("storySummary", story.summary);
    renderParagraphs("storyDevelopments", story.developments);
    renderParagraphs("storyBackground", story.background);
    renderParagraphs("storyAnalysis", story.analysis);
    renderParagraphs("storyUpdates", story.updates);
    renderParagraphs("storyEvidence", story.evidence);

    renderFactList("storyConfirmed", story.confirmed);
    renderFactList("storyUnknown", story.unknown);
    renderTimeline(story.timeline);
    renderReferences(story.references, dailyStory.source_url);
    renderImage(dailyStory);
    renderRelatedStories(editorialItems, story.id);

    setText("storyImageCaption", story.image_caption || "Editorial image. See the original source for image details.");
    setText("storyEditorialNote", story.editorialNote || "VYRO editorial content is based on the references listed below.");

    const originalLink = document.getElementById("originalSource");
    const originalURL = safeURL(dailyStory.source_url);

    if (originalLink && originalURL) {
      originalLink.href = originalURL;
      originalLink.textContent = "VIEW ORIGINAL SOURCE ↗";
      originalLink.target = "_blank";
      originalLink.rel = "noopener noreferrer";
    }

    initializeShare(story);
    initializeProgress();

  } catch (error) {
    console.error(error);
    showError(error.message || "An unexpected error occurred.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  loadStory();
});
