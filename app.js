// VYRO shared scripts
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reality Check demo form
  const realityForm = document.getElementById("realityForm");
  if (realityForm) {
    realityForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const place = document.getElementById("realityPlace").value.trim();
      const update = document.getElementById("realityUpdate").value.trim();
      const result = document.getElementById("realityResult");

      if (!place || !update) {
        result.textContent = "Please enter both a place and an update.";
        return;
      }

      result.textContent = "Demo preview only: your update for " + place +
        " has been displayed locally. It has not been published or verified.";
    });
  }

  // Decision Arena local demo
  document.querySelectorAll("[data-vote]").forEach((button) => {
    button.addEventListener("click", () => {
      const result = document.getElementById("voteResult");
      if (result) {
        result.textContent = "Demo vote selected: " + button.dataset.vote +
          ". This vote is stored only in this page session and is not public.";
      }
    });
  });

  // Internet Detective answer reveal
  const revealButton = document.getElementById("revealAnswer");
  if (revealButton) {
    revealButton.addEventListener("click", () => {
      const answer = document.getElementById("detectiveAnswer");
      if (answer) answer.hidden = false;
    });
  }

  // Price Proof demo comparison
  const priceForm = document.getElementById("priceForm");
  if (priceForm) {
    priceForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const product = document.getElementById("productName").value.trim();
      const price = document.getElementById("productPrice").value.trim();
      const source = document.getElementById("productSource").value.trim();
      const result = document.getElementById("priceResult");

      if (!product || !price || !source) {
        result.textContent = "Please complete all fields.";
        return;
      }

      result.textContent = "Demo entry: " + product + " — ₹" + price +
        " (source: " + source + "). This entry is local only and has not been verified.";
    });
  }
});
