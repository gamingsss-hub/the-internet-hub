const container = document.getElementById("storyContainer");

function storyEscape(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function storyDate(value) {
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

function validStoryURL(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

async function loadStory() {
  try {
    const params = new URLSearchParams(window.location.search);
    const storyIndex = Number(params.get("story"));

    if (!Number.isInteger(storyIndex) || storyIndex < 0) {
      throw new Error("Invalid story address.");
    }

    const response = await fetch(
      "daily-content.json?v=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) throw new Error("Could not load daily content.");

    const data = await response.json();
    const item = data.items?.[storyIndex];

    if (!item) throw new Error("This story is no longer available.");

    const title = storyEscape(item.title || "Untitled discovery");
    const category = storyEscape(item.category || "DISCOVERY");
    const summary = storyEscape(item.summary || "No summary is available.");
    const date = storyEscape(storyDate(item.date));
    const source = validStoryURL(item.source_url);

    let publisher = "Original publisher";

    if (source) {
      publisher = new URL(source).hostname.replace(/^www\./, "");
    }

    const image = validStoryURL(item.image_url);

    document.title = `${title} | VYRO`;

    container.innerHTML = `
      <div class="story-meta">${category} · ${date}</div>

      <h1 class="story-title">${title}</h1>

      <div class="story-byline">
        PUBLIC INFORMATION · SOURCE: ${storyEscape(publisher)}
      </div>

      <div class="story-visual">
        <div class="story-visual-fallback">
          <strong>VYRO.</strong>
          <span>${category}</span>
        </div>

        ${
          image
            ? `<img src="${storyEscape(image)}"
                    alt="${title}"
                    onerror="this.style.display='none'">`
            : ""
        }
      </div>

      <article class="story-content">
        <h2>Discovery Overview</h2>

        <p>${summary}</p>

        <p>
          This discovery has been collected from a public information
          source. Visit the original publisher for the complete article,
          additional context and any later corrections.
        </p>
      </article>

      <section class="story-source">
        <small>ORIGINAL PUBLICATION</small>
        <h3>${storyEscape(publisher)}</h3>

        <p>
          This story is presented on VYRO as a short discovery summary.
          The original publisher retains its own article and media.
        </p>

        ${
          source
            ? `<a href="${storyEscape(source)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  READ ORIGINAL SOURCE ↗
               </a>`
            : `<p>Original source link is unavailable.</p>`
        }
      </section>

      <p class="story-disclaimer">
        VYRO is an independent discovery platform. This page is an
        informational summary, not the complete original article or an
        independent verification of every claim.
      </p>
    `;

  } catch (error) {
    container.innerHTML = `
      <h1 class="story-title">Story unavailable</h1>
      <p class="story-content">
        ${storyEscape(error.message)}
      </p>
      <a class="btn-primary" href="reality-check.html#daily">
        BACK TO DAILY DISCOVERIES
      </a>
    `;
  }
}

loadStory();
