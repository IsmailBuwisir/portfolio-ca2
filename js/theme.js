// Set the colour scheme before loading CSS so the first paint matches the preference.
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let preference;
try {
  preference = localStorage.getItem("portfolio-theme");
} catch {
  /* Private browsing can block storage. */
}

function applyTheme() {
  const dark = preference ? preference === "dark" : systemTheme.matches;
  document.documentElement.dataset.bsTheme = dark ? "dark" : "light";
  const button = document.querySelector("#theme");
  if (button) {
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}
applyTheme();
systemTheme.addEventListener("change", applyTheme);
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.querySelector("#theme").addEventListener("click", () => {
    preference =
      document.documentElement.dataset.bsTheme === "light" ? "dark" : "light";
    applyTheme();
    try {
      localStorage.setItem("portfolio-theme", preference);
    } catch {
      /* The current page still works. */
    }
  });
});
