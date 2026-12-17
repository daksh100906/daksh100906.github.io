// Light / dark mode toggle
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function setTheme(theme, save) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "☀️" : "🌙";
  toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#121110" : "#FAF8F8";
  if (save) { try { localStorage.setItem("theme", theme); } catch (e) {} }
}
setTheme(root.getAttribute("data-theme") || "light", false);
toggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

// Rotating hero line
const phrases = [
  "build sensor-based systems.",
  "turn hand gestures into speech.",
  "write Java Spring Boot apps.",
  "debug circuits at 2 a.m.",
  "play cricket way too seriously."
];
const el = document.getElementById("rotate");
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  el.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); }
  else if (c > 0) c--;
  else { deleting = false; p = (p + 1) % phrases.length; }
  setTimeout(type, deleting ? 35 : 70);
}
type();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// "Where to next?" tabs
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab, .panel").forEach(x => x.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();