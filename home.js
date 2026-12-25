
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const searchForm = document.getElementById("globalSearch");
  const searchInput = document.getElementById("searchInput");
  const cards = [...document.querySelectorAll(".department-card")];
  const noResults = document.getElementById("noResults");
  const year = document.getElementById("currentYear");

  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("click", event => {
      if (
        navigation.classList.contains("open") &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Search departments by title, description and keywords
  function filterDepartments(query) {
    const term = query.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
      const searchableText = [
        card.innerText,
        card.dataset.search || ""
      ].join(" ").toLowerCase();

      const matches = !term || searchableText.includes(term);
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

    const grid = document.getElementById("departmentGrid");
    if (grid) {
      grid.classList.toggle("search-active", Boolean(term));
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      filterDepartments(searchInput.value);
    });
  }

  if (searchForm) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      filterDepartments(searchInput ? searchInput.value : "");
      document.getElementById("discover")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  // Allow Escape to close the mobile menu
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation?.classList.contains("open")) {
      navigation.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    }
  });

  // Image fallback: retain card background if a remote image fails
  document.querySelectorAll(".department-image, .hero-image, .travel-photo").forEach(el => {
    const background = getComputedStyle(el).backgroundImage;
    const match = background.match(/url\(["']?(.*?)["']?\)/);

    if (!match || !match[1]) return;

    const image = new Image();
    image.onerror = () => {
      el.classList.add("image-unavailable");
    };
    image.src = match[1];
  });
});
