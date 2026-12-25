
/* =========================================
   VYRO AI DISCOVERY HUB
   File: assets/js/ai.js
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // -----------------------------------------
  // ELEMENTS
  // -----------------------------------------

  const pageLoader = document.getElementById("pageLoader");
  const siteHeader = document.getElementById("siteHeader");

  const menuButton = document.getElementById("menuButton");
  const mainNav = document.getElementById("mainNav");

  const headerSearchBtn = document.getElementById("headerSearchBtn");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchClose = document.getElementById("searchClose");
  const globalSearch = document.getElementById("globalSearch");

  const heroSearch = document.getElementById("heroSearch");
  const heroSearchButton = document.getElementById("heroSearchButton");

  const toolSearch = document.getElementById("toolSearch");
  const toolGrid = document.getElementById("toolGrid");
  const emptyState = document.getElementById("emptyState");
  const resetFilters = document.getElementById("resetFilters");

  const filterButtons = document.querySelectorAll(".filter-button[data-filter]");
  const toolCards = document.querySelectorAll("#toolGrid .tool-card");

  const currentYear = document.getElementById("currentYear");

  // -----------------------------------------
  // PAGE LOADER
  // -----------------------------------------

  function hideLoader() {
    if (pageLoader) {
      pageLoader.classList.add("loaded");

      setTimeout(() => {
        pageLoader.style.display = "none";
      }, 700);
    }
  }

  window.addEventListener("load", hideLoader);

  // Fallback in case some resource loads slowly
  setTimeout(hideLoader, 2500);

  // -----------------------------------------
  // CURRENT YEAR
  // -----------------------------------------

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // -----------------------------------------
  // HEADER SCROLL EFFECT
  // -----------------------------------------

  function updateHeader() {
    if (!siteHeader) return;

    siteHeader.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // -----------------------------------------
  // MOBILE NAVIGATION
  // -----------------------------------------

  function closeMenu() {
    if (!mainNav || !menuButton) return;

    mainNav.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    if (!mainNav || !menuButton) return;

    const isOpen = mainNav.classList.toggle("open");

    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
  }

  if (mainNav) {
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });

  // -----------------------------------------
  // SEARCH OVERLAY
  // -----------------------------------------

  function openSearch() {
    if (!searchOverlay) return;

    searchOverlay.classList.add("open");
    document.body.classList.add("no-scroll");

    if (globalSearch) {
      setTimeout(() => globalSearch.focus(), 100);
    }
  }

  function closeSearch() {
    if (!searchOverlay) return;

    searchOverlay.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener("click", openSearch);
  }

  if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
  }

  if (searchOverlay) {
    searchOverlay.addEventListener("click", event => {
      if (event.target === searchOverlay) {
        closeSearch();
      }
    });
  }

  // -----------------------------------------
  // DIRECTORY FILTER SYSTEM
  // -----------------------------------------

  let activeCategory = "all";

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ");
  }

  function updateActiveButton(category) {
    filterButtons.forEach(button => {
      const isActive =
        normalize(button.dataset.filter) === normalize(category);

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function filterTools() {
    if (!toolGrid) return;

    const query = normalize(toolSearch?.value || "");
    let visibleCount = 0;

    toolCards.forEach(card => {
      const cardCategory = normalize(card.dataset.category || "other");

      const searchableText = normalize(
        (card.dataset.search || "") + " " +
        card.textContent
      );

      const matchesCategory =
        activeCategory === "all" ||
        cardCategory === normalize(activeCategory);

      const matchesSearch =
        !query || searchableText.includes(query);

      const isVisible = matchesCategory && matchesSearch;

      card.classList.toggle("hidden", !isVisible);
      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount++;
      }
    });

    if (emptyState) {
      const showEmpty = visibleCount === 0;

      emptyState.hidden = !showEmpty;
      emptyState.classList.toggle("visible", showEmpty);
    }
  }

  function setCategory(category) {
    activeCategory = normalize(category || "all") || "all";

    updateActiveButton(activeCategory);
    filterTools();
  }

  // Category filter buttons
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      setCategory(button.dataset.filter || "all");
    });
  });

  // Live directory search
  if (toolSearch) {
    toolSearch.addEventListener("input", filterTools);
  }

  // -----------------------------------------
  // RESET FILTERS
  // -----------------------------------------

  function resetDirectory() {
    if (toolSearch) {
      toolSearch.value = "";
    }

    if (globalSearch) {
      globalSearch.value = "";
    }

    if (heroSearch) {
      heroSearch.value = "";
    }

    setCategory("all");
  }

  if (resetFilters) {
    resetFilters.addEventListener("click", resetDirectory);
  }

  // -----------------------------------------
  // HERO SEARCH
  // -----------------------------------------

  function runHeroSearch() {
    if (!toolSearch) return;

    const query = heroSearch ? heroSearch.value.trim() : "";

    toolSearch.value = query;
    setCategory("all");

    const directory = document.getElementById("ai-directory");

    if (directory) {
      directory.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    filterTools();
  }

  if (heroSearchButton) {
    heroSearchButton.addEventListener("click", runHeroSearch);
  }

  if (heroSearch) {
    heroSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        runHeroSearch();
      }
    });
  }

  // -----------------------------------------
  // GLOBAL SEARCH
  // -----------------------------------------

  function runGlobalSearch() {
    if (!toolSearch) return;

    const query = globalSearch ? globalSearch.value.trim() : "";

    toolSearch.value = query;
    setCategory("all");
    closeSearch();

    const directory = document.getElementById("ai-directory");

    if (directory) {
      directory.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    filterTools();
  }

  if (globalSearch) {
    globalSearch.addEventListener("input", () => {
      if (toolSearch) {
        toolSearch.value = globalSearch.value;
        setCategory("all");
      }
    });

    globalSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        runGlobalSearch();
      }
    });
  }

  // -----------------------------------------
  // SEARCH SUGGESTIONS
  // -----------------------------------------

  document.querySelectorAll("[data-search]").forEach(button => {
    // Suggestions are only handled outside tool cards.
    if (button.closest("#toolGrid")) return;

    button.addEventListener("click", () => {
      const query = button.dataset.search || "";

      if (globalSearch) {
        globalSearch.value = query;
      }

      if (toolSearch) {
        toolSearch.value = query;
      }

      setCategory("all");
      closeSearch();

      const directory = document.getElementById("ai-directory");

      if (directory) {
        directory.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // -----------------------------------------
  // CATEGORY CARDS
  // -----------------------------------------

  document.querySelectorAll(
    'a[href="#ai-directory"][data-category]'
  ).forEach(card => {
    card.addEventListener("click", event => {
      const category = normalize(card.dataset.category);

      if (!category) return;

      event.preventDefault();

      const matchingCategory = Array.from(filterButtons).some(button =>
        normalize(button.dataset.filter) === category
      );

      if (matchingCategory) {
        if (toolSearch) toolSearch.value = "";
        setCategory(category);
      } else {
        // If this category has no dedicated filter,
        // search the directory using its category name.
        if (toolSearch) toolSearch.value = category;
        setCategory("all");
      }

      const directory = document.getElementById("ai-directory");

      if (directory) {
        directory.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // -----------------------------------------
  // KEYBOARD SHORTCUTS
  // -----------------------------------------

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeSearch();
      closeMenu();
    }

    // Ctrl + K or Cmd + K opens search
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      openSearch();
    }
  });

  // -----------------------------------------
  // INITIAL DIRECTORY STATE
  // -----------------------------------------

  setCategory("all");
  updateHeader();

  console.log("VYRO AI Hub initialized successfully.");
});
