```javascript
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // ==========================================
  // VYRO AI — MAIN ELEMENTS
  // ==========================================

  const header = document.getElementById("aiHeader");
  const menuButton = document.getElementById("aiMenu");
  const nav = document.getElementById("aiNav");

  const directory = document.getElementById("directory");
  const searchInput = document.getElementById("toolSearch");
  const heroSearch = document.getElementById("heroSearch");
  const heroSearchButton = document.getElementById("heroSearchButton");

  const filterButtons = [
    ...document.querySelectorAll(".filter-btn")
  ];

  const toolCards = [
    ...document.querySelectorAll(".tool-card")
  ];

  const noResults = document.getElementById("noResults");
  const resetButton = document.getElementById("resetFilters");

  let activeCategory = "all";
  let searchTerm = "";

  // ==========================================
  // HEADER SCROLL EFFECT
  // ==========================================

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {

      const opened = nav.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(opened)
      );

      menuButton.setAttribute(
        "aria-label",
        opened ? "Close navigation" : "Open navigation"
      );

    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {

        nav.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

      }

    });

  }

  // ==========================================
  // DIRECTORY FILTER ENGINE
  // ==========================================

  function filterTools() {

    let visibleCount = 0;

    toolCards.forEach(card => {

      const name = (
        card.dataset.name || ""
      ).toLowerCase();

      const categories = (
        card.dataset.category || ""
      )
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);

      const content = card.textContent.toLowerCase();

      const searchableContent =
        name + " " +
        content + " " +
        categories.join(" ");

      const matchesSearch =
        searchTerm === "" ||
        searchableContent.includes(searchTerm);

      const matchesCategory =
        activeCategory === "all" ||
        categories.includes(activeCategory);

      const shouldShow =
        matchesSearch && matchesCategory;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount++;
      }

    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

  }

  // ==========================================
  // UPDATE ACTIVE FILTER
  // ==========================================

  function setCategory(category) {

    activeCategory = category.toLowerCase();

    filterButtons.forEach(button => {

      const isActive =
        button.dataset.filter === activeCategory;

      button.classList.toggle("active", isActive);

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    filterTools();

  }

  // ==========================================
  // FILTER BUTTON CLICK EVENTS
  // ==========================================

  filterButtons.forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const category =
        button.getAttribute("data-filter") || "all";

      if (searchInput) {
        searchInput.value = "";
      }

      searchTerm = "";

      setCategory(category);

    });

  });

  // ==========================================
  // LIVE SEARCH
  // ==========================================

  if (searchInput) {

    searchInput.addEventListener("input", () => {

      searchTerm = searchInput.value
        .trim()
        .toLowerCase();

      filterTools();

    });

  }

  // ==========================================
  // RESET FILTERS
  // ==========================================

  function resetFilters() {

    activeCategory = "all";
    searchTerm = "";

    if (searchInput) {
      searchInput.value = "";
    }

    if (heroSearch) {
      heroSearch.value = "";
    }

    setCategory("all");

  }

  if (resetButton) {

    resetButton.addEventListener("click", event => {

      event.preventDefault();

      resetFilters();

    });

  }

  // ==========================================
  // HERO SEARCH
  // ==========================================

  function runHeroSearch() {

    if (!heroSearch || !searchInput) return;

    const value = heroSearch.value
      .trim()
      .toLowerCase();

    if (!value) {
      heroSearch.focus();
      return;
    }

    searchInput.value = value;
    searchTerm = value;

    setCategory("all");

    directory?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

  if (heroSearchButton) {

    heroSearchButton.addEventListener(
      "click",
      runHeroSearch
    );

  }

  if (heroSearch) {

    heroSearch.addEventListener("keydown", event => {

      if (event.key === "Enter") {
        runHeroSearch();
      }

    });

  }

  // ==========================================
  // QUICK SEARCH LINKS
  // ==========================================

  document.querySelectorAll(
    "[data-quick-search]"
  ).forEach(link => {

    link.addEventListener("click", () => {

      const value = (
        link.dataset.quickSearch || ""
      ).toLowerCase();

      if (searchInput) {
        searchInput.value = value;
      }

      searchTerm = value;

      setCategory("all");

    });

  });

  // ==========================================
  // CATEGORY CARDS
  // ==========================================

  document.querySelectorAll(
    "[data-category-link]"
  ).forEach(card => {

    card.addEventListener("click", event => {

      const category = (
        card.dataset.categoryLink || ""
      ).toLowerCase();

      if (!category) return;

      event.preventDefault();

      if (filterButtons.some(
        button => button.dataset.filter === category
      )) {

        if (searchInput) {
          searchInput.value = "";
        }

        searchTerm = "";

        setCategory(category);

      } else {

        if (searchInput) {
          searchInput.value = category;
        }

        searchTerm = category;

        setCategory("all");

      }

      directory?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

  // ==========================================
  // FOOTER YEAR
  // ==========================================

  const yearElement =
    document.getElementById("aiYear");

  if (yearElement) {

    yearElement.textContent =
      new Date().getFullYear();

  }

  // ==========================================
  // INITIALIZE DIRECTORY
  // ==========================================

  filterButtons.forEach(button => {

    button.setAttribute(
      "type",
      "button"
    );

  });

  setCategory("all");

});
```
