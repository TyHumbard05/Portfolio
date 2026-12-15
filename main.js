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

const preview = document.querySelector(".project-preview");
const previewOptions = preview.querySelector(".preview-options");
const previewButtons = previewOptions.querySelectorAll("button");
const previewLink = preview.querySelector(".preview-link");
const previewStage = preview.querySelector(".preview-stage");
const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");

function showProject(button) {
  const project = button.dataset.project;
  preview.dataset.preview = project;
  previewButtons.forEach((option) => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  previewLink.setAttribute("href", `#${project}`);
  previewLink.setAttribute("aria-label", `View ${button.textContent} project`);
}

previewButtons.forEach((button) => {
  button.addEventListener("click", () => showProject(button));
  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") showProject(button);
  });
});
previewOptions.hidden = false;

previewStage.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || !allowMotion.matches) return;

  const { left, top, width, height } = previewStage.getBoundingClientRect();
  const x = (event.clientX - left) / width;
  const y = (event.clientY - top) / height;
  previewStage.style.setProperty("--preview-x", `${(x - 0.5) * 12}px`);
  previewStage.style.setProperty("--preview-y", `${(y - 0.5) * 10}px`);
  previewStage.style.setProperty("--spot-x", `${x * 100}%`);
  previewStage.style.setProperty("--spot-y", `${y * 100}%`);
  previewStage.setAttribute("data-tracking", "");
});

previewStage.addEventListener("pointerleave", () => {
  previewStage.removeAttribute("data-tracking");
  previewStage.style.removeProperty("--preview-x");
  previewStage.style.removeProperty("--preview-y");
});
