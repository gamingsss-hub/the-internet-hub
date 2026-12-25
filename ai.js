
// VYRO AI PAGE INTERACTIONS

const filters = document.querySelectorAll(".filter");
const toolCards = document.querySelectorAll(".tool-card");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;

    toolCards.forEach(card => {
      card.style.display =
        selected === "all" || card.dataset.category === selected
          ? "block"
          : "none";
    });
  });
});

// Prompt copy feature
const copyButtons = document.querySelectorAll(".copy-btn");
const copyStatus = document.getElementById("copyStatus");

copyButtons.forEach(button => {
  button.addEventListener("click", async () => {
    const prompt = button.parentElement.querySelector(".prompt-text").innerText;

    try {
      await navigator.clipboard.writeText(prompt);
      button.textContent = "COPIED ✓";
      copyStatus.textContent = "Prompt copied successfully.";

      setTimeout(() => {
        button.textContent = "COPY PROMPT ↗";
      }, 1800);
    } catch (error) {
      copyStatus.textContent = "Copy unavailable. Please select and copy the prompt manually.";
    }
  });
});
