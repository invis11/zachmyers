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

// EDIT: Customize the content shown for each focus-area button in the explorer
const roleData = {
  marketing: {
    title: "Marketing & Outreach Alignment",
    summary: "Combines brand representation, audience engagement, and campus/community outreach to connect organizations with prospective audiences.",
    highlights: [
      "Experience: Baylor Experience and Admissions Representative (May 2025 – Present)",
      "Strengths: Campus tours, visit coordination, public engagement, and clear messaging"
    ]
  },
  strategy: {
    title: "Business & Strategy Alignment",
    summary: "Applies market research, competitive analysis, and cross-cultural business perspective to evaluate opportunities and positioning.",
    highlights: [
      "Experience: PPHB Summer Intern (May/June 2026) & Baylor European Business Seminar (June/July 2026)",
      "Strengths: Market/competitive research, CIM review, and global business analysis"
    ]
  },
  leadership: {
    title: "Leadership & Client Relations Alignment",
    summary: "Built on structured leadership, collaborative teamwork, and clear communication across diverse groups and stakeholders.",
    highlights: [
      "Experience & Honors: Eagle Scout, Baylor Golden Wave Band & Drumline, Alpha Lambda Delta, Baylor Cru, Christian Business Leaders",
      "Strengths: Client presentations, logistics coordination, and relationship building"
    ]
  }
};

const roleButtons = document.querySelectorAll(".role-btn");
const roleOutput = document.querySelector("#role-output");
const defaultRole = document.querySelector(".role-btn.active")?.getAttribute("data-role") || "marketing";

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

renderRole(defaultRole);

// Footer year
const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}