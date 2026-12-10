// Load About and Skills content, then render it with accessible fallbacks.
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('teo-email').href = "mailto:" + window.APP_CONFIG.TEOEMAIL;
  document.getElementById('teo-email').text = window.APP_CONFIG.TEOEMAIL;
  document.getElementById('teo-linkedin').href = window.APP_CONFIG.TEOLINKEDIN;
  document.getElementById('prj01-link').href = window.APP_CONFIG.PRJ01;
  document.getElementById('prj02-link').href = window.APP_CONFIG.PRJ02;

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const aboutText = document.querySelector("#about-text");
  const skillsList = document.querySelector("#skills-list");
  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Keep mobile navigation keyboard and screen-reader friendly.
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  async function loadTextFile(path) {
    try {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Could not load ${path}: ${response.status}`);
      }
      return await response.text();
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  loadTextFile("docs/teopicabout.txt").then((text) => {
    if (!aboutText) {
      return;
    }
    aboutText.textContent = text && text.trim()
      ? text.trim()
      : "Info loading ...";
  });

  loadTextFile("docs/teoskills.txt").then((text) => {
    if (!skillsList) {
      return;
    }

    if (!text || !text.trim()) {
      skillsList.replaceChildren();
      const fallback = document.createElement("li");
      fallback.textContent = "Stack loading ...";
      skillsList.append(fallback);
      return;
    }

    const skillLines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    skillsList.replaceChildren();
    skillLines.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = skill;
      skillsList.append(item);
    });
  });
});
