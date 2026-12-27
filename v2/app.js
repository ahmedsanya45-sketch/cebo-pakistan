/**
 * CEBO Pakistan — v2 Interactive Controller
 * Restraint-first, keyboard-accessible, zero decorative animation.
 */

(function () {
  "use strict";

  const CFG = window.CEBO_CONFIG;
  const PROGRAMS = window.CEBO_PROGRAMS;
  const EVENTS = window.CEBO_EVENTS;
  const ACTIVITIES = window.CEBO_ACTIVITIES;
  const OPPORTUNITIES = window.CEBO_OPPORTUNITIES;
  const VIDEOS = window.CEBO_VIDEOS;
  const UNIVERSITIES = window.CEBO_UNIVERSITIES;

  let activeProgram = "all";
  let query = "";
  let activeActivity = "all";
  let lastFocused = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Mobile Drawer with Focus Trap & Focus Restoration
  function initMenu() {
    const openBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("menuCloseBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!openBtn || !closeBtn || !drawer) return;

    const getFocusables = () =>
      Array.from(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );

    const open = () => {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    };

    const close = () => {
      if (!drawer.classList.contains("open")) return;
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("modal-open");
      openBtn.focus();
    };

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusables();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Universities & Associations
  function renderUniversities() {
    const el = document.getElementById("universityList");
    if (!el) return;
    el.innerHTML = UNIVERSITIES.map((u) => `<li>${esc(u)}</li>`).join("");
  }

  // Course Index — Native <details>/<summary> Ledger Rows
  function renderCourses() {
    const container = document.getElementById("courseLedger");
    if (!container) return;
    const q = query.trim().toLowerCase();

    let html = "";

    PROGRAMS.forEach((program) => {
      if (activeProgram !== "all" && program.id !== activeProgram) return;

      const matched = program.courses.filter((course) => {
        if (!q) return true;
        const trackText = (course.tracks || [])
          .map((t) => `${t.title} ${t.modules.join(" ")}`)
          .join(" ");
        const hay = `${program.code} ${program.name} ${course.title} ${course.format} ${course.description} ${(course.modules || []).join(" ")} ${trackText}`.toLowerCase();
        return hay.includes(q);
      });

      if (!matched.length) return;

      html += `
        <div class="course-program-heading">
          <h3>${esc(program.name)}</h3>
          <p>${esc(program.summary)}</p>
        </div>
      `;

      matched.forEach((course) => {
        const platformHtml = course.platformChannels
          ? `<div class="platform-note"><strong>Platforms covered:</strong> ${course.platformChannels.map(esc).join(", ")}</div>`
          : "";

        let bodyList = "";
        if (course.tracks) {
          bodyList = course.tracks
            .map(
              (t) => `
              <h4 class="ledger-track-title">${esc(t.title)}</h4>
              <ol class="module-list">
                ${t.modules
                  .map(
                    (m, i) => `
                  <li>
                    <span class="module-num">${String(i + 1).padStart(2, "0")}</span>
                    <span class="${t.isPlaceholderModules ? "placeholder-note" : ""}">${esc(m)}</span>
                  </li>`
                  )
                  .join("")}
              </ol>
            `
            )
            .join("");
        } else if (course.modules) {
          bodyList = `
            <ol class="module-list">
              ${course.modules
                .map(
                  (m, i) => `
                <li>
                  <span class="module-num">${String(i + 1).padStart(2, "0")}</span>
                  <span class="${course.isPlaceholderModules ? "placeholder-note" : ""}">${esc(m)}</span>
                </li>`
                )
                .join("")}
            </ol>
          `;
        }

        const shouldAutoOpen = Boolean(q);
        html += `
          <details class="ledger-row" ${shouldAutoOpen ? "open" : ""}>
            <summary class="ledger-summary">
              <span>
                <span class="ledger-title">${esc(course.title)}</span>
                <span class="ledger-meta">${esc(course.format)}</span>
              </span>
              <span class="ledger-toggle" aria-hidden="true"></span>
            </summary>
            <div class="ledger-body">
              <p>${esc(course.description)}</p>
              ${platformHtml}
              ${bodyList}
              <a class="text-link" href="#partner" data-prefill-topic="${esc(program.code)}">Enquire about ${esc(program.code)}</a>
            </div>
          </details>
        `;
      });
    });

    if (!html) {
      html = `<p class="meta-line mt-3">No courses matched "${esc(query)}". Try another keyword or switch to All programs.</p>`;
    }

    container.innerHTML = html;

    // Bind prefill links
    container.querySelectorAll("[data-prefill-topic]").forEach((link) => {
      link.addEventListener("click", () => {
        const key = link.dataset.prefillTopic;
        const select = document.getElementById("fTopic");
        if (!select) return;
        const opt = Array.from(select.options).find((o) =>
          o.value.toLowerCase().includes(key.toLowerCase())
        );
        if (opt) select.value = opt.value;
      });
    });
  }

  function initCourseControls() {
    document.querySelectorAll("[data-program-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProgram = btn.dataset.programFilter;
        document.querySelectorAll("[data-program-filter]").forEach((b) => {
          const isActive = b.dataset.programFilter === activeProgram;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderCourses();
      });
    });

    document.getElementById("courseSearch")?.addEventListener("input", (e) => {
      query = e.target.value;
      renderCourses();
    });
  }

  // Flagship Events
  function renderEvents() {
    const featured = document.getElementById("eventsFeatured");
    const list = document.getElementById("eventsList");
    if (!featured || !list) return;

    const withPhotos = EVENTS.filter((e) => e.image);
    const textOnly = EVENTS.filter((e) => !e.image);

    featured.innerHTML = withPhotos
      .map(
        (ev) => `
      <article class="event-feature">
        <div class="event-feature-media">
          <figure class="photo-frame">
            <img src="${esc(ev.image)}" alt="${esc(ev.alt)}" loading="lazy" />
          </figure>
        </div>
        <div class="event-feature-copy">
          <div class="event-num">${esc(ev.number)} — ${esc(ev.category)}</div>
          <h3>${esc(ev.title)}</h3>
          <p class="mt-1">${esc(ev.description)}</p>
        </div>
      </article>
    `
      )
      .join("");

    list.innerHTML = textOnly
      .map(
        (ev) => `
      <article class="rule-item">
        <div class="event-num">${esc(ev.number)} — ${esc(ev.category)}</div>
        <h3>${esc(ev.title)}</h3>
        <p>${esc(ev.description)}</p>
      </article>
    `
      )
      .join("");
  }

  // Activities
  function renderActivities() {
    const grid = document.getElementById("activityGrid");
    if (!grid) return;

    const items = ACTIVITIES.filter(
      (a) => activeActivity === "all" || a.category === activeActivity
    );

    grid.innerHTML = items
      .map(
        (a) => `
      <article class="activity-entry">
        <div class="activity-cat">${esc(a.categoryLabel)}</div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.description)}</p>
        ${
          a.subItems
            ? `<ul class="sub-items">${a.subItems.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
            : ""
        }
      </article>
    `
      )
      .join("");
  }

  function initActivityControls() {
    document.querySelectorAll("[data-activity-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeActivity = btn.dataset.activityFilter;
        document.querySelectorAll("[data-activity-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.activityFilter === activeActivity);
        });
        renderActivities();
      });
    });
  }

  // Opportunities
  function renderOpportunities() {
    const el = document.getElementById("opportunitiesList");
    if (!el) return;
    el.innerHTML = OPPORTUNITIES.map(
      (o) => `
      <div class="rule-item">
        <h3>${esc(o.title)}</h3>
        <p>${esc(o.description)}</p>
      </div>
    `
    ).join("");
  }

  // Official Videos List & Accessible Modal
  function renderVideos() {
    const el = document.getElementById("videosList");
    if (!el) return;
    el.innerHTML = VIDEOS.map(
      (v) => `
      <div class="video-row">
        <div>
          <div class="video-row-title">${esc(v.title)}</div>
          <div class="video-row-type">${esc(v.type)}</div>
        </div>
        <button type="button" class="text-link" data-video-id="${esc(v.id)}">Open video</button>
      </div>
    `
    ).join("");

    el.querySelectorAll("[data-video-id]").forEach((btn) => {
      btn.addEventListener("click", () => openVideo(btn.dataset.videoId, btn));
    });
  }

  function openVideo(id, trigger) {
    const video = VIDEOS.find((v) => v.id === id);
    const modal = document.getElementById("videoModal");
    if (!video || !modal) return;
    lastFocused = trigger || document.activeElement;

    document.getElementById("modalTitle").textContent = video.title;
    const body = document.getElementById("modalBody");
    if (video.youtubeEmbedUrl) {
      body.innerHTML = `<div class="video-placeholder" style="padding:0;"><iframe src="${esc(video.youtubeEmbedUrl)}" title="${esc(video.title)}" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    } else {
      body.innerHTML = `
        <div class="video-placeholder">
          <p><strong>${esc(video.title)}</strong></p>
          <p class="placeholder-note">${esc(video.notes)}</p>
          ${
            CFG.youtubeUrl
              ? `<a class="text-link" href="${esc(CFG.youtubeUrl)}" target="_blank" rel="noopener noreferrer">Open CEBO YouTube channel</a>`
              : `<p class="meta-line">Add <code>youtubeUrl</code> in <code>v2/data.js</code> to link the official YouTube channel.</p>`
          }
        </div>
      `;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("modalClose")?.focus();
  }

  function closeVideo() {
    const modal = document.getElementById("videoModal");
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("modalBody").innerHTML = "";
    document.body.classList.remove("modal-open");
    lastFocused?.focus?.();
  }

  function initModal() {
    document.getElementById("modalClose")?.addEventListener("click", closeVideo);
    document.getElementById("videoModal")?.addEventListener("click", (e) => {
      if (e.target.id === "videoModal") closeVideo();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeVideo();
    });
  }

  // Accessible Form Validation & Feedback
  function initForm() {
    const form = document.getElementById("enquiryForm");
    const status = document.getElementById("formStatus");
    if (!form || !status) return;

    const validateField = (input) => {
      const wrap = input.closest(".field");
      if (!wrap) return true;
      const valid = input.checkValidity();
      wrap.classList.toggle("invalid", !valid);
      return valid;
    };

    form.querySelectorAll("[required]").forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.closest(".field")?.classList.contains("invalid")) {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let allValid = true;
      let firstInvalid = null;

      form.querySelectorAll("[required]").forEach((input) => {
        const ok = validateField(input);
        if (!ok && !firstInvalid) firstInvalid = input;
        if (!ok) allValid = false;
      });

      if (!allValid) {
        firstInvalid?.focus();
        status.classList.remove("show");
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const topic = String(data.get("topic") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const email = String(data.get("email") || "").trim();
      const city = String(data.get("city") || "").trim();
      const message = String(data.get("message") || "").trim();

      const waReady = CFG.whatsappNumber
        ? `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(
            `Assalam-o-Alaikum CEBO Pakistan.\nName: ${name}\nCity: ${city}\nPhone: ${phone}\nEmail: ${email}\nTopic: ${topic}\n${message}`
          )}`
        : "";

      status.innerHTML = `
        <strong>Thank you, ${esc(name)}.</strong> Your enquiry regarding <strong>${esc(topic)}</strong> has been validated on this page. Connect a backend endpoint (or Formspree/EmailJS) to receive submissions automatically.${
          waReady
            ? ` <a class="text-link" href="${esc(waReady)}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>`
            : ` Add <code>whatsappNumber</code> in <code>v2/data.js</code> to enable direct WhatsApp forwarding.`
        }
      `;
      status.classList.add("show");
      form.reset();
    });
  }

  // Footer Contact Details
  function renderFooterContact() {
    const el = document.getElementById("footerContactDetails");
    if (!el) return;
    const items = [
      CFG.whatsappNumber
        ? `<a href="https://wa.me/${esc(CFG.whatsappNumber)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${esc(CFG.whatsappDisplay)}</a>`
        : `<span class="meta-line" style="color:rgba(251,249,250,0.78);">WhatsApp: ${esc(CFG.whatsappDisplay)}</span>`,
      CFG.youtubeUrl
        ? `<a href="${esc(CFG.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube channel</a>`
        : `<span class="meta-line" style="color:rgba(251,249,250,0.78);">YouTube: [Official YouTube URL]</span>`,
      `<span class="meta-line" style="color:rgba(251,249,250,0.78);">Email: ${esc(CFG.email)}</span>`,
      `<span class="meta-line" style="color:rgba(251,249,250,0.78);">${esc(CFG.location)}</span>`,
      `<span class="meta-line" style="color:rgba(251,249,250,0.78);">${esc(CFG.officeHours)}</span>`,
    ];
    el.innerHTML = items.map((i) => `<li>${i}</li>`).join("");

    const year = document.getElementById("yearNow");
    if (year) year.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMenu();
    renderUniversities();
    renderCourses();
    initCourseControls();
    renderEvents();
    renderActivities();
    initActivityControls();
    renderOpportunities();
    renderVideos();
    initModal();
    initForm();
    renderFooterContact();
  });
})();
