// Scroll reveal observer matching editorial proposal transitions
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll("[data-r]").forEach((el) => revealObserver.observe(el));

// Live illustrative revenue math preview (24 monthly buyers at 3% of 800 visitors)
const avgInput = document.getElementById("avgSaleInput");
const calcTotal = document.getElementById("calcTotal");
if (avgInput && calcTotal) {
  const updateMath = () => {
    const val = Math.max(0, Number(avgInput.value) || 0);
    const total = val * 24;
    calcTotal.textContent = "$" + total.toLocaleString("en-US");
  };
  avgInput.addEventListener("input", updateMath);
  updateMath();
}

// Print / Save PDF triggers
["printBtn", "printBtnBottom"].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener("click", () => window.print());
  }
});
