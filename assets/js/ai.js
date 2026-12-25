```javascript
document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const header = document.getElementById("aiHeader");
  const menuButton = document.getElementById("aiMenu");
  const nav = document.getElementById("aiNav");

  const searchInput = document.getElementById("toolSearch");
  const heroSearch = document.getElementById("heroSearch");
  const heroSearchButton = document.getElementById("heroSearchButton");

  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const toolCards = [...document.querySelectorAll(".tool-card")];

  const noResults = document.getElementById("noResults");
  const resetButton = document.getElementById("resetFilters");

  const directory = document.getElementById("directory");

  let activeCategory = "all";
  let searchTerm = "";

  // HEADER SCROLL
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // MOBILE NAVIGATION
  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // SEARCH + FILTER ENGINE
  function filterTools() {

    let visibleCount = 0;

    toolCards.forEach(card => {

      const name = (card.dataset.name || "").toLowerCase();
      const category = (card.dataset.category || "")
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);

      const content = card.textContent.toLowerCase();

      const searchableText = `${name} ${content} ${category.join(" ")}`;

      const matchesSearch =
        !searchTerm || searchableText.includes(searchTerm);

      const matchesCategory =
        activeCategory === "all" ||
        category.includes(activeCategory);

      const visible = matchesSearch && matchesCategory;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount > 0;
    }
  }

  // SET CATEGORY
  function setCategory(category) {

    activeCategory = category.toLowerCase();

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === activeCategory
      );
    });

    filterTools();
  }

  // DIRECTORY SEARCH
  if (searchInput) {

    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      filterTools();
    });

    searchInput.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        searchInput.value = "";
        searchTerm = "";
        filterTools();
      }
    });
  }

  // FILTER BUTTONS
  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      setCategory(button.dataset.filter || "all");

    });

  });

  // RESET FILTERS
  if (resetButton) {

    resetButton.addEventListener("click", () => {

      activeCategory = "all";
      searchTerm = "";

      if (searchInput) searchInput.value = "";
      if (heroSearch) heroSearch.value = "";

      setCategory("all");

      if (searchInput) searchInput.focus();

    });

  }

  // HERO SEARCH
  function runHeroSearch() {

    if (!heroSearch || !searchInput) return;

    const value = heroSearch.value.trim().toLowerCase();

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
    heroSearchButton.addEventListener("click", runHeroSearch);
  }

  if (heroSearch) {
    heroSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        runHeroSearch();
      }
    });
  }

  // QUICK SEARCH
  document.querySelectorAll("[data-quick-search]").forEach(link => {

    link.addEventListener("click", () => {

      const value = (link.dataset.quickSearch || "").toLowerCase();

      if (searchInput) searchInput.value = value;

      searchTerm = value;
      setCategory("all");

    });

  });

  // CATEGORY CARDS
  document.querySelectorAll("[data-category-link]").forEach(card => {

    card.addEventListener("click", event => {

      const category = (
        card.dataset.categoryLink || ""
      ).toLowerCase();

      if (!category) return;

      event.preventDefault();

      if (filterButtons.some(button => button.dataset.filter === category)) {

        searchTerm = "";
        if (searchInput) searchInput.value = "";

        setCategory(category);

      } else {

        searchTerm = category;
        if (searchInput) searchInput.value = category;

        setCategory("all");

      }

      directory?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

  // FOOTER YEAR
  const yearElement = document.getElementById("aiYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // INITIAL STATE
  setCategory("all");

});
```
