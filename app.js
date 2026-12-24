const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const feedCards = [...document.querySelectorAll(".feed-card")];
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");

document.getElementById("year").textContent = new Date().getFullYear();

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function runSearch(query) {
  const term = query.trim().toLowerCase();
  let visible = 0;
  feedCards.forEach(card => {
    const haystack = `${card.innerText} ${card.dataset.search || ""}`.toLowerCase();
    const match = !term || haystack.includes(term);
    card.hidden = !match;
    if (match) visible++;
  });
  emptyState.hidden = visible !== 0;
  document.getElementById("trending").scrollIntoView({ behavior: "smooth", block: "start" });
  if (!term) showToast("Showing all discovery cards");
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  runSearch(searchInput.value);
});

document.querySelectorAll(".hint").forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.query;
    runSearch(button.dataset.query);
  });
});

document.getElementById("searchFocus").addEventListener("click", () => {
  searchInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".vote-btn").forEach(button => {
  button.addEventListener("click", () => {
    const group = button.closest(".feed-card");
    group.querySelectorAll(".vote-btn").forEach(item => item.disabled = true);
    group.querySelector(".vote-result").textContent =
      `Your demo choice: ${button.dataset.vote}. This is a local preview, not a public poll.`;
    showToast("Demo vote recorded in this page only");
  });
});

document.getElementById("answerToggle").addEventListener("click", event => {
  const answer = document.getElementById("answerText");
  answer.hidden = !answer.hidden;
  event.currentTarget.innerHTML = answer.hidden ? "Reveal answer <span>＋</span>" : "Hide answer <span>−</span>";
});

document.querySelectorAll(".feature-card").forEach(card => {
  card.addEventListener("click", event => {
    const target = card.getAttribute("href");
    if (target === "#reality" || target === "#decision" || target === "#detective" || target === "#price") {
      event.preventDefault();
      const names = {
        reality: "Reality Check",
        decision: "Decision Arena",
        detective: "Internet Detective",
        price: "Price Proof"
      };
      showToast(`${names[card.dataset.feature]} section is in the next build milestone.`);
    }
  });
});
