/**
 * CEBO PAKISTAN — Interactive Experience Controller
 * Zero external framework dependencies — fast, accessible, responsive.
 */

(function () {
  "use strict";

  const CFG = window.CEBO_CONFIG;
  const PROGRAMS = window.CEBO_PROGRAMS;
  const VIDEOS = window.CEBO_VIDEOS;
  const EVENTS = window.CEBO_EVENTS;
  const ACTIVITIES = window.CEBO_ACTIVITIES;
  const OPPORTUNITIES = window.CEBO_OPPORTUNITIES;
  const NEWS = window.CEBO_NEWS;
  const TESTIMONIALS = window.CEBO_TESTIMONIALS;
  const PARTNERS = window.CEBO_PARTNERS;
  const COLLABS = window.CEBO_COLLABORATIONS;
  const UNIVERSITIES = window.CEBO_UNIVERSITIES;

  // Build flat course list for searching and drawer lookup
  const ALL_COURSES = PROGRAMS.flatMap((program) =>
    program.courses.map((course) => ({
      ...course,
      programId: program.id,
      programCode: program.code,
      programLabel: program.label,
    }))
  );

  // State
  let activeProgramTab = "all";
  let searchQuery = "";
  let activeActivityFilter = "all";
  let activeTestimonialIndex = 0;
  let activeFormTab = "enrollment";
  let activeSyllabusCourse = null;

  // Helper: Build WhatsApp link
  function buildWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message || CFG.whatsappDefaultMessage);
    return `https://wa.me/${CFG.whatsappNumber}?text=${encoded}`;
  }

  // Helper: Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  // Helper: Escape HTML
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Initialize Contact & Social Links
  function initLinks() {
    const waDefault = buildWhatsAppUrl(CFG.whatsappDefaultMessage);
    const waFloat = document.getElementById("whatsappFloatBtn");
    const waContact = document.getElementById("contactWhatsappLink");
    const waForm = document.getElementById("whatsappFormLink");
    const ytBtn = document.getElementById("youtubeChannelBtn");
    const ytContact = document.getElementById("contactYoutubeLink");
    const emailDisplay = document.getElementById("contactEmailDisplay");
    const yearEl = document.getElementById("currentYear");

    if (waFloat) waFloat.href = waDefault;
    if (waContact) waContact.href = waDefault;
    if (waForm) waForm.href = waDefault;
    if (ytBtn) ytBtn.href = CFG.youtubeUrl;
    if (ytContact) ytContact.href = CFG.youtubeUrl;
    if (emailDisplay) {
      emailDisplay.innerHTML = `${esc(CFG.email)}<br />${esc(CFG.location)}<br />${esc(CFG.officeHours)}`;
    }
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // Sticky Header Scroll State
  function initHeader() {
    const header = document.getElementById("siteHeader");
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile Navigation Drawer
  function initMobileMenu() {
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");

    const setOpen = (open) => {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("no-scroll", open);
    };

    openBtn?.addEventListener("click", () => setOpen(true));
    closeBtn?.addEventListener("click", () => setOpen(false));
    backdrop?.addEventListener("click", () => setOpen(false));
    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  // Render University Chips
  function renderUniversities() {
    const el = document.getElementById("universityChips");
    if (!el) return;
    el.innerHTML = UNIVERSITIES.map((u) => `<span class="chip">${esc(u)}</span>`).join("");
  }

  // Render Videos Grid
  function renderVideos() {
    const grid = document.getElementById("videosGrid");
    if (!grid) return;
    grid.innerHTML = VIDEOS.map(
      (v) => `
      <button type="button" class="video-card" data-open-video="${esc(v.id)}" aria-label="Play ${esc(v.title)}">
        <div class="video-thumb">
          <img src="${esc(v.image)}" alt="${esc(v.title)}" loading="lazy" />
          <div class="play-btn-circle">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <span class="video-duration">${esc(v.duration)}</span>
        </div>
        <div class="video-body">
          <div class="video-cat">${esc(v.category)}</div>
          <h3>${esc(v.title)}</h3>
          <p>${esc(v.subtitle)}</p>
        </div>
      </button>
    `
    ).join("");
  }

  // Render Programs Overview Cards
  function renderProgramsOverview() {
    const grid = document.getElementById("programsOverviewGrid");
    if (!grid) return;
    grid.innerHTML = PROGRAMS.map(
      (p) => `
      <article class="program-pillar-card">
        <div class="program-pillar-media">
          <img src="${esc(p.image)}" alt="${esc(p.label)}" loading="lazy" />
          <span class="program-pillar-badge">${esc(p.code)}</span>
        </div>
        <div class="program-pillar-body">
          <div class="program-pillar-meta">${esc(p.stats)}</div>
          <h3>${esc(p.label)}</h3>
          <p>${esc(p.summary)}</p>
          <a href="#course-index" class="program-link-btn" data-select-program="${esc(p.id)}">
            View Full Curriculum
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
        </div>
      </article>
    `
    ).join("");
  }

  // Render Course Index Grid (Filtered + Searchable)
  function renderCourseIndex() {
    const grid = document.getElementById("courseIndexGrid");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = ALL_COURSES.filter((c) => {
      const matchesTab = activeProgramTab === "all" || c.programId === activeProgramTab;
      if (!matchesTab) return false;
      if (!q) return true;
      const trackText = (c.tracks || [])
        .map((t) => `${t.name} ${t.modules.join(" ")}`)
        .join(" ");
      const hay = `${c.title} ${c.category} ${c.summary} ${c.programCode} ${c.programLabel} ${(c.modules || []).join(" ")} ${trackText}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="course-empty-state">
          <p class="display-sm" style="margin-bottom:8px;">No matching courses found</p>
          <p>Try a different keyword or switch back to <strong>All Programs</strong>.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((c) => {
        let previewItems = [];
        let extraCount = 0;

        if (c.tracks && c.tracks.length) {
          previewItems = c.tracks.map((t) => `${t.name} (${t.modules.length} modules)`);
        } else if (c.modules && c.modules.length) {
          previewItems = c.modules.slice(0, 4);
          extraCount = Math.max(0, c.modules.length - 4);
        }

        const platformHtml = c.platformChannels
          ? `<div class="course-platform-badges">${c.platformChannels
              .map((ch) => `<span class="platform-chip">${esc(ch)}</span>`)
              .join("")}</div>`
          : "";

        return `
        <article class="course-card">
          <div class="course-card-top">
            <span class="course-program-pill">${esc(c.programCode)} · ${esc(c.category)}</span>
            <span class="course-level-tag">${esc(c.level)}</span>
          </div>
          <h4>${esc(c.title)}</h4>
          <p>${esc(c.summary)}</p>
          ${platformHtml}
          <ul class="course-preview-list">
            ${previewItems
              .map((item) => `<li class="course-preview-item">${esc(item)}</li>`)
              .join("")}
            ${
              extraCount > 0
                ? `<li class="course-preview-item" style="color:var(--gold-dark);font-weight:600;">+ ${extraCount} more modules in full syllabus</li>`
                : ""
            }
          </ul>
          <div class="course-card-footer">
            <button type="button" class="program-link-btn" data-open-syllabus="${esc(c.id)}">
              View Syllabus
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
            <button type="button" class="btn btn-outline-dark btn-sm" data-enroll-course="${esc(c.title)}">Enroll</button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // Course Tabs & Search Handlers
  function initCourseControls() {
    document.querySelectorAll("[data-program-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProgramTab = btn.dataset.programTab;
        document.querySelectorAll("[data-program-tab]").forEach((b) => {
          const active = b.dataset.programTab === activeProgramTab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderCourseIndex();
      });
    });

    const searchInput = document.getElementById("courseSearch");
    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCourseIndex();
    });
  }

  // Jump to Program Filter from Nav/Cards
  function selectProgramTab(programId) {
    activeProgramTab = programId || "all";
    document.querySelectorAll("[data-program-tab]").forEach((b) => {
      const active = b.dataset.programTab === activeProgramTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderCourseIndex();
  }

  // Render Latest News
  function renderNews() {
    const grid = document.getElementById("newsGrid");
    if (!grid) return;
    grid.innerHTML = NEWS.map((n) => {
      const actionAttr = n.actionFormTab
        ? `href="#forms" data-select-form="${esc(n.actionFormTab)}"`
        : `href="${esc(n.actionScroll || "#")}"`;
      return `
      <article class="news-card">
        <div class="news-meta">
          <span class="cat">${esc(n.category)}</span>
          <span class="date">${esc(n.date)}</span>
        </div>
        <h4>${esc(n.title)}</h4>
        <p>${esc(n.excerpt)}</p>
        <a ${actionAttr} class="program-link-btn">
          ${esc(n.actionLabel)}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
      </article>
    `;
    }).join("");
  }

  // Render Flagship Events
  function renderEvents() {
    const grid = document.getElementById("eventsGrid");
    if (!grid) return;
    grid.innerHTML = EVENTS.map(
      (ev) => `
      <article class="event-card">
        <img src="${esc(ev.image)}" alt="${esc(ev.title)}" loading="lazy" />
        <div class="event-card-content">
          <div class="event-card-meta">
            <span>${esc(ev.number)}</span>
            <span>·</span>
            <span>${esc(ev.tag)}</span>
          </div>
          <h3>${esc(ev.title)}</h3>
          <p>${esc(ev.description)}</p>
        </div>
      </article>
    `
    ).join("");
  }

  // Render Filterable Activities
  function renderActivities() {
    const grid = document.getElementById("activitiesGrid");
    if (!grid) return;

    const list = ACTIVITIES.filter(
      (a) => activeActivityFilter === "all" || a.category === activeActivityFilter
    );

    grid.innerHTML = list
      .map(
        (a) => `
      <article class="activity-card ${a.featured && activeActivityFilter === "all" ? "featured" : ""}">
        <div class="activity-media">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" />
        </div>
        <div class="activity-body">
          <div class="activity-cat">${esc(a.categoryLabel)}</div>
          <h4>${esc(a.title)}</h4>
          <p>${esc(a.description)}</p>
          ${
            a.subItems
              ? `<div class="activity-sublist">${a.subItems
                  .map((sub) => `<span class="activity-subpill">${esc(sub)}</span>`)
                  .join("")}</div>`
              : ""
          }
        </div>
      </article>
    `
      )
      .join("");
  }

  function initActivityFilters() {
    document.querySelectorAll("[data-activity-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeActivityFilter = btn.dataset.activityFilter;
        document.querySelectorAll("[data-activity-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.activityFilter === activeActivityFilter);
        });
        renderActivities();
      });
    });
  }

  // Render Opportunities
  function renderOpportunities() {
    const grid = document.getElementById("opportunitiesGrid");
    if (!grid) return;
    grid.innerHTML = OPPORTUNITIES.map(
      (o) => `
      <article class="opp-card">
        <div class="opp-code">${esc(o.code)}</div>
        <h3>${esc(o.title)}</h3>
        <div class="opp-subtitle">${esc(o.subtitle)}</div>
        <p>${esc(o.description)}</p>
      </article>
    `
    ).join("");
  }

  // Testimonials Slider
  function renderTestimonial() {
    const item = TESTIMONIALS[activeTestimonialIndex];
    const quoteEl = document.getElementById("testimonialQuote");
    const authorEl = document.getElementById("testimonialAuthor");
    const roleEl = document.getElementById("testimonialRole");
    if (!quoteEl || !item) return;

    quoteEl.style.opacity = "0";
    setTimeout(() => {
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      roleEl.textContent = item.role;
      quoteEl.style.transition = "opacity 0.35s ease";
      quoteEl.style.opacity = "1";
    }, 120);
  }

  function initTestimonials() {
    renderTestimonial();
    document.getElementById("prevTestimonial")?.addEventListener("click", () => {
      activeTestimonialIndex =
        (activeTestimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonial();
    });
    document.getElementById("nextTestimonial")?.addEventListener("click", () => {
      activeTestimonialIndex = (activeTestimonialIndex + 1) % TESTIMONIALS.length;
      renderTestimonial();
    });
  }

  // Render Partners & Brand Collaborations
  function renderPartnerGrids() {
    const partnersEl = document.getElementById("partnersLogoGrid");
    const collabsEl = document.getElementById("collabsLogoGrid");
    const renderSlot = (item) => `
      <div class="logo-slot">
        <span class="logo-slot-name">${esc(item.name)}</span>
        <span class="logo-slot-cat">${esc(item.category)}</span>
      </div>
    `;
    if (partnersEl) partnersEl.innerHTML = PARTNERS.map(renderSlot).join("");
    if (collabsEl) collabsEl.innerHTML = COLLABS.map(renderSlot).join("");
  }

  // Course Syllabus Drawer
  function openSyllabus(courseId) {
    const course = ALL_COURSES.find((c) => c.id === courseId);
    if (!course) return;
    activeSyllabusCourse = course;

    document.getElementById("syllabusProgramLabel").textContent = `${course.programCode} · ${course.category}`;
    document.getElementById("syllabusTitle").textContent = course.title;

    let bodyHtml = `
      <p style="font-size:0.95rem;color:var(--text-secondary);line-height:1.7;margin-bottom:20px;">
        ${esc(course.summary)}
      </p>
      <div class="syllabus-meta-bar">
        <div class="syllabus-meta-item">
          <small>Program</small>
          <span>${esc(course.programLabel)}</span>
        </div>
        <div class="syllabus-meta-item">
          <small>Level</small>
          <span>${esc(course.level)}</span>
        </div>
        <div class="syllabus-meta-item" style="grid-column:1 / -1;">
          <small>Format</small>
          <span>${esc(course.format)}</span>
        </div>
      </div>
    `;

    if (course.platformChannels) {
      bodyHtml += `
        <div style="margin-bottom:20px;">
          <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold-dark);margin-bottom:8px;">Digital Platform Channels Covered</div>
          <div class="course-platform-badges">
            ${course.platformChannels.map((ch) => `<span class="platform-chip">${esc(ch)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (course.tracks && course.tracks.length) {
      bodyHtml += course.tracks
        .map(
          (track) => `
        <div class="syllabus-track-block">
          <h4 class="syllabus-track-title">${esc(track.name)}</h4>
          <ol class="module-ordered-list">
            ${track.modules
              .map(
                (m, idx) => `
              <li class="module-row">
                <span class="module-num">${String(idx + 1).padStart(2, "0")}</span>
                <span>${esc(m)}</span>
              </li>`
              )
              .join("")}
          </ol>
        </div>
      `
        )
        .join("");
    } else if (course.modules && course.modules.length) {
      const heading = course.isWorkshopList ? "Workshops Included" : "Curriculum Outline";
      bodyHtml += `
        <div class="syllabus-track-block">
          <h4 class="syllabus-track-title">${heading}</h4>
          <ol class="module-ordered-list">
            ${course.modules
              .map(
                (m, idx) => `
              <li class="module-row">
                <span class="module-num">${String(idx + 1).padStart(2, "0")}</span>
                <span>${esc(m)}</span>
              </li>`
              )
              .join("")}
          </ol>
        </div>
      `;
    }

    document.getElementById("syllabusContent").innerHTML = bodyHtml;
    document.getElementById("syllabusWhatsappBtn").href = buildWhatsAppUrl(
      `Assalam-o-Alaikum! I would like schedule & fee details for "${course.title}" (${course.programCode}) at CEBO Pakistan.`
    );

    const drawer = document.getElementById("syllabusDrawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeSyllabus() {
    const drawer = document.getElementById("syllabusDrawer");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function initSyllabusDrawer() {
    document.getElementById("syllabusClose")?.addEventListener("click", closeSyllabus);
    document.getElementById("syllabusBackdrop")?.addEventListener("click", closeSyllabus);
    document.getElementById("syllabusEnrollBtn")?.addEventListener("click", () => {
      const title = activeSyllabusCourse?.title || "";
      closeSyllabus();
      configureFormTab("enrollment", title);
      document.getElementById("forms")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Video Lightbox Modal
  function openVideoModal(videoId) {
    const video = VIDEOS.find((v) => v.id === videoId);
    if (!video) return;

    document.getElementById("videoModalCategory").textContent = `${video.category} · ${video.duration}`;
    document.getElementById("videoModalTitle").textContent = video.title;
    document.getElementById("videoModalDesc").textContent = video.description;

    const media = document.getElementById("videoModalMedia");
    if (video.youtubeEmbedUrl) {
      media.innerHTML = `<iframe src="${esc(video.youtubeEmbedUrl)}?autoplay=1" title="${esc(video.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      media.innerHTML = `
        <img src="${esc(video.image)}" alt="${esc(video.title)}" />
        <div class="modal-video-fallback">
          <div class="eyebrow eyebrow-light" style="margin-bottom:8px;">Official Video Slot</div>
          <p style="color:#FAF7F2;max-width:440px;margin-bottom:18px;font-size:0.95rem;">
            Ready to connect to CEBO Pakistan's official YouTube embed link. Click below to open the CEBO YouTube Channel directly.
          </p>
          <a href="${esc(CFG.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open CEBO YouTube Channel</a>
        </div>
      `;
    }

    const modal = document.getElementById("videoModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeVideoModal() {
    const modal = document.getElementById("videoModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("videoModalMedia").innerHTML = "";
    document.body.classList.remove("no-scroll");
  }

  function initVideoModal() {
    document.getElementById("videoModalClose")?.addEventListener("click", closeVideoModal);
    document.getElementById("videoModal")?.addEventListener("click", (e) => {
      if (e.target.id === "videoModal") closeVideoModal();
    });
  }

  // Multi-Tab Forms Hub Configuration
  const FORM_CONFIGS = {
    enrollment: {
      title: "Course Enrollment Form",
      desc: "Register your interest in ECCA, Project Hunarmand, or Project Himmat programs and workshops.",
      selectionLabel: "Select Program / Course",
      showOrg: false,
      options: ALL_COURSES.map((c) => `${c.programCode} — ${c.title}`),
    },
    corporate: {
      title: "Corporate Partnership Form",
      desc: "Collaborate with CEBO Management Company on sponsorships, summits, awards, digital shows, and B2B initiatives.",
      selectionLabel: "Partnership Type",
      showOrg: true,
      orgLabel: "Company / Brand Name",
      options: [
        "Event Sponsorship (Anniversary, Awards, Winter Fest)",
        "Digital Show / Media Collaboration",
        "Product Showcase & Brand Activation",
        "University / Institutional Alliance",
        "Custom CSR / Women Empowerment Initiative",
      ],
    },
    coach: {
      title: "Become a CEBO Coach",
      desc: "Join our mentorship roster to teach, guide, and inspire aspiring entrepreneurs and culinary professionals.",
      selectionLabel: "Coaching Specialty",
      showOrg: true,
      orgLabel: "Years of Experience / Certification",
      options: [
        "Culinary Arts & Heritage Cuisine (ECCA)",
        "Baking, Patisserie & Fondant Art (ECCA)",
        "Event Planning & Management (Hunarmand)",
        "Photography, Makeup or Fashion (Hunarmand)",
        "Entrepreneurship, AI Content & Digital Marketing (Himmat)",
      ],
    },
    franchise: {
      title: "Become a Course Franchisee",
      desc: "Request information on licensing and delivering CEBO Pakistan programs in your city.",
      selectionLabel: "Program Suite of Interest",
      showOrg: true,
      orgLabel: "Proposed City / Institute Name",
      options: [
        "Full CEBO Program Suite (ECCA + Hunarmand + Himmat)",
        "ECCA — Culinary Arts Franchise",
        "Project Hunarmand — Event & Creative Franchise",
        "Project Himmat — Entrepreneurship Franchise",
      ],
    },
    event: {
      title: "Event Registration / RSVP",
      desc: "Reserve your interest for upcoming flagship gatherings, Ramadan activities, exhibitions, or awareness sessions.",
      selectionLabel: "Select Event / Activity",
      showOrg: false,
      options: [
        ...EVENTS.map((e) => e.title),
        "CEBO Ramadan Pakistan Activities",
        "Seminar | Summit | Conference | Exhibition",
        "Awareness Sessions (Breast Cancer / Diabetic / Self Grooming)",
        "Competitions (International / Domestic / Junior Chef)",
      ],
    },
    contact: {
      title: "General Contact Inquiry",
      desc: "Have a question for The CEBO Group or CEBO Management Company? Send us a message directly.",
      selectionLabel: "Inquiry Topic",
      showOrg: false,
      options: [
        "General Information",
        "Media, Press & Speaking Invitations",
        "CEBOPRENEUR Community Support",
        "Exhibitor Stall Booking",
        "Other Inquiry",
      ],
    },
  };

  function configureFormTab(tabKey, preselectSubstring = "") {
    activeFormTab = FORM_CONFIGS[tabKey] ? tabKey : "enrollment";
    const conf = FORM_CONFIGS[activeFormTab];

    document.querySelectorAll("[data-form-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.formTab === activeFormTab);
    });

    document.getElementById("formHeading").textContent = conf.title;
    document.getElementById("formDesc").textContent = conf.desc;
    document.getElementById("fSelectionLabel").textContent = conf.selectionLabel;

    const selectEl = document.getElementById("fSelection");
    selectEl.innerHTML = conf.options
      .map((opt) => `<option value="${esc(opt)}">${esc(opt)}</option>`)
      .join("");

    if (preselectSubstring) {
      const needle = preselectSubstring.toLowerCase();
      const match = conf.options.find((opt) => opt.toLowerCase().includes(needle));
      if (match) selectEl.value = match;
    }

    const orgWrap = document.getElementById("fOrgWrap");
    const orgLabel = document.getElementById("fOrgLabel");
    if (conf.showOrg) {
      orgWrap.style.display = "flex";
      orgLabel.textContent = conf.orgLabel || "Organization";
    } else {
      orgWrap.style.display = "none";
    }

    const waForm = document.getElementById("whatsappFormLink");
    if (waForm) {
      waForm.href = buildWhatsAppUrl(
        `Assalam-o-Alaikum! I'm reaching out regarding: ${conf.title}${
          selectEl.value ? ` (${selectEl.value})` : ""
        }.`
      );
    }

    const feedback = document.getElementById("formFeedback");
    feedback.classList.remove("show");
  }

  function initForms() {
    configureFormTab("enrollment");

    document.querySelectorAll("[data-form-tab]").forEach((btn) => {
      btn.addEventListener("click", () => configureFormTab(btn.dataset.formTab));
    });

    const form = document.getElementById("ceboDynamicForm");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = data.get("fullName");
      const selection = data.get("selection");
      const city = data.get("city");
      const phone = data.get("phone");
      const email = data.get("email");
      const org = data.get("organization");
      const message = data.get("message");

      const waSummary = [
        `Assalam-o-Alaikum CEBO Pakistan!`,
        `Form: ${FORM_CONFIGS[activeFormTab].title}`,
        `Name: ${name}`,
        `City: ${city}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        selection ? `Selection: ${selection}` : "",
        org ? `Details: ${org}` : "",
        message ? `Message: ${message}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const feedback = document.getElementById("formFeedback");
      feedback.innerHTML = `
        <strong>Thank you, ${esc(name)}!</strong> Your <em>${esc(FORM_CONFIGS[activeFormTab].title)}</em> inquiry has been recorded locally for preview.
        <div style="margin-top:10px;">
          <a href="${esc(buildWhatsAppUrl(waSummary))}" target="_blank" rel="noopener noreferrer" style="color:var(--bg-emerald);font-weight:700;text-decoration:underline;">
            Send this completed inquiry directly on WhatsApp →
          </a>
        </div>
      `;
      feedback.classList.add("show");
      showToast("Inquiry prepared! Ready to send on WhatsApp or connect to backend.");
      form.reset();
    });
  }

  // Global Delegated Click Handlers
  function initDelegation() {
    document.addEventListener("click", (e) => {
      const videoBtn = e.target.closest("[data-open-video]");
      if (videoBtn) {
        e.preventDefault();
        openVideoModal(videoBtn.dataset.openVideo);
        return;
      }

      const syllabusBtn = e.target.closest("[data-open-syllabus]");
      if (syllabusBtn) {
        e.preventDefault();
        openSyllabus(syllabusBtn.dataset.openSyllabus);
        return;
      }

      const enrollBtn = e.target.closest("[data-enroll-course]");
      if (enrollBtn) {
        e.preventDefault();
        configureFormTab("enrollment", enrollBtn.dataset.enrollCourse);
        document.getElementById("forms")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const programLink = e.target.closest("[data-select-program]");
      if (programLink) {
        selectProgramTab(programLink.dataset.selectProgram);
        return;
      }

      const formLink = e.target.closest("[data-select-form]");
      if (formLink) {
        configureFormTab(formLink.dataset.selectForm);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeVideoModal();
        closeSyllabus();
      }
    });
  }

  // Scroll Reveal Observer (with viewport-pass safety net so fast scrolls/anchors never stay hidden)
  function initReveal() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach((el) => {
        if (el.classList.contains("in-view")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 80) {
          el.classList.add("in-view");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );

    els.forEach((el) => io.observe(el));
    revealVisibleOrPassed();
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleOrPassed, 120));
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    initLinks();
    initHeader();
    initMobileMenu();
    renderUniversities();
    renderVideos();
    renderProgramsOverview();
    renderCourseIndex();
    initCourseControls();
    renderNews();
    renderEvents();
    renderActivities();
    initActivityFilters();
    renderOpportunities();
    initTestimonials();
    renderPartnerGrids();
    initSyllabusDrawer();
    initVideoModal();
    initForms();
    initDelegation();
    initReveal();
  });
})();
