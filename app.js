import {
  LEADERSHIP_PILLARS,
  ROLES,
  EARLIER_ROLES,
  SELECTED_IMPACT,
  SKILL_CATEGORIES,
  SKILLS,
  CERTIFICATIONS,
} from "./data.js";

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* Live Announcer & Toast */
const liveStatus = document.getElementById("live-status");
const toastEl = document.getElementById("toast");
let toastTimer = null;

function announce(msg, showToast = false) {
  if (liveStatus) {
    liveStatus.textContent = "";
    requestAnimationFrame(() => {
      liveStatus.textContent = msg;
    });
  }
  if (showToast && toastEl) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }
}

/* Theme Toggle (two-state override per modern-web-guidance) */
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const themeBtn = document.getElementById("theme-toggle");

function getSystemScheme() {
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme() {
  const c = metaScheme.content;
  return c === "light" || c === "dark" ? c : getSystemScheme();
}

themeBtn?.addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const system = getSystemScheme();
  try {
    if (target === system) {
      localStorage.removeItem("color-scheme");
      metaScheme.content = "light dark";
    } else {
      localStorage.setItem("color-scheme", target);
      metaScheme.content = target;
    }
  } catch (_) {
    metaScheme.content = target === system ? "light dark" : target;
  }
  announce(`Switched to ${target} theme`);
});

window.addEventListener("storage", (e) => {
  if (e.key === "color-scheme") {
    metaScheme.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
  }
});

document.getElementById("print-btn")?.addEventListener("click", () => window.print());

/* Native <dialog> for Skill Details + Safari closedby="any" fallback */
const dialog = document.getElementById("skill-dialog");
const dialogCat = document.getElementById("dialog-cat");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");

if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (e) => {
    pressedOutside = outside(e, dialog);
  });
  dialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e, dialog)) dialog.close();
  });
}

dialog?.addEventListener("close", () => {
  dialog.returnValue = "";
});

function openSkillModal(skillName) {
  const skill = SKILLS.find((s) => s.name === skillName);
  if (!skill || !dialog) return;
  dialogCat.textContent = skill.catLabel;
  dialogTitle.textContent = skill.name;
  dialogBody.innerHTML = `
    <div>
      <div class="dialog-label">How I Use It</div>
      <p style="color:var(--text-secondary);font-size:0.96rem;line-height:1.65;">${esc(skill.detail)}</p>
    </div>
    <div>
      <div class="dialog-label">Core Focus Areas</div>
      <div class="tag-list">
        ${skill.focus.map((f) => `<span class="tag">${esc(f)}</span>`).join("")}
      </div>
    </div>
    <div>
      <div class="dialog-label">Where I&apos;ve Applied It</div>
      <ul class="dialog-list">
        ${skill.usedIn.map((u) => `<li>${esc(u)}</li>`).join("")}
      </ul>
    </div>
  `;
  dialog.showModal();
}

/* Render Leadership Pillars */
function initPillars() {
  const el = document.getElementById("pillars-grid");
  if (!el) return;
  el.innerHTML = LEADERSHIP_PILLARS.map((p) => `
    <article class="pillar-card">
      <span class="pillar-index">${esc(p.index)}</span>
      <h3 class="pillar-title">${esc(p.title)}</h3>
      <p class="pillar-text">${esc(p.text)}</p>
    </article>
  `).join("");
}

/* Render Experience & Filter */
function initExperience() {
  const list = document.getElementById("experience-list");
  const earlierEl = document.getElementById("earlier-roles");
  const countEl = document.getElementById("role-count");
  if (!list) return;

  list.innerHTML = ROLES.map((r) => `
    <article class="role-card" data-domains="${esc(r.domains.join(" "))}">
      <div class="role-top">
        <div>
          <h3 class="role-title">${esc(r.title)}</h3>
          <div class="role-org">${esc(r.org)}</div>
        </div>
        <div class="role-meta">
          ${r.isCurrent ? '<span class="badge-current">Current</span>' : ""}
          <span>${esc(r.period)}</span>
          <span aria-hidden="true">·</span>
          <span>${esc(r.location)}</span>
        </div>
      </div>
      <p class="role-summary">${esc(r.summary)}</p>
      <ul class="role-bullets">
        ${r.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>
      <div class="role-footer">
        <div class="tag-list">
          ${r.techs.map((t) => {
            const exists = SKILLS.some((s) => s.name === t);
            return exists
              ? `<button type="button" class="tag" data-open-skill="${esc(t)}">${esc(t)}</button>`
              : `<span class="tag">${esc(t)}</span>`;
          }).join("")}
        </div>
      </div>
    </article>
  `).join("");

  list.querySelectorAll("[data-open-skill]").forEach((btn) => {
    btn.addEventListener("click", () => openSkillModal(btn.dataset.openSkill));
  });

  if (earlierEl) {
    earlierEl.innerHTML = EARLIER_ROLES.map((e) => `
      <div class="earlier-item">
        <strong>${esc(e.org)}</strong>
        <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);margin-block-end:3px;">${esc(e.role)}</div>
        <div>${esc(e.summary)}</div>
      </div>
    `).join("");
  }

  document.querySelectorAll("[data-role-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.roleFilter;
      document.querySelectorAll("[data-role-filter]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let visible = 0;
      list.querySelectorAll(".role-card").forEach((card) => {
        const show = f === "all" || card.dataset.domains.split(" ").includes(f);
        card.hidden = !show;
        if (show) visible++;
      });
      if (countEl) countEl.textContent = `${visible} of ${ROLES.length} recent roles`;
      announce(`Showing ${visible} roles`);
    });
  });
}

/* Render Selected Impact */
function initImpact() {
  const grid = document.getElementById("impact-grid");
  if (!grid) return;
  grid.innerHTML = SELECTED_IMPACT.map((item) => `
    <article class="impact-card">
      <span class="impact-domain">${esc(item.domain)}</span>
      <h3 class="impact-title">${esc(item.title)}</h3>
      <p class="impact-desc">${esc(item.description)}</p>
      <div class="tag-list">
        ${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

/* Render Modern Skills & Filter */
function initSkills() {
  const catBar = document.getElementById("skill-cat-bar");
  const grid = document.getElementById("skills-grid");
  const search = document.getElementById("skill-search");
  const countEl = document.getElementById("skill-count");
  if (!catBar || !grid) return;

  let activeCat = "all";
  let query = "";

  catBar.innerHTML = SKILL_CATEGORIES.map((c, idx) =>
    `<button type="button" class="chip" data-skill-cat="${esc(c.id)}" aria-pressed="${idx === 0}">${esc(c.label)}</button>`
  ).join("");

  grid.innerHTML = SKILLS.map((s) => {
    const hay = `${s.name} ${s.catLabel} ${s.short} ${s.detail} ${s.focus.join(" ")}`.toLowerCase();
    return `
      <button type="button" class="skill-card" data-cat="${esc(s.cat)}" data-search="${esc(hay)}" data-open-skill="${esc(s.name)}">
        <span class="skill-cat">${esc(s.catLabel)}</span>
        <span class="skill-name">${esc(s.name)}</span>
        <span class="skill-short">${esc(s.short)}</span>
        <span class="skill-more">Read more →</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-open-skill]").forEach((btn) => {
    btn.addEventListener("click", () => openSkillModal(btn.dataset.openSkill));
  });

  function apply() {
    let shown = 0;
    grid.querySelectorAll(".skill-card").forEach((card) => {
      const catOk = activeCat === "all" || card.dataset.cat === activeCat;
      const qOk = !query || card.dataset.search.includes(query);
      const show = catOk && qOk;
      card.hidden = !show;
      if (show) shown++;
    });
    if (countEl) countEl.textContent = `${shown} of ${SKILLS.length} skills`;
  }

  catBar.querySelectorAll("[data-skill-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.skillCat;
      catBar.querySelectorAll("[data-skill-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      apply();
      announce(`Filtered skills: ${btn.textContent}`);
    });
  });

  search?.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    apply();
  });

  apply();
}

/* Render Certifications */
function initCerts() {
  const grid = document.getElementById("certs-grid");
  if (!grid) return;
  grid.innerHTML = CERTIFICATIONS.map((c) => `
    <article class="cert-card">
      <span class="cert-issuer">${esc(c.issuer)}</span>
      <h3 class="cert-title">${esc(c.title)}</h3>
      <p class="cert-desc">${esc(c.desc)}</p>
      <div class="cert-meta">● ${esc(c.badge)}</div>
    </article>
  `).join("");
}

/* Contact Copy & Mailto */
function initContact() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.copyLabel || "Value";
      try {
        await navigator.clipboard.writeText(value);
        announce(`${label} copied: ${value}`, true);
      } catch (_) {
        announce(`${label}: ${value}`, true);
      }
    });
  });

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("msg-name").value.trim();
    const subject = document.getElementById("msg-subject").value.trim();
    const body = document.getElementById("msg-body").value.trim();
    if (!name || !subject || !body) {
      if (feedback) feedback.textContent = "Please fill in all fields first.";
      announce("Please complete all form fields.");
      return;
    }
    const mailto = `mailto:viveksh212@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Vivek,\n\n${body}\n\nBest regards,\n${name}`)}`;
    window.location.href = mailto;
    if (feedback) feedback.textContent = "Opening an email draft in your mail app.";
    announce("Opening email draft", true);
  });
}

/* Scroll Spy */
function initScrollSpy() {
  const sections = [...document.querySelectorAll("main > section[id]")];
  const links = [...document.querySelectorAll(".nav-link")];
  if (!sections.length || !links.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!vis.length) return;
      const id = vis[0].target.id;
      links.forEach((a) => {
        if (a.getAttribute("href") === `#${id}`) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
  );
  sections.forEach((s) => obs.observe(s));
}

initPillars();
initExperience();
initImpact();
initSkills();
initCerts();
initContact();
initScrollSpy();
