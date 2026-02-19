const toggle = document.getElementById("theme-toggle");
const body = document.body;
/* Load saved theme */
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  toggle.textContent = "☀️";
}
/* Toggle theme */
toggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  toggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
  /* Re-init AOS to prevent glitches */
  if (window.AOS) {
    AOS.refreshHard();
  }
});
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("nav-active");
});
// random letter ayega front page par open krte hi 
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const glitchText = document.getElementById("glitch-text");

let iteration = 0;
function randomTextEffect() {
  let interval = setInterval(() => {
    glitchText.innerText = glitchText.innerText
      .split("")
      .map((letter, index) => {
        if (index < iteration) {
          return glitchText.dataset.value[index];
        }
        return letters[Math.floor(Math.random() * 26)];
      })
      .join("");
    if (iteration >= glitchText.dataset.value.length) {
      clearInterval(interval);
    }

    iteration += 1 / 2;
  }, 60);
}
// Run when page loads
window.addEventListener("load", randomTextEffect);
