"use strict";

// Preserve links to the project sections of the former single-page portfolio.
if (/(^|\/)index\.html$/.test(location.pathname) || location.pathname.endsWith("/")) {
  const oldProjects = {
    "#flamingo": "flamingo.html",
    "#costume": "costume.html",
    "#payload": "payload.html"
  };
  const redirect = oldProjects[location.hash.toLowerCase()];
  if (redirect) location.replace(new URL(redirect, location.href).href);
}

// Storage can be unavailable in private browsing or for local files.
const theme = document.getElementById("theme");
let dark = true;
try {
  dark = localStorage.getItem("portfolio-theme") !== "light";
} catch {}
function applyTheme() {
  document.documentElement.classList.toggle("dark", dark);
  if (!theme) return;
  theme.setAttribute("aria-pressed", String(dark));
  theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  theme.textContent = dark ? "☀" : "☾";
}
applyTheme();
if (theme) {
  theme.addEventListener("click", () => {
    dark = !dark;
    applyTheme();
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {}
  });
}

// Only image links inside figures open the viewer. Other links retain their
// normal behavior, including links to the costume control demo.
const imageLinks = [...document.querySelectorAll("figure a[href]")].filter((link) => {
  const img = link.querySelector("img");
  return img && link.href === img.src;
});

if (imageLinks.length) {
  const zoom = document.createElement("dialog");
  zoom.id = "zoom";
  zoom.setAttribute("aria-label", "Image viewer");
  zoom.innerHTML = `
    <button type="button" class="zoom-close" aria-label="Close image viewer">×</button>
    <img alt="">
    <div class="zoom-controls">
      <button type="button" class="zoom-prev" aria-label="Previous image">←</button>
      <span class="zoom-count" aria-live="polite"></span>
      <button type="button" class="zoom-next" aria-label="Next image">→</button>
    </div>`;
  document.body.append(zoom);
  const zoomImg = zoom.querySelector("img");
  const previous = zoom.querySelector(".zoom-prev");
  const next = zoom.querySelector(".zoom-next");
  const count = zoom.querySelector(".zoom-count");
  let index = 0;
  let opener = null;

  function showImage(i) {
    index = (i + imageLinks.length) % imageLinks.length;
    const link = imageLinks[index];
    zoomImg.src = link.href;
    zoomImg.alt = link.querySelector("img").alt;
    count.textContent = `${index + 1} / ${imageLinks.length}`;
    previous.hidden = next.hidden = imageLinks.length < 2;
  }

  imageLinks.forEach((link, i) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof zoom.showModal !== "function") return;
      event.preventDefault();
      opener = link;
      showImage(i);
      zoom.showModal();
    });
  });
  zoom.querySelector(".zoom-close").addEventListener("click", () => zoom.close());
  previous.addEventListener("click", () => showImage(index - 1));
  next.addEventListener("click", () => showImage(index + 1));
  zoom.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showImage(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  zoom.addEventListener("click", (event) => {
    if (event.target === zoom) {
      const bounds = zoom.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) zoom.close();
    }
  });
  zoom.addEventListener("close", () => {
    zoomImg.removeAttribute("src");
    if (opener) opener.focus();
  });
}
