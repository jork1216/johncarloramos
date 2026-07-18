import { projects, skills, timeline, certifications } from "./data.js";

const projectGrid = document.querySelector("[data-projects]");
const skillsList = document.querySelector("[data-skills]");
const timelineList = document.querySelector("[data-timeline]");
const header = document.querySelector("[data-header]");
const contactForm = document.querySelector("[data-contact-form]");
const toast = document.querySelector("[data-toast]");
const year = document.querySelector("[data-year]");

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <a class="project-card" href="${project.link}" aria-label="Open ${project.title} PDF ">
          ${
            project.image
              ? `<div class="project-image-viewer" data-drag-scroll>
                  <img class="project-image" src="${project.image}" alt="${project.title}" draggable="false" />
                </div>`
              : `<div class="project-placeholder">Placeholder</div>`
          }
          <div class="project-card-content">
            <div class="project-card-header">
              <h3>${project.title}</h3>
            </div>
            <p>${project.description}</p>
            <span class="tag">${project.category}</span>
            <span class="project-card-action" aria-hidden="true">
              View PDF
              <i data-lucide="arrow-up-right"></i>
            </span>
          </div>
        </a>
      `
    )
    .join("");
}

//remove dragging
projectGrid.addEventListener("dragstart", (event) => {
  event.preventDefault();
});

function enableDragScroll() {
  document.querySelectorAll("[data-drag-scroll]").forEach((viewer) => {
    let isDragging = false;
    let didDrag = false;
    let startX = 0;
    let startScrollLeft = 0;

    viewer.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || viewer.scrollWidth <= viewer.clientWidth) {
        return;
      }

      isDragging = true;
      didDrag = false;
      startX = event.clientX;
      startScrollLeft = viewer.scrollLeft;
      viewer.classList.add("dragging");
      viewer.setPointerCapture(event.pointerId);
    });

    viewer.addEventListener("pointermove", (event) => {
      if (!isDragging) {
        return;
      }

      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) > 4) {
        didDrag = true;
      }

      viewer.scrollLeft = startScrollLeft - deltaX;
    });

    viewer.addEventListener("pointerup", (event) => {
      if (!isDragging) {
        return;
      }

      isDragging = false;
      viewer.classList.remove("dragging");
      if (viewer.hasPointerCapture(event.pointerId)) {
        viewer.releasePointerCapture(event.pointerId);
      }
    });

    viewer.addEventListener("pointercancel", () => {
      isDragging = false;
      viewer.classList.remove("dragging");
    });

    viewer.addEventListener("click", (event) => {
      if (didDrag) {
        event.preventDefault();
        didDrag = false;
      }
    });
  });
}

function renderSkills() {
  skillsList.innerHTML = skills.map((skill) => `<span class="skill-pill">${skill}</span>`).join("");
}

function renderTimeline() {
  timelineList.innerHTML = timeline
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-year">${item.year}</span>
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCertifications() {
  const container = document.querySelector("[data-certifications]");
  if (!container) return;

  container.innerHTML = certifications
    .map(
      (cert) => `
      <a class="badge-card" href="${cert.url || "#"}" target="_blank" rel="noopener">
        <img src="${cert.logo}" alt="${cert.issuer} logo" />
        <h3>${cert.name}</h3>
        <span>${cert.issuer} · ${cert.year}</span>
      </a>
    `
    )
    .join("");
}


function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateActiveNav() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const current = sections.reverse().find((section) => section.offsetTop <= window.scrollY + 120);
  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
  });
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

renderProjects();
enableDragScroll();
renderSkills();
renderTimeline();
renderCertifications();
year.textContent = new Date().getFullYear();

refreshIcons();
updateActiveNav();

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  showToast("Message saved as a mock submission.");
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
  updateActiveNav();
});
