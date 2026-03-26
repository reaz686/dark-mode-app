// Get button element
const toggleBtn = document.getElementById("toggleBtn");

// Load saved theme from localStorage (if exists)
const savedTheme = localStorage.getItem("theme");

// Apply saved theme on page load
if (savedTheme) {
  document.body.classList.add(savedTheme);
} else {
  document.body.classList.add("light"); // default theme
}

// Toggle theme on button click
toggleBtn.addEventListener("click", () => {
  // Toggle between dark and light classes
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  // Save current theme in localStorage
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});