
/* =========================================
   VYRO — MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const closeSearch = document.getElementById("closeSearch");
  const siteSearch = document.getElementById("siteSearch");
  const searchResults = document.getElementById("searchResults");

  const currentYear = document.getElementById("currentYear");


  // -----------------------------------------
  // HEADER SCROLL EFFECT
  // -----------------------------------------

  function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();


  // -----------------------------------------
  // MOBILE NAVIGATION
  // -----------------------------------------

  function closeMenu() {
    if (!nav || !menuToggle) return;

    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && nav) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeMenu();
      }
    });

  }


  // -----------------------------------------
  // SEARCH PANEL
  // -----------------------------------------

  function openSearch() {
    if (!searchPanel) return;

    searchPanel.classList.add("open");

    if (siteSearch) {
      setTimeout(() => siteSearch.focus(), 150);
    }
  }

  function hideSearch() {
    if (!searchPanel) return;

    searchPanel.classList.remove("open");

    if (searchResults) {
      searchResults.innerHTML = "";
    }

    if (siteSearch) {
      siteSearch.value = "";
    }
  }

  if (searchToggle) {
    searchToggle.addEventListener("click", openSearch);
  }

  if (closeSearch) {
    closeSearch.addEventListener("click", hideSearch);
  }


  // -----------------------------------------
  // CATEGORY SEARCH
  // -----------------------------------------

  const pages = [
    {
      name: "Artificial Intelligence",
      keywords: "ai artificial intelligence chatbot technology",
      url: "ai.html"
    },
    {
      name: "Science & Space",
      keywords: "science space universe astronomy discoveries",
      url: "science.html"
    },
    {
      name: "Travel & Places",
      keywords: "travel places destinations tourism",
      url: "travel.html"
    },
    {
      name: "Careers & Future",
      keywords: "career jobs skills future opportunities",
      url: "careers.html"
    },
    {
      name: "World & Reality",
      keywords: "world global news reality events",
      url: "world.html"
    },
    {
      name: "Education & Learning",
      keywords: "education learning study knowledge",
      url: "education.html"
    },
    {
      name: "Gaming & Play",
      keywords: "gaming games entertainment play",
      url: "gaming.html"
    },
    {
      name: "Digital Tools",
      keywords: "tools productivity online utilities",
      url: "tools.html"
    },
    {
      name: "Comparisons",
      keywords: "comparison compare versus review",
      url: "comparisons.html"
    },
    {
      name: "Daily Discovery",
      keywords: "discovery discover interesting facts ideas",
      url: "discovery.html"
    }
  ];


  function performSearch() {
    if (!siteSearch || !searchResults) return;

    const query = siteSearch.value.trim().toLowerCase();

    searchResults.innerHTML = "";

    if (!query) return;

    const matches = pages.filter(page => {
      return (
        page.name.toLowerCase().includes(query) ||
        page.keywords.includes(query)
      );
    });

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<p class="search-hint">No matching category found. Try AI, science, travel or tools.</p>';
      return;
    }

    matches.forEach(page => {
      const link = document.createElement("a");

      link.href = page.url;
      link.textContent = page.name + "  ↗";

      searchResults.appendChild(link);
    });
  }

  if (siteSearch) {
    siteSearch.addEventListener("input", performSearch);

    siteSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        const firstResult = searchResults.querySelector("a");

        if (firstResult) {
          window.location.href = firstResult.href;
        }
      }
    });
  }


  // -----------------------------------------
  // KEYBOARD SHORTCUTS
  // -----------------------------------------

  document.addEventListener("keydown", event => {

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      openSearch();
    }

    if (event.key === "Escape") {
      hideSearch();
      closeMenu();
    }

  });


  // -----------------------------------------
  // FOOTER YEAR
  // -----------------------------------------

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

});
