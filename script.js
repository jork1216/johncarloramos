const projects = [
  {
    title: "Flower Shop Messenger Ordering Automation",
    category: "Messenger Automation",
    description: "Built a Messenger assistant for a flower shop Facebook Page to make customer inquiries easier to manage. Customers can view the catalog, start an order, or request staff assistance through simple buttons. The system helps the business respond faster, organize customer requests, and avoid the bot interrupting when staff takes over.",
    image: "images/FlowerShop PH Chatbot Workflow.png",
    link: "#"
  },
  {
    title: "AI Support Triage Desk",
    category: "Helpdesk AI",
    description: "A sample helpdesk workflow that summarizes tickets, detects urgency, tags categories, and drafts replies.",
    link: "#"
  },
  {
    title: "Weekly KPI Report Bot",
    category: "Data Workflow",
    description: "A reporting automation that collects spreadsheet data, writes plain-language summaries, and emails updates.",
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
const header = document.querySelector("[data-header]");
const contactForm = document.querySelector("[data-contact-form]");
const toast = document.querySelector("[data-toast]");
const year = document.querySelector("[data-year]");

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          ${
            project.image
              ? `<img class="project-image" src="${project.image}" alt="${project.title}" />`
              : `<div class="project-placeholder">Placeholder</div>`
          }
          <div class="project-card-content">
            <div class="project-card-header">
              <h3>${project.title}</h3>
            </div>
            <p>${project.description}</p>
            <span class="tag">${project.category}</span>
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
