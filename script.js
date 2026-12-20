// ===== EDIT THIS DATA =====
// Dates use "YYYY-MM". end: null means ongoing. isCurrent: true shows the "Current" tag
// and moves the company to the top. TODO: confirm the Vagaro start / Bigscal end dates.
const CHENIERE = "Cheniere Energy (US)";
const ROOMMATIK = "RoomMatik (Spain)";
const companies = [
  {
    id: "vagaro",
    name: "Vagaro Inc",
    title: "Full Stack Software Engineer",
    start: "2026-10",
    end: null,
    isCurrent: true,
    location: "Ahmedabad Gujarat, India",
    highlights: [
      "Developing and maintaining scalable .NET APIs for Vagaro Pro, an appointment booking and business management platform.",
      "Working across backend services and React-based frontend modules to deliver new features and improve application functionality.",
      "Managing API development, integrations, bug fixes, and enhancements across core business workflows.",
      "Contributing to key modules including Customer Management, Calendar, Online & In-House Booking, Login, MySite, and My Account.",
      "Working on business features such as Vagaro Connect, Vera Agents, and Fill My Books settings and daily deal management.",
    ],
  },
  {
    id: "bigscal",
    name: "Bigscal Technologies Pvt. Ltd.",
    title: "Software Engineer",
    start: "2023-01",
    end: "2026-10",
    isCurrent: false,
    location: "India",
    highlights: [
      "Built scalable .NET Core APIs for international clients, following SOLID principles and clean coding practices.",
      "Integrated Azure Functions, Azure SQL Database, Service Bus and Storage.",
      "Implemented authentication and authorization to protect sensitive data.",
      "Designed and tuned MS SQL and MySQL databases for integrity and availability.",
      "Mentored junior developers and ran knowledge-sharing sessions.",
    ],
  },
];

const projects = [
  {
    company: "vagaro",
    title: "Vagaro Pro – Salon & Business Management Platform",
    client: "Vagaro",
    type: "Product Development",
    start: "2026-10",
    end: null,
    tech: [".NET", "C#", "React", "REST APIs", "SQL Server"],
    description:
      "A comprehensive business management platform for salons, spas, and wellness professionals, providing appointment scheduling, online booking, customer management, calendar operations, and business automation.",
    achievements: [
      "Developing and maintaining backend APIs using .NET to support core product functionality.",
      "Working on customer management, appointment scheduling, and online and in-house booking workflows.",
      "Contributing to React-based frontend modules and integrating them with backend APIs.",
      "Enhancing calendar management, authentication, and customer-facing application features.",
      "Implementing new requirements, resolving application issues, and improving existing product functionality.",
    ],
  },
  {
    company: "bigscal",
    title: "Cheniere Capacity Loss Evaluation and Reporting",
    client: CHENIERE,
    type: "Offshore development",
    start: "2025-09",
    end: "2026-10",
    tech: [".NET Core", "MySQL", "PI System", "Denodo", "Maximo"],
    description:
      "Analytics application for a Fortune 500 energy company that integrates PI, Denodo and Maximo to track capacity loss and performance across facilities.",
    achievements: [
      "Built a .NET Core backend that connects PI, Denodo and Maximo.",
      "Created a data pipeline that turns multi-source data into one consistent format.",
      "Developed calculations for capacity loss, achievement percentages and efficiency across facilities and production trains.",
      "Gave business users near real-time visibility into operations.",
      "Optimized SQL queries to handle large volumes of historical data.",
    ],
  },
  {
    company: "bigscal",
    title: "Custom Identity Provider (SSO)",
    client: "BeFree",
    type: "Enterprise authentication",
    start: "2025-06",
    end: "2025-09",
    tech: [".NET Core", "React.js", "OAuth 2.0", "SAML", "OpenID Connect"],
    description:
      "Designed and built a Single Sign-On identity provider comparable to enterprise offerings.",
    achievements: [
      "Built the full stack: React.js frontend and .NET Core backend.",
      "Implemented SAML, OAuth 2.0 and OpenID Connect.",
      "Designed a multi-tenant architecture with isolated data per organization.",
      "Added configurable two-factor authentication to the SSO flow.",
      "Applied token-based authentication and encryption.",
    ],
  },
  {
    company: "bigscal",
    title: "Kiosk Management and Auto-Update System",
    client: ROOMMATIK,
    type: "Offshore development",
    start: "2025-03",
    end: "2025-06",
    tech: [".NET WinForms", "Desktop"],
    description:
      "Desktop application suite for managing and updating distributed kiosk machines across deployment environments.",
    achievements: [
      "Built an updater supporting IIS, Node.js and executable deployments.",
      "Reduced manual intervention by 95% with automated updates.",
      "Created an admin portal to control the kiosk network centrally.",
      "Added rollback handling for a 99.9% update success rate.",
    ],
  },
  {
    company: "bigscal",
    title: "Traveler Registration Form Management",
    client: ROOMMATIK,
    type: "Offshore development",
    start: "2025-01",
    end: "2025-03",
    tech: [".NET Core Web API"],
    description:
      "Web API that automates Spain's legal traveler-registration requirements for hospitality and car rental businesses.",
    achievements: [
      "Automated real-time generation and transmission of registration forms.",
      "Built an event-driven flow for reservation, cancellation and check-in events.",
      "Implemented PDF generation with digital signing.",
      "Stored signed forms securely for the legally required 3 years.",
      "Designed for high-volume concurrent requests from many establishments.",
    ],
  },
  {
    company: "bigscal",
    title: "Contract Management System",
    client: CHENIERE,
    type: "Offshore development",
    start: "2024-06",
    end: "2025-01",
    tech: [".NET Framework 4.5.1", ".NET Core 8", "Azure DevOps"],
    description:
      "Contract management system for multi-million dollar cargo and commodity contracts at a Fortune 500 energy company.",
    achievements: [
      "Supported both third-party integrated and native contracts.",
      "Synced data with external cargo systems, cutting manual entry by 80%.",
      "Built automated reminders that improved adherence by 90%.",
      "Migrated from .NET Framework 4.5.1 to .NET Core 8 for 50% better performance.",
      "Set up Azure DevOps CI/CD, reducing deployments from hours to minutes.",
    ],
  },
  {
    company: "bigscal",
    title: "GIFT City Power Management System",
    client: "Gujarat International Finance Tec-City (GIFT City)",
    type: "Government project",
    start: "2023-06",
    end: "2026-10",
    tech: [".NET Core", "MySQL", "Payment Gateway", "SMS Integration"],
    description:
      "Power management platform for India's premier financial hub, streamlining electricity services for businesses and residents.",
    achievements: [
      "Merged several microservices into a single API.",
      "Cut processing time by 40% with multi-document submission.",
      "Automated billing with email and SMS notifications.",
      "Integrated a payment gateway, raising collection efficiency by 35%.",
      "Implemented role-based access for multiple user hierarchies.",
      "Automated PDF generation for technical sanctions, monthly bills and demand estimates.",
    ],
  },
];
// ===== END DATA =====

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[c],
  );
const parse = (s) => {
  const [y, m] = s.split("-").map(Number);
  return { y, m };
};
const fmt = (s) => {
  if (!s) return "Present";
  const d = parse(s);
  return `${MONTHS[d.m - 1]} ${d.y}`;
};
const range = (a, b) => `${fmt(a)} \u2013 ${fmt(b)}`;

function monthsBetween(a, b) {
  const s = parse(a),
    now = new Date();
  const e = b ? parse(b) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  return Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
}
function duration(a, b) {
  const t = monthsBetween(a, b),
    y = Math.floor(t / 12),
    m = t % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`]
    .filter(Boolean)
    .join(" ");
}

function renderProject(p) {
  return `<details>
    <summary>
      <span class="p-title">${esc(p.title)}</span>
      <span class="p-meta">${esc(p.client)} &middot; ${esc(range(p.start, p.end))}</span>
    </summary>
    <div class="p-body">
      <p>${esc(p.description)}</p>
      <ul>${p.achievements.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      <div class="tags">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
  </details>`;
}

function renderExperience() {
  const el = document.getElementById("experienceContainer");
  if (!el) return;
  const sorted = [...companies].sort(
    (a, b) =>
      Number(b.isCurrent) - Number(a.isCurrent) ||
      b.start.localeCompare(a.start),
  );
  el.innerHTML = sorted
    .map((c) => {
      const list = projects
        .filter((p) => p.company === c.id)
        .sort((a, b) => b.start.localeCompare(a.start));
      return `<article class="company">
      <div class="company-top">
        <h3>${esc(c.name)}${c.isCurrent ? '<span class="pill">Current</span>' : ""}</h3>
        <span class="dates">${esc(range(c.start, c.isCurrent ? null : c.end))} &middot; ${esc(duration(c.start, c.isCurrent ? null : c.end))}</span>
      </div>
      <p class="title">${esc(c.title)}${c.location ? `, ${esc(c.location)}` : ""}</p>
      ${c.highlights.length ? `<ul>${c.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      ${list.length ? `<div class="projects"><h4>Projects (${list.length})</h4>${list.map(renderProject).join("")}</div>` : ""}
    </article>`;
    })
    .join("");
}

function experienceYears() {
  const first = companies.map((c) => c.start).sort()[0];
  const years = Math.floor(monthsBetween(first, null) / 6) / 2; // nearest half year, rounded down
  return `${years}+`;
}

function highlightNav() {
  const links = [...document.querySelectorAll(".rail nav a")];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(
        (e) =>
          e.isIntersecting &&
          links.forEach((l) =>
            l.classList.toggle(
              "on",
              l.getAttribute("href") === `#${e.target.id}`,
            ),
          ),
      );
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  links.forEach((l) => {
    const s = document.querySelector(l.getAttribute("href"));
    s && io.observe(s);
  });
}

function renderLocation() {
  const current = companies.find((c) => c.isCurrent);
  const loc = current && current.location ? current.location.trim() : "";
  const row = document.getElementById("contactLocation");
  if (!row) return;
  row.hidden = !loc;
  if (loc) document.getElementById("locationText").textContent = loc;
}

renderExperience();
renderLocation();
document.getElementById("experienceYears").textContent = experienceYears();
document.getElementById("year").textContent = new Date().getFullYear();
highlightNav();
