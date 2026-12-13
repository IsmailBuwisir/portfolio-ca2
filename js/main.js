const navigation = document.querySelector("#navigation");
const toggle = document.querySelector(".navbar-toggler");
const links = [...navigation.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main section")];
const bar = document.querySelector(".reading");

function updateScroll() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform =
    "scaleX(" + Math.max(0, Math.min(1, scrollY / (distance || 1))) + ")";
  const section = sections
    .filter((item) => item.getBoundingClientRect().top <= 130)
    .pop();
  const current = section?.id;
  for (const link of links) {
    if (link.hash === "#" + current)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
window.addEventListener("load", updateScroll);
new ResizeObserver(updateScroll).observe(document.body);
updateScroll();

function closeMenu() {
  bootstrap.Collapse.getInstance(navigation)?.hide();
}
document.querySelector("nav").addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !navigation.classList.contains("show")) return;
  // Wait for the collapsed header to regain its height before following the anchor.
  event.preventDefault();
  navigation.addEventListener(
    "hidden.bs.collapse",
    () => {
      const target = document.querySelector(link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      location.hash = link.hash;
      target.scrollIntoView();
    },
    { once: true },
  );
  closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("show")) {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("header")) closeMenu();
});
document.querySelector("#top").addEventListener("click", () => {
  document.querySelector("#home").focus({ preventScroll: true });
  location.hash = "home";
  window.scrollTo(0, 0);
});
for (const button of document.querySelectorAll(".copy")) {
  button.addEventListener("click", async () => {
    const feedback = button
      .closest(".contacts")
      .querySelector('[role="status"]');
    const address = button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(address.textContent);
      feedback.textContent = "Email address copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Email selected. Use your device’s Copy command.";
    }
  });
}
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("enter");
        observer.unobserve(entry.target);
      }
    }
  });
  for (const heading of document.querySelectorAll("section h2"))
    observer.observe(heading);
}
