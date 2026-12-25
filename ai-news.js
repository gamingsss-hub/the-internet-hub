
// VYRO AI NEWS FEED
// Uses a public RSS-to-JSON service.
// External feed availability is not guaranteed.

const newsGrid = document.getElementById("newsGrid");
const newsStatus = document.getElementById("newsStatus");

const rssFeed = "https://news.google.com/rss/search?q=artificial+intelligence+when%3A7d&hl=en-IN&gl=IN&ceid=IN%3Aen";
const apiURL = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(rssFeed);

function safeText(value) {
  const element = document.createElement("div");
  element.textContent = value || "";
  return element.innerHTML;
}

function safeLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch (error) {}
  return "";
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

async function loadAINews() {
  newsStatus.textContent = "Connecting to the external AI news feed...";
  newsGrid.innerHTML = '<div class="loading-card">Loading recent headlines...</div>';

  try {
    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("News feed request failed");
    }

    const result = await response.json();

    if (result.status !== "ok" || !Array.isArray(result.items) || !result.items.length) {
      throw new Error("No news items available");
    }

    const articles = result.items.slice(0, 12);

    newsGrid.innerHTML = articles.map(article => {
      const title = safeText(article.title);
      const description = safeText(
        (article.description || "Open the publisher's website to read the full article.")
          .replace(/<[^>]*>/g, "")
          .slice(0, 180)
      );
      const link = safeLink(article.link);
      const date = formatDate(article.pubDate);
      const publisher = safeText(article.author || "External publisher");

      if (!link) return "";

      return `
        <article class="news-card">
          <span class="tool-type">AI NEWS · EXTERNAL SOURCE</span>
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="news-meta">${publisher} · ${date}</div>
          <a href="${link}" target="_blank" rel="noopener noreferrer">
            READ ORIGINAL ARTICLE ↗
          </a>
        </article>
      `;
    }).join("");

    if (!newsGrid.innerHTML.trim()) {
      throw new Error("No valid articles found");
    }

    newsStatus.textContent = "Feed connected. Headlines are supplied by external publishers.";
  } catch (error) {
    newsStatus.textContent =
      "The live news feed is temporarily unavailable. Please try again later or explore the official research sources below.";

    newsGrid.innerHTML = `
      <article class="news-card">
        <span class="tool-type">NEWS SOURCE</span>
        <h3>Google News — Artificial Intelligence</h3>
        <p>Explore current AI-related coverage from multiple publishers.</p>
        <a href="https://news.google.com/search?q=artificial%20intelligence"
           target="_blank" rel="noopener noreferrer">
          OPEN AI NEWS ↗
        </a>
      </article>
      <article class="news-card">
        <span class="tool-type">RESEARCH SOURCE</span>
        <h3>Stanford AI Index</h3>
        <p>Explore research and data about artificial intelligence developments.</p>
        <a href="https://aiindex.stanford.edu/"
           target="_blank" rel="noopener noreferrer">
          EXPLORE RESEARCH ↗
        </a>
      </article>
    `;
  }
}

loadAINews();
