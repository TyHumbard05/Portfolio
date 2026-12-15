const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const compactNav = window.matchMedia("(max-width: 720px)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navLinks.hidden = compactNav.matches && !open;
}

function syncNavigation() {
  menuButton.hidden = !compactNav.matches;
  setMenu(false);
}

syncNavigation();
compactNav.addEventListener("change", syncNavigation);

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});

navLinks.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !compactNav.matches) return;

  setMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  section.setAttribute("tabindex", "-1");
  section.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
