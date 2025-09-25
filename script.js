let count = 0;

const countEl = document.getElementById("count");
const messageEl = document.getElementById("message");
const counterBox = document.getElementById("counter-box");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  // Animate number pop
  countEl.classList.remove("pop");
  void countEl.offsetWidth; // trigger reflow
  countEl.classList.add("pop");

  countEl.textContent = count;

  // Message
  if (count < 0) {
    messageEl.textContent = "⚠️ Low Count";
    messageEl.style.color = "#dc3545";
    counterBox.className = "counter-box counter-low";
  } else if (count > 10) {
    messageEl.textContent = "🔥 High Count";
    messageEl.style.color = "#ff9800";
    counterBox.className = "counter-box counter-high";
  } else {
    messageEl.textContent = "";
    counterBox.className = "counter-box counter-normal";
  }
}

// Event listeners
incrementBtn.addEventListener("click", () => { count++; updateDisplay(); });
decrementBtn.addEventListener("click", () => { count--; updateDisplay(); });
resetBtn.addEventListener("click", () => { count = 0; updateDisplay(); });

// Initial display
updateDisplay();
