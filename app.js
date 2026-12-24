"use strict";

const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const featureCards = [...document.querySelectorAll(".feature-card")];
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function runSearch(value) {
  const query = value.trim().toLowerCase();
  let visible = 0;
  featureCards.forEach(card => {
    const text = (card.innerText + " " + (card.dataset.searchable || "")).toLowerCase();
    const match = !query || text.includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  emptyState.style.display = visible ? "none" : "block";
  document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  runSearch(searchInput.value);
});

document.getElementById("focusSearch").addEventListener("click", () => {
  searchInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll("[data-search]").forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    runSearch(button.dataset.search);
  });
});

document.getElementById("menuToggle").addEventListener("click", event => {
  const nav = document.getElementById("navLinks");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  });
});

// Demonstration only: votes are not published or shared with other visitors.
document.querySelectorAll(".vote-btn").forEach(button => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;
    const result = document.getElementById("phoneResult");
    result.textContent = `You selected ${choice}. This is a local demo vote, not a public poll.`;
    button.parentElement.querySelectorAll("button").forEach(item => {
      item.disabled = true;
      item.style.opacity = item === button ? "1" : ".45";
    });
  });
});

document.getElementById("revealAnswer").addEventListener("click", event => {
  const answer = document.getElementById("riddleAnswer");
  answer.style.display = "block";
  event.currentTarget.textContent = "Answer revealed";
  event.currentTarget.disabled = true;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Support direct links such as ?q=android
const params = new URLSearchParams(window.location.search);
if (params.has("q")) {
  searchInput.value = params.get("q");
  runSearch(searchInput.value);
}
