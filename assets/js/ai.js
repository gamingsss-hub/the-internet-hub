
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("aiHeader");
  const menuButton = document.getElementById("aiMenu");
  const nav = document.getElementById("aiNav");

  const searchInput = document.getElementById("toolSearch");
  const heroSearch = document.querySelector(".hero-search input");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const toolCards = document.querySelectorAll(".tool-card");
  const noResults = document.getElementById("noResults");
  const resetButton = document.getElementById("resetFilters");

  let activeCategory = "all";
  let searchTerm = "";

  // HEADER SCROLL EFFECT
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

      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }

  // DIRECTORY FILTER ENGINE
  function filterTools() {
    let visibleCount = 0;

    toolCards.forEach(card => {
      const name = (card.dataset.name || "").toLowerCase();
      const category = (card.dataset.category || "").toLowerCase();
      const cardText = card.textContent.toLowerCase();

      const matchesSearch =
        !searchTerm ||
        name.includes(searchTerm) ||
        cardText.includes(searchTerm);

      const matchesCategory =
        activeCategory === "all" ||
        category === activeCategory;

      const visible = matchesSearch && matchesCategory;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }
  }

  // DIRECTORY SEARCH
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      filterTools();
    });
  }

  // CATEGORY FILTER BUTTONS
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      activeCategory = (button.dataset.filter || "all").toLowerCase();

      filterTools();
    });
  });

  // RESET FILTERS
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      activeCategory = "all";
      searchTerm = "";

      if (searchInput) searchInput.value = "";

      filterButtons.forEach(button => {
        button.classList.toggle(
          "active",
          button.dataset.filter === "all"
        );
      });

      filterTools();
    });
  }

  // HERO SEARCH
  function runHeroSearch() {
    if (!heroSearch || !searchInput) return;

    const value = heroSearch.value.trim();
    if (!value) {
      heroSearch.focus();
      return;
    }

    searchInput.value = value;
    searchTerm = value.toLowerCase();
    activeCategory = "all";

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === "all"
      );
    });

    filterTools();

    document.getElementById("directory")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  const heroSearchButton = document.querySelector(".hero-search button");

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

  // QUICK SEARCH LINKS
  document.querySelectorAll("[data-quick-search]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();

      const value = link.dataset.quickSearch || "";

      if (searchInput) {
        searchInput.value = value;
        searchTerm = value.toLowerCase();
        activeCategory = "all";

        filterButtons.forEach(button => {
          button.classList.toggle(
            "active",
            button.dataset.filter === "all"
          );
        });

        filterTools();
      }

      document.getElementById("directory")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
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

      const matchingFilter = [...filterButtons].find(button =>
        (button.dataset.filter || "").toLowerCase() === category
      );

      if (matchingFilter) {
        matchingFilter.click();
      } else {
        activeCategory = "all";
        searchTerm = category;

        if (searchInput) searchInput.value = category;

        filterButtons.forEach(button => {
          button.classList.toggle(
            "active",
            button.dataset.filter === "all"
          );
        });

        filterTools();
      }

      document.getElementById("directory")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  // FOOTER YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // INITIAL FILTER STATE
  filterTools();
});
