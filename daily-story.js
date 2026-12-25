
/* =========================================
   VYRO — EDITORIAL STORY ENGINE
   Dynamic stories, references and reading UX
========================================= */

const VYRO_DATA_FILE = "daily-content.json";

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

    if (!["https:", "http:"].includes(url.protocol)) {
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

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, value) {
  const element = getElement(id);

  if (element) {
    element.textContent = value || "";
  }
}

function setHTML(id, value) {
  const element = getElement(id);

  if (element) {
    element.innerHTML = value;
  }
}

function cleanText(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function showEmptyMessage(id, message) {
  const element = getElement(id);

  if (!element) return;

  element.replaceChildren();

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  element.appendChild(paragraph);
}

/* ---------- MOBILE NAVIGATION ---------- */

function initializeNavigation() {
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const active = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", String(active));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- READING PROGRESS ---------- */

function initializeReadingProgress() {
  const progress = document.createElement("div");

  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");

  document.body.prepend(progress);

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percentage))}%`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);

  updateProgress();
}

/* ---------- SHARE STORY ---------- */

function initializeShare(story) {
  const button = getElement("shareStory");

  if (!button) return;

  button.addEventListener("click", async () => {
    const shareData = {
      title: story.title,
      text: "Explore this VYRO editorial story.",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);

        button.textContent = "LINK COPIED ✓";

        setTimeout(() => {
          button.textContent = "SHARE STORY ↗";
        }, 2200);
      } else {
        window.prompt("Copy this story link:", window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("VYRO share error:", error);
      }
    }
  });
}

/* ---------- STORY IMAGE ---------- */

function showStoryImage(imageURL, title) {
  const container = getElement("storyImageContainer");

  if (!container) return;

  const image = safeURL(imageURL);

  if (!image) return;

  const img = document.createElement("img");

  img.src = image;
  img.alt = title || "VYRO editorial image";
  img.loading = "eager";
  img.referrerPolicy = "no-referrer";

  img.addEventListener("error", () => {
    img.remove();
  });

  container.appendChild(img);
}

/* ---------- CONTENT RENDERING ---------- */

function renderParagraphs(id, value, fallback) {
  const container = getElement(id);

  if (!container) return;

  container.replaceChildren();

  const entries = Array.isArray(value)
    ? value
    : [value];

  const validEntries = entries
    .map(item => {
      if (typeof item === "string") return item;

      return item && typeof item.text === "string"
        ? item.text
        : "";
    })
    .map(cleanText)
    .filter(Boolean);

  if (!validEntries.length) {
    showEmptyMessage(id, fallback);
    return;
  }

  validEntries.forEach(text => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    container.appendChild(paragraph);
  });
}

/* ---------- TIMELINE ---------- */

function renderTimeline(items) {
  const container = getElement("storyTimeline");

  if (!container) return;

  container.replaceChildren();

  if (!Array.isArray(items) || !items.length) {
    showEmptyMessage(
      "storyTimeline",
      "A dated timeline has not been provided for this story."
    );
    return;
  }

  items.forEach(item => {
    if (!item || typeof item !== "object") return;

    const title = cleanText(item.title);
    const description = cleanText(item.description);
    const date = cleanText(item.date);

    if (!title || !description) return;

    const article = document.createElement("article");
    article.className = "timeline-item";

    const dateElement = document.createElement("span");
    dateElement.className = "timeline-date";
    dateElement.textContent = date || "Date unavailable";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    article.append(dateElement, heading, paragraph);
    container.appendChild(article);
  });

  if (!container.children.length) {
    showEmptyMessage(
      "storyTimeline",
      "No verified timeline entries are available."
    );
  }
}

/* ---------- FACT CHECK ---------- */

function renderFactList(id, items, fallback) {
  const container = getElement(id);

  if (!container) return;

  container.replaceChildren();

  if (!Array.isArray(items) || !items.length) {
    showEmptyMessage(id, fallback);
    return;
  }

  const list = document.createElement("ul");

  items.forEach(item => {
    const text = cleanText(
      typeof item === "string" ? item : item?.text
    );

    if (!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    list.appendChild(li);
  });

  if (!list.children.length) {
    showEmptyMessage(id, fallback);
    return;
  }

  container.appendChild(list);
}

/* ---------- REFERENCES ---------- */

function renderReferences(story) {
  const container = getElement("storyReferences");

  if (!container) return;

  container.replaceChildren();

  const references = Array.isArray(story.references)
    ? [...story.references]
    : [];

  const originalURL = safeURL(story.source_url);

  if (
    originalURL &&
    !references.some(ref => safeURL(ref?.url) === originalURL)
  ) {
    references.unshift({
      title: story.source || "Original publication",
      url: originalURL,
      description: "Original publisher source."
    });
  }

  if (!references.length) {
    showEmptyMessage(
      "storyReferences",
      "No additional public references have been provided."
    );
    return;
  }

  references.forEach(reference => {
    if (!reference || typeof reference !== "object") return;

    const url = safeURL(reference.url);

    if (!url) return;

    const card = document.createElement("article");
    card.className = "reference-item";

    const heading = document.createElement("h3");
    heading.textContent =
      cleanText(reference.title) || "Public reference";

    const description = document.createElement("p");
    description.textContent =
      cleanText(reference.description) ||
      "Supporting public information.";

    const link = document.createElement("a");

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "OPEN REFERENCE ↗";

    card.append(heading, description, link);
    container.appendChild(card);
  });

  if (!container.children.length) {
    showEmptyMessage(
      "storyReferences",
      "No valid public references are available."
    );
  }
}

/* ---------- RELATED STORIES ---------- */

function renderRelatedStories(items, currentStory) {
  const container = getElement("relatedStories");

  if (!container) return;

  container.replaceChildren();

  const currentTitle = cleanText(currentStory.title).toLowerCase();
  const currentCategory = cleanText(currentStory.category).toLowerCase();

  const related = items
    .filter(item => {
      if (!item || typeof item !== "object") return false;

      const title = cleanText(item.title).toLowerCase();

      return (
        title &&
        title !== currentTitle &&
        safeURL(item.source_url)
      );
    })
    .sort((a, b) => {
      const aMatch =
        cleanText(a.category).toLowerCase() === currentCategory ? 1 : 0;

      const bMatch =
        cleanText(b.category).toLowerCase() === currentCategory ? 1 : 0;

      return bMatch - aMatch;
    })
    .slice(0, 4);

  if (!related.length) {
    showEmptyMessage(
      "relatedStories",
      "More stories will appear here as new updates are published."
    );
    return;
  }

  const currentIndex = items.indexOf(currentStory);

  related.forEach(item => {
    const index = items.indexOf(item);

    const card = document.createElement("article");
    card.className = "related-story-card";

    const category = document.createElement("span");
    category.textContent =
      cleanText(item.category || "DISCOVERY").toUpperCase();

    const heading = document.createElement("h3");
    heading.textContent = cleanText(item.title);

    const link = document.createElement("a");

    link.href = `daily-story.html?story=${index}`;
    link.textContent = "EXPLORE STORY →";

    card.append(category, heading, link);
    container.appendChild(card);
  });
}

/* ---------- STORY INTRODUCTION ---------- */

function createIntroduction(story, summary) {
  return cleanText(
    story.introduction ||
    story.description ||
    summary
  );
}

/* ---------- READING TIME ---------- */

function calculateReadingTime(story) {
  const sections = [
    story.summary,
    story.introduction,
    story.developments,
    story.background,
    story.analysis
  ];

  const words = sections
    .flat()
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 200));

  return `${minutes} MIN READ`;
}

/* ---------- ERROR STATE ---------- */

function showStoryError() {
  const page =
    document.querySelector(".editorial-page") ||
    document.querySelector(".story-page");

  if (!page) return;

  page.innerHTML = `
    <section class="story-error">
      <div class="story-label">VYRO / DAILY INTELLIGENCE</div>

      <h1>
        Story Not Found<span style="color:#e50914">.</span>
      </h1>

      <p>
        This story may be unavailable or the link may be invalid.
        Return to Reality Check to explore available updates.
      </p>

      <a href="reality-check.html#daily" class="btn-primary">
        BACK TO DAILY UPDATES
      </a>
    </section>
  `;
}

/* ---------- LOAD STORY ---------- */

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
      `${VYRO_DATA_FILE}?v=${Date.now()}`
    );

    if (!response.ok) {
      throw new Error("Unable to load VYRO stories.");
    }

    const data = await response.json();

    const items = Array.isArray(data)
      ? data
      : Array.isArray(data.items)
        ? data.items
        : [];

    /* Keep the same story filtering logic as Reality Check. */

    const uniqueItems = [];
    const seen = new Set();

    items.forEach(item => {
      const title = cleanText(item?.title);
      const source = safeURL(item?.source_url);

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

    const title = cleanText(story.title);
    const summary = cleanText(story.summary);
    const sourceURL = safeURL(story.source_url);

    if (!title || !sourceURL) {
      showStoryError();
      return;
    }

    /* PAGE METADATA */

    document.title = `${title} | VYRO Editorial`;

    const description = createIntroduction(story, summary);

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.content = description.slice(0, 160);
    }

    const ogTitle = document.querySelector(
      'meta[property="og:title"]'
    );

    if (ogTitle) {
      ogTitle.content = title;
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );

    if (ogDescription) {
      ogDescription.content = description.slice(0, 200);
    }

    /* HEADER */

    setText("storyTitle", title);

    setText(
      "storyCategory",
      cleanText(story.category || "DISCOVERY").toUpperCase()
    );

    setText("storyDate", formatDate(story.date));

    setText(
      "storySource",
      cleanText(story.source || "Public information")
    );

    setText("storyIntroduction", description);

    setText("storyReadingTime", calculateReadingTime(story));

    /* SUMMARY */

    renderParagraphs(
      "storySummary",
      story.summary,
      "No additional editorial overview is available for this story."
    );

    /* OPTIONAL EDITORIAL SECTIONS */

    renderParagraphs(
      "storyDevelopments",
      story.developments,
      "Detailed developments have not yet been added to this story."
    );

    renderParagraphs(
      "storyBackground",
      story.background,
      "Additional background information is not currently available."
    );

    renderParagraphs(
      "storyAnalysis",
      story.analysis,
      "VYRO analysis has not yet been added to this story."
    );

    renderParagraphs(
      "storyUpdates",
      story.updates,
      "No additional verified updates have been added."
    );

    /* TIMELINE */

    renderTimeline(story.timeline);

    /* FACT CHECK */

    renderFactList(
      "storyConfirmed",
      story.confirmed,
      "No additional confirmed findings have been provided."
    );

    renderFactList(
      "storyUnknown",
      story.unknown,
      "No additional open questions have been documented."
    );

    /* REFERENCES */

    renderReferences(story);

    /* ORIGINAL SOURCE */

    const originalSource = getElement("originalSource");

    if (originalSource) {
      originalSource.href = sourceURL;
    }

    /* IMAGE */

    showStoryImage(story.image_url, title);

    const imageCaption = getElement("storyImageCaption");

    if (imageCaption) {
      imageCaption.textContent = story.image_caption
        ? cleanText(story.image_caption)
        : "Image: publisher-provided media, where available.";
    }

    /* RELATED STORIES */

    renderRelatedStories(uniqueItems, story);

    /* INTERACTIONS */

    initializeShare(story);

    initializeReadingProgress();

  } catch (error) {
    console.error("VYRO Editorial Error:", error);
    showStoryError();
  }
}

/* ---------- INITIALIZE ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  loadStory();
});
