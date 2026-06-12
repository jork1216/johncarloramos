const projects = [
  {
    title: "Smart Lead Routing System",
    category: "CRM Automation",
    description: "A mock intake workflow that scores leads, assigns owners, updates the CRM, and sends tailored follow-ups.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    link: "#"
  },
  {
    title: "AI Support Triage Desk",
    category: "Helpdesk AI",
    description: "A sample helpdesk workflow that summarizes tickets, detects urgency, tags categories, and drafts replies.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80",
    link: "#"
  },
  {
    title: "Weekly KPI Report Bot",
    category: "Data Workflow",
    description: "A reporting automation that collects spreadsheet data, writes plain-language summaries, and emails updates.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    link: "#"
  }
];

const skills = [
  "n8n",
  "Google Script",
  "OpenAI API",
  "Chatbots",
  "Webhooks",
  "Google Sheets",
  "JavaScript",
  "HTML / CSS"
];

const timeline = [
  {
    year: "2026",
    title: "Software Developer",
    description: "Built simple websites, scripts, and web tools using HTML, CSS, JavaScript, and workflow integrations."
  },
  {
    year: "2025",
    title: "Short-Form Video Editor",
    description: "Edited short videos for social platforms, organized content assets, and prepared captions and versions."
  },
  {
    year: "2025",
    title: "Bookkeeper Assistant",
    description: "Supported bookkeeping tasks such as organizing records, tracking transactions, and preparing summaries."
  }
];

const projectGrid = document.querySelector("[data-projects]");
const skillsList = document.querySelector("[data-skills]");
const timelineList = document.querySelector("[data-timeline]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const toast = document.querySelector("[data-toast]");
const year = document.querySelector("[data-year]");

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <img src="${project.image}" alt="${project.title} placeholder project image">
          <div class="project-card-content">
            <div class="project-card-header">
              <h3>${project.title}</h3>
              <span class="tag">${project.category}</span>
            </div>
            <p>${project.description}</p>
            <a href="${project.link}" aria-label="View ${project.title}">
              View case study
              <i data-lucide="arrow-up-right"></i>
            </a>
          </div>
        </article>
      `
    )
    .join("");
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

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  const isDark = theme === "dark";
  themeToggle.innerHTML = `
    <i data-lucide="${isDark ? "moon" : "sun"}"></i>
    <span>${isDark ? "Dark" : "Light"}</span>
  `;
  refreshIcons();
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
renderSkills();
renderTimeline();
year.textContent = new Date().getFullYear();

refreshIcons();
setTheme(localStorage.getItem("portfolio-theme") || "light");
updateActiveNav();

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", nav.classList.contains("open"));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  showToast("Message saved as a mock submission.");
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
  updateActiveNav();
});
