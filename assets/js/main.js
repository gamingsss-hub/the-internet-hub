
// =============================================
// VYRO — MAIN HOMEPAGE JAVASCRIPT
// File: assets/js/main.js
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // -------------------------------------------
  // ELEMENTS
  // -------------------------------------------

  const header = document.getElementById("header");
  const navigation = document.getElementById("navigation");
  const menuButton = document.getElementById("menuButton");

  const searchButton = document.getElementById("searchButton");
  const searchPanel = document.getElementById("searchPanel");
  const closeSearch = document.getElementById("closeSearch");
  const siteSearch = document.getElementById("siteSearch");

  const currentYear = document.getElementById("currentYear");

  // -------------------------------------------
  // CURRENT YEAR
  // -------------------------------------------

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // -------------------------------------------
  // HEADER SCROLL EFFECT
  // -------------------------------------------

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 35
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // -------------------------------------------
  // MOBILE NAVIGATION
  // -------------------------------------------

  function closeMenu() {
    if (!navigation || !menuButton) return;

    navigation.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    if (!navigation || !menuButton) return;

    const isOpen = navigation.classList.toggle("open");

    menuButton.classList.toggle("open", isOpen);

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  }

  if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
  }

  if (navigation) {
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 650) {
      closeMenu();
    }
  });

  // -------------------------------------------
  // SEARCH PANEL
  // -------------------------------------------

  function openSearch() {
    if (!searchPanel) return;

    searchPanel.hidden = false;
    document.body.classList.add("no-scroll");

    if (siteSearch) {
      setTimeout(() => siteSearch.focus(), 50);
    }
  }

  function hideSearch() {
    if (!searchPanel) return;

    searchPanel.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  if (searchButton) {
    searchButton.addEventListener("click", () => {
      if (searchPanel && !searchPanel.hidden) {
        hideSearch();
      } else {
        openSearch();
      }
    });
  }

  if (closeSearch) {
    closeSearch.addEventListener("click", hideSearch);
  }

  // -------------------------------------------
  // SEARCH ROUTING
  // -------------------------------------------

  function runSearch() {
    if (!siteSearch) return;

    const query = siteSearch.value.trim().toLowerCase();

    if (!query) return;

    hideSearch();

    // Available destinations only.
    if (
      query.includes("chatgpt") ||
      query.includes("openai")
    ) {
      window.location.href = "chatgpt.html";
      return;
    }

    if (
      query.includes("ai") ||
      query.includes("artificial intelligence") ||
      query.includes("tool")
    ) {
      window.location.href = "ai.html";
      return;
    }

    // No matching destination yet.
    siteSearch.value = "";
    alert(
      "No matching page found yet. Explore the VYRO AI Discovery Hub."
    );

    window.location.href = "ai.html";
  }

  if (siteSearch) {
    siteSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
    });
  }

  // -------------------------------------------
  // KEYBOARD SHORTCUTS
  // -------------------------------------------

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      hideSearch();
      closeMenu();
    }

    // Ctrl + K or Cmd + K
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      openSearch();
    }
  });

  // -------------------------------------------
  // INITIAL STATE
  // -------------------------------------------

  closeMenu();
  updateHeader();

  console.log("VYRO homepage initialized.");
});
