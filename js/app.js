function openAddExpense() {
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("addExpenseScreen").classList.remove("hidden");
}

function selectCategory(element) {
  const categories = document.querySelectorAll(".category");
  categories.forEach(cat => cat.classList.remove("selected"));
  element.classList.add("selected");
}

function saveExpense() {
  document.getElementById("addExpenseScreen").classList.add("hidden");
  document.getElementById("homeScreen").classList.remove("hidden");

  // Animate progress bar to simulate budget update
  const progress = document.getElementById("progressFill");
  progress.style.width = "55%";
}
