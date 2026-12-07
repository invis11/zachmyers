// Mobile menu toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("open");
    });
  });
}

// Skill filter chips
const filterButtons = document.querySelectorAll("[data-skill-filter]");
const skillItems = document.querySelectorAll(".skill-tag");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-skill-filter");

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    skillItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      const show = filter === "all" || filter === category;
      item.classList.toggle("hidden", !show);
    });
  });
});

// Interactive MIS Role Explorer
const roleData = {
  analyst: {
    title: "Data / Business Intelligence Analyst Alignment",
    summary: "Focuses on querying structured data, cleaning datasets, and turning metrics into clear executive dashboards.",
    highlights: [
      "Core toolkit: SQL, Excel, Python, Tableau/Power BI",
      "Key deliverable: Accurate KPI reporting and trend diagnostics"
    ]
  },
  pm: {
    title: "Technical / Business Analyst Alignment",
    summary: "Bridges stakeholder requirements and technical implementation through clear workflows, documentation, and testing.",
    highlights: [
      "Core toolkit: Process mapping, requirements gathering, Agile/project tracking",
      "Key deliverable: Well-scoped solutions that solve real operational bottlenecks"
    ]
  },
  consultant: {
    title: "IT / Digital Consultant Alignment",
    summary: "Evaluates organizational needs, recommends practical technology upgrades, and guides adoption.",
    highlights: [
      "Core toolkit: Problem framing, stakeholder communication, modern web & cloud literacy",
      "Key deliverable: Actionable recommendations backed by evidence"
    ]
  }
};

const roleButtons = document.querySelectorAll(".role-btn");
const roleOutput = document.querySelector("#role-output");

function renderRole(roleKey) {
  const info = roleData[roleKey];
  if (!info || !roleOutput) return;

  roleOutput.innerHTML = `
    <h3>${info.title}</h3>
    <p>${info.summary}</p>
    <ul>
      ${info.highlights.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

roleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const roleKey = btn.getAttribute("data-role");
    roleButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRole(roleKey);
  });
});

renderRole("analyst");

// Footer year
const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}