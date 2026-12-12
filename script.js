/* ==========================================================================
   HARI PORTFOLIO CONFIGURATION
   Palette: #0B0F14 (Midnight) | #F4FFF6 (Mint-White) | #C0FF3E (Electric Lime) | #4361EE (Cobalt)
   ========================================================================== */

const CONFIG = {
  emailAddress: "your.email@example.com",
  email: "mailto:your.email@example.com",
  github: "https://github.com/harikarantech",
  linkedin: "https://www.linkedin.com/in/harikaran-sde/"
};

const SKILLS = {
  "Languages": ["C", "C++", "Java", "Python", "JavaScript (ES6+)"],
  "Frontend": ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  "Backend & APIs": ["Node.js", "Express.js", "FastAPI", "REST Architecture"],
  "Databases": ["PostgreSQL", "MongoDB", "MySQL"],
  "AI & Machine Learning": ["PyTorch", "Deep Learning", "Computer Vision", "Applied ML"],
  "Developer Tooling": ["Git", "GitHub", "VS Code", "Linux / CLI"]
};

/* Per project:
   - img: Optional path to a 16:10 screenshot (e.g., "assets/helyara.webp").
          Leave empty ("") to display the bespoke architectural telemetry preview.
   - gh:  GitHub repository URL (falls back to CONFIG.github if empty).
   - live: Live deployment URL (optional). */
const PROJECTS = [
  {
    id: "helyara-ai",
    t: "Helyara AI",
    k: "Healthcare · Full-Stack AI",
    d: "An AI-assisted clinical coordination platform connecting doctors and patients with intelligent symptom intake and unified care workflows.",
    s: ["React", "Node.js", "Python", "MongoDB"],
    img: "",
    gh: "",
    live: "",
    preview: {
      tag: "CLINICAL TRIAGE ENGINE",
      metric: "PATIENT-DOCTOR ROUTING",
      badge: "ACTIVE PIPELINE",
      footerLeft: "NODE + PYTHON INFERENCE",
      footerRight: "MONGODB ATLAS",
      svg: `<svg class="pv-svg" viewBox="0 0 320 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 42H62L74 20L88 60L102 12L116 52L126 42H192L204 26L216 54L228 34L238 42H316" stroke="#C0FF3E" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="102" cy="12" r="3.8" fill="#4361EE" stroke="#F4FFF6" stroke-width="1"/>
        <circle cx="228" cy="34" r="3.5" fill="#C0FF3E"/>
        <line x1="0" y1="68" x2="320" y2="68" stroke="rgba(244,255,246,0.1)" stroke-dasharray="3 3"/>
      </svg>`
    },
    dossier: {
      problem: "Fragmented communication between patients and specialists delays triage and forces clinicians to manually synthesize unstructured intake notes.",
      architecture: "Decoupled React client communicating with a Node.js API gateway and Python AI inference service backed by MongoDB document records.",
      highlights: [
        "Structured symptom intake pipeline that summarizes patient context prior to consultation.",
        "Role-separated workflows for patients and physicians with real-time appointment state.",
        "Modular schema design supporting longitudinal visit notes and diagnostic attachments."
      ]
    }
  },
  {
    id: "retinopathy-ai",
    t: "Retinopathy AI",
    k: "Medical Imaging · Deep Learning",
    d: "Deep learning retinal fundus screening system designed to assist clinicians in early detection and severity grading of diabetic retinopathy.",
    s: ["Python", "PyTorch", "FastAPI", "Next.js"],
    img: "",
    gh: "",
    live: "",
    preview: {
      tag: "FUNDUS VISION MODEL",
      metric: "DR SEVERITY GRADING",
      badge: "PYTORCH · FASTAPI",
      footerLeft: "RETINAL SCAN ANALYSIS",
      footerRight: "STAGE 0–4 CLASSIFIER",
      svg: `<svg class="pv-svg" viewBox="0 0 320 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="160" cy="38" r="28" stroke="#4361EE" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="160" cy="38" r="17" stroke="rgba(244,255,246,0.32)" stroke-width="1"/>
        <circle cx="160" cy="38" r="5" fill="#C0FF3E"/>
        <path d="M114 38H132M188 38H206M160 4V16M160 60V72" stroke="#C0FF3E" stroke-width="1.3" stroke-linecap="round"/>
        <rect x="28" y="22" width="64" height="32" rx="4" stroke="rgba(67,97,238,0.45)" fill="rgba(67,97,238,0.08)"/>
        <path d="M36 44L48 32L58 40L72 28L84 36" stroke="#C0FF3E" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="228" y="22" width="64" height="32" rx="4" stroke="rgba(244,255,246,0.16)"/>
        <line x1="238" y1="33" x2="282" y2="33" stroke="#4361EE" stroke-width="2.2"/>
        <line x1="238" y1="43" x2="268" y2="43" stroke="rgba(244,255,246,0.28)" stroke-width="2"/>
      </svg>`
    },
    dossier: {
      problem: "Manual screening of retinal fundus photographs is resource-intensive, creating diagnostic bottlenecks in high-volume clinical settings.",
      architecture: "Next.js clinical upload interface paired with an asynchronous FastAPI inference backend running a PyTorch convolutional vision pipeline.",
      highlights: [
        "Automated fundus image preprocessing, normalization, and lesion feature extraction.",
        "Low-latency FastAPI inference endpoint returning confidence distributions across DR grades.",
        "Clean clinician review interface built for rapid image inspection and screening triage."
      ]
    }
  },
  {
    id: "letsfixup-ai",
    t: "LetsFixUp AI",
    k: "Civic Tech · Applied AI",
    d: "An AI-powered civic reporting platform that classifies public infrastructure complaints, prioritizes severity, and routes issues to resolution.",
    s: ["React", "FastAPI", "PostgreSQL"],
    img: "",
    gh: "",
    live: "",
    preview: {
      tag: "CIVIC ROUTING MESH",
      metric: "ISSUE CLASSIFICATION",
      badge: "POSTGRESQL · FASTAPI",
      footerLeft: "NLP TRIAGE & DEDUP",
      footerRight: "SLA TRACKING",
      svg: `<svg class="pv-svg" viewBox="0 0 320 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 56L88 26L156 46L224 18L296 38" stroke="#4361EE" stroke-width="1.5"/>
        <circle cx="88" cy="26" r="5" fill="#C0FF3E"/>
        <circle cx="156" cy="46" r="5" fill="#4361EE" stroke="#F4FFF6" stroke-width="1"/>
        <circle cx="224" cy="18" r="6" stroke="#C0FF3E" stroke-width="1.6" fill="#0B0F14"/>
        <circle cx="296" cy="38" r="4" fill="#C0FF3E"/>
        <rect x="20" y="14" width="44" height="14" rx="3" fill="rgba(67,97,238,0.18)" stroke="rgba(67,97,238,0.5)"/>
      </svg>`
    },
    dossier: {
      problem: "Municipal complaint portals suffer from duplicate submissions, vague categorization, and opaque status tracking for citizens.",
      architecture: "React citizen portal backed by FastAPI services and PostgreSQL relational tracking for geospatial ward routing and status lifecycles.",
      highlights: [
        "Automated issue categorization and urgency scoring from citizen descriptions.",
        "Structured lifecycle state machine from submission through departmental resolution.",
        "Relational PostgreSQL schema optimized for ward-level analytics and accountability."
      ]
    }
  },
  {
    id: "ai-health-connect",
    t: "AI Health Connect",
    k: "Healthcare · Full-Stack Web",
    d: "A digital specialist discovery and care-access platform enabling patients to search verified doctors, compare specialties, and schedule visits.",
    s: ["React", "Express.js", "MySQL"],
    img: "",
    gh: "",
    live: "",
    preview: {
      tag: "CARE DISCOVERY GRAPH",
      metric: "SPECIALIST MATCHING",
      badge: "REACT · EXPRESS · MYSQL",
      footerLeft: "RELATIONAL DIRECTORY",
      footerRight: "VERIFIED SCHEDULING",
      svg: `<svg class="pv-svg" viewBox="0 0 320 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="14" width="84" height="48" rx="6" stroke="rgba(244,255,246,0.18)" fill="rgba(244,255,246,0.02)"/>
        <circle cx="36" cy="30" r="6" fill="#4361EE"/>
        <line x1="48" y1="28" x2="90" y2="28" stroke="rgba(244,255,246,0.48)" stroke-width="2"/>
        <line x1="48" y1="35" x2="78" y2="35" stroke="rgba(244,255,246,0.2)" stroke-width="2"/>
        <line x1="28" y1="49" x2="92" y2="49" stroke="#C0FF3E" stroke-width="2"/>
        <rect x="118" y="14" width="84" height="48" rx="6" stroke="rgba(192,255,62,0.42)" fill="rgba(67,97,238,0.1)"/>
        <circle cx="136" cy="30" r="6" fill="#C0FF3E"/>
        <line x1="148" y1="28" x2="190" y2="28" stroke="#F4FFF6" stroke-width="2"/>
        <line x1="148" y1="35" x2="180" y2="35" stroke="rgba(244,255,246,0.3)" stroke-width="2"/>
        <line x1="128" y1="49" x2="192" y2="49" stroke="#4361EE" stroke-width="2"/>
        <rect x="218" y="14" width="84" height="48" rx="6" stroke="rgba(244,255,246,0.18)" fill="rgba(244,255,246,0.02)"/>
        <circle cx="236" cy="30" r="6" fill="#4361EE" fill-opacity="0.75"/>
        <line x1="248" y1="28" x2="290" y2="28" stroke="rgba(244,255,246,0.48)" stroke-width="2"/>
        <line x1="248" y1="35" x2="274" y2="35" stroke="rgba(244,255,246,0.2)" stroke-width="2"/>
      </svg>`
    },
    dossier: {
      problem: "Patients navigating outpatient care often struggle to identify appropriate specialists and verify real-time consultation availability.",
      architecture: "Responsive React frontend powered by an Express.js REST API and normalized MySQL database for doctor profiles and booking slots.",
      highlights: [
        "Multi-criteria specialist search across medical disciplines, availability, and care needs.",
        "Normalized MySQL relational schema preventing double-bookings and preserving data integrity.",
        "Streamlined patient onboarding and appointment management experience."
      ]
    }
  }
];

/* Background & Education Timeline — Add internships, hackathons, or certifications here */
const TIMELINE = [
  {
    period: "UNDERGRADUATE · PRESENT",
    title: "B.Tech in Computer Science and Engineering",
    org: "SRM Institute of Science and Technology, Chennai",
    desc: "Core focus on data structures, algorithms, database management systems, operating systems, full-stack web engineering, and applied machine learning."
  },
  {
    period: "APPLIED RESEARCH & BUILDS",
    title: "Healthcare AI & Medical Imaging Systems",
    org: "Independent & Academic Engineering",
    desc: "Designed and shipped end-to-end prototypes including Retinopathy AI (PyTorch + FastAPI) and Helyara AI, bridging deep learning inference with clinician-friendly interfaces."
  },
  {
    period: "FULL-STACK ENGINEERING",
    title: "Civic Intelligence & Scalable Web Platforms",
    org: "Product Architecture & Prototyping",
    desc: "Engineered LetsFixUp AI and AI Health Connect across React, Node.js, Express, FastAPI, PostgreSQL, and MySQL with emphasis on clean API contracts and responsive UX."
  }
];

/* ==========================================================================
   RUNTIME & INTERACTIONS
   ========================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Render Skills Matrix
$("#skillGrid").innerHTML = Object.entries(SKILLS)
  .map(([k, v], i) => `
    <div class="srow">
      <span class="srow-idx">${String(i + 1).padStart(2, "0")}</span>
      <h3>${esc(k)}</h3>
      <ul>${v.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>
  `)
  .join("");

// Render Projects Grid
$("#projectGrid").innerHTML = PROJECTS.map((p, idx) => {
  const visual = p.img
    ? `<img src="${esc(p.img)}" alt="${esc(p.t)} interface preview" loading="lazy" width="1280" height="800">`
    : `<div class="preview-art">
        <div class="pv-bar">
          <div class="pv-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="pv-tag">${esc(p.preview.tag)}</span>
        </div>
        <div class="pv-canvas">
          <div class="pv-metric-row">
            <span class="pv-title">${esc(p.preview.metric)}</span>
            <span class="pv-pill">${esc(p.preview.badge)}</span>
          </div>
          ${p.preview.svg}
          <div class="pv-footer">
            <span>${esc(p.preview.footerLeft)}</span>
            <span>${esc(p.preview.footerRight)}</span>
          </div>
        </div>
      </div>`;

  const liveLink = p.live
    ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live &#8599;</a>`
    : "";

  return `
    <article class="card rv" data-project-idx="${idx}">
      <div class="shot">${visual}</div>
      <div class="body">
        <div class="card-meta-top">
          <span class="kind">${esc(p.k)}</span>
          <span class="card-num">0${idx + 1} / 0${PROJECTS.length}</span>
        </div>
        <h3>${esc(p.t)}</h3>
        <p>${esc(p.d)}</p>
        <ul class="tech">${p.s.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="card-actions">
          <button type="button" class="case-btn" data-open-modal="${idx}">
            <span>Inspect Architecture</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
          <div class="ext-links">
            <a href="${esc(p.gh || CONFIG.github)}" target="_blank" rel="noopener">GitHub &#8599;</a>
            ${liveLink}
          </div>
        </div>
      </div>
    </article>
  `;
}).join("");

// Render Timeline
$("#timelineList").innerHTML = TIMELINE.map(item => `
  <li>
    <div class="tl-period">${esc(item.period)}</div>
    <div class="tl-content">
      <h3>${esc(item.title)}</h3>
      <span class="tl-org">${esc(item.org)}</span>
      <p>${esc(item.desc)}</p>
    </div>
  </li>
`).join("");

// Bind Configurable Links & Year
$$("[data-link]").forEach(a => {
  const target = CONFIG[a.dataset.link];
  if (target) a.href = target;
});
$("#yr").textContent = new Date().getFullYear();

// Live Chennai (IST) Clock
const istClock = $("#istClock");
function updateClock() {
  if (!istClock) return;
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
    istClock.textContent = `${formatted} IST`;
  } catch {
    istClock.textContent = "IST";
  }
}
updateClock();
setInterval(updateClock, 15000);

// Toast Notification & Copy Email
const toast = $("#toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(CONFIG.emailAddress);
    showToast(`Copied ${CONFIG.emailAddress}`);
  } catch {
    showToast(`Email: ${CONFIG.emailAddress}`);
  }
}

$("#heroCopyEmail")?.addEventListener("click", copyEmail);
$("#copyEmailBtn")?.addEventListener("click", copyEmail);

// Interactive Mouse Spotlight on Project Cards
$$(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Case Study Modal Dossier
const modal = $("#projectModal");
const modalKind = $("#modalKind");
const modalBody = $("#modalBody");
const modalClose = $("#modalClose");
let lastTrigger = null;

function openProjectModal(idx) {
  const p = PROJECTS[idx];
  if (!p) return;
  lastTrigger = document.activeElement;
  modalKind.textContent = `0${idx + 1} · ${p.k}`;
  modalBody.innerHTML = `
    <h3 id="modalTitle">${esc(p.t)}</h3>
    <p class="modal-summary">${esc(p.d)}</p>
    <div class="modal-grid">
      <div class="modal-box">
        <h4>Problem Context</h4>
        <p>${esc(p.dossier.problem)}</p>
      </div>
      <div class="modal-box">
        <h4>System Architecture</h4>
        <p>${esc(p.dossier.architecture)}</p>
      </div>
    </div>
    <h4 style="font-family:var(--mono);font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--accent);margin:0 0 0.65rem;">Key Engineering Highlights</h4>
    <ul class="modal-highlights">
      ${p.dossier.highlights.map(h => `<li>${esc(h)}</li>`).join("")}
    </ul>
    <div class="cta">
      <a class="btn primary" href="${esc(p.gh || CONFIG.github)}" target="_blank" rel="noopener">View Source on GitHub &#8599;</a>
      ${p.live ? `<a class="btn cobalt" href="${esc(p.live)}" target="_blank" rel="noopener">Launch Live Demo &#8599;</a>` : ""}
    </div>
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProjectModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastTrigger && typeof lastTrigger.focus === "function") {
    lastTrigger.focus();
  }
}

document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-open-modal]");
  if (trigger) {
    openProjectModal(Number(trigger.dataset.openModal));
  }
});

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

// Mobile Navigation
const burger = $(".burger");
const menu = $("#menu");
const closeMenu = () => {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Open navigation menu");
};

burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});

menu.addEventListener("click", e => {
  if (e.target.closest("a")) closeMenu();
});

// Scroll Reveal, Active Nav Spy & Scroll Progress Bar
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

$$(".rv").forEach(el => io.observe(el));

const navLinks = $$("#menu a:not(.nav-cta)");
const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-42% 0px -52% 0px" });

$$("main section[id]").forEach(sec => spyObserver.observe(sec));

const header = $("#siteHeader");
const scrollProgress = $("#scrollProgress");
let ticking = false;

window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 12);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && maxScroll > 0) {
      scrollProgress.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    }
    ticking = false;
  });
}, { passive: true });
