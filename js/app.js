(() => {
  "use strict";

  const data = window.DEFAULT_PORTFOLIO_DATA;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
  const safeUrl = value => {
    const url = String(value || "").trim();
    return /^(https?:\/\/|mailto:|tel:|#)/i.test(url) ? url : "";
  };
  const safeImageUrl = value => {
    const url = String(value || "").trim();
    if (/^https?:\/\//i.test(url)) return url;
    return url && !/^[a-z][a-z\d+.-]*:/i.test(url) && !url.startsWith("//") ? url : "";
  };
  const linkOrText = (url, label) => {
    const safe = safeUrl(url);
    return safe ? `<a href="${esc(safe)}" target="_blank" rel="noopener">${esc(label)}</a>` : "";
  };

  function renderList(id, items, template) {
    const el = document.getElementById(id);
    el.innerHTML = items.length
      ? items.map(template).join("")
      : `<p class="section-subtitle">Content will be added soon.</p>`;
  }

  function render() {
    const p = data.profile;
    $("#heroName").innerHTML = `${esc(p.name).replace(/\s+(\S+)$/, " <span>$1.</span>")}`;
    $("#heroRole").textContent = p.role || "";
    $("#heroStatus").textContent = p.status || "";
    $("#heroIntro").textContent = p.intro || "";
    $("#aboutText").textContent = p.about || "";
    $("#aboutFocus").textContent = p.focus || "";
    $("#cvButton").href = safeUrl(p.cv) || "#contact";
    $("#cvButton").textContent = p.cv ? "View Resume ↓" : "Contact Me ↓";
    $("#profilePlaceholder").textContent = p.initials || "SR";

    const img = $("#profileImage");
    if (p.photo && safeImageUrl(p.photo)) {
      img.src = p.photo;
      img.hidden = false;
      $("#profilePlaceholder").hidden = true;
    } else {
      img.hidden = true;
      $("#profilePlaceholder").hidden = false;
    }

    $("#aboutMeta").innerHTML = [
      p.location && `⌖ ${esc(p.location)}`,
      p.email && `✉ ${esc(p.email)}`
    ].filter(Boolean).map(x => `<span class="meta-chip">${x}</span>`).join("");

    $("#heroSocials").innerHTML = data.socials
      .filter(x => safeUrl(x.url))
      .slice(0, 4)
      .map(x => linkOrText(x.url, `${esc(x.name)} ↗`))
      .join("");

    renderList("educationList", data.education, x => `
      <article class="timeline-item">
        <div class="timeline-date">${esc(x.period)}</div>
        <div><h3>${esc(x.title)}</h3><p><b>${esc(x.institution)}</b>${x.detail ? ` · ${esc(x.detail)}` : ""}</p></div>
      </article>`);

    renderList("experienceList", data.experience, x => `
      <article class="experience-card">
        <div class="org">${esc(x.organization)}</div><h3>${esc(x.role)}</h3>
        <p>${esc(x.description)}</p><div class="period">${esc(x.period)}</div>
      </article>`);

    renderList("skillsList", data.skills, x => `
      <article class="skill-card"><span class="skill-icon">✳</span><h3>${esc(x.name)}</h3><p>${esc(x.category)}</p></article>`);

    renderList("projectsList", data.projects, (x, i) => `
      <article class="project-card">
        <div class="project-top"><span class="project-number">0${i + 1}</span><span class="project-type">${esc(x.category)}</span></div>
        <h3>${esc(x.title)}</h3><p>${esc(x.description)}</p>
        <div class="tag-list">${String(x.technologies || "").split(",").filter(Boolean).map(t => `<span class="tag">${esc(t.trim())}</span>`).join("")}</div>
        <div class="project-link">${linkOrText(x.link, "Live project ↗")} ${linkOrText(x.code, "Source code ↗")}</div>
      </article>`);
    $("#projectCount").textContent = `${String(data.projects.length).padStart(2, "0")} PROJECTS`;

    renderList("achievementsList", data.achievements, x => `
      <article class="achievement-card"><div class="achievement-icon">✦</div><h3>${esc(x.title)}</h3>
        <p>${esc(x.issuer)} · ${esc(x.year)}</p><p>${esc(x.description)}</p>
        ${linkOrText(x.link, "View credential ↗")}</article>`);

    renderList("codingList", data.coding, x => `
      <article class="coding-card"><h3>${esc(x.platform)}</h3><p>${esc(x.username)}<br>${esc(x.note)}</p>
        ${linkOrText(x.url, "Visit profile ↗")}</article>`);

    const pEmail = p.email
      ? `<a href="mailto:${esc(p.email)}" class="contact-item"><small>EMAIL</small><strong>${esc(p.email)}</strong></a>`
      : "";
    const pPhone = p.phone
      ? `<a href="tel:${esc(p.phone)}" class="contact-item"><small>PHONE</small><strong>${esc(p.phone)}</strong></a>`
      : "";
    $("#contactDetails").innerHTML =
      `${pEmail}${pPhone}<div class="contact-item"><small>LOCATION</small><strong>${esc(p.location || "")}</strong></div>`;

    $("#socialLinks").innerHTML = data.socials
      .filter(x => safeUrl(x.url))
      .map(x => linkOrText(x.url, `${esc(x.name)} ↗`))
      .join("");

    $("#year").textContent = new Date().getFullYear();
    Object.entries(data.sections).forEach(([id, visible]) => {
      const section = document.getElementById(id);
      if (section) section.hidden = !visible;
    });
  }

  function setupRevealAnimations() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const revealGroups = [
      ".section-heading",
      ".about-main, .stat-panel, .quote-panel",
      ".timeline-item",
      ".experience-card",
      ".skill-card",
      ".project-card",
      ".achievement-card",
      ".coding-card",
      ".contact-panel, .social-hub"
    ];

    revealGroups.forEach(selector => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.classList.add("reveal-on-scroll");
        element.style.setProperty("--reveal-delay", `${Math.min(index * 85, 340)}ms`);
      });
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

    document.querySelectorAll(".reveal-on-scroll").forEach(element => observer.observe(element));
  }

  $("#themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("shahinurTheme", document.body.classList.contains("light") ? "light" : "dark");
  });
  if (localStorage.getItem("shahinurTheme") === "light") {
    document.body.classList.add("light");
  }
  $("#menuBtn").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  $("#navLinks").addEventListener("click", e => {
    if (e.target.closest("a")) $("#navLinks").classList.remove("open");
  });

  render();
  setupRevealAnimations();
})();
