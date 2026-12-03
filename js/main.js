(function () {
  const html = document.documentElement;
  const projectsGrid = document.getElementById('projectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const toastEl = document.getElementById('toast');

  // Footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme management
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_theme', next);
    });
  }

  // Mobile nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Flagship tab switcher
  const tabButtons = document.querySelectorAll('.tab-btn');
  const flagshipImg = document.getElementById('flagshipPreviewImg');
  const flagshipCaption = document.getElementById('flagshipCaption');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      if (flagshipImg) flagshipImg.src = btn.dataset.img;
      if (flagshipCaption) flagshipCaption.textContent = btn.dataset.caption;
    });
  });

  // Render projects & counts
  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
  const counts = { all: projects.length, software: 0, ai: 0, embedded: 0 };
  projects.forEach((p) => {
    if (counts[p.category] !== undefined) counts[p.category] += 1;
  });
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTxt('countAll', counts.all);
  setTxt('countSoftware', counts.software);
  setTxt('countAi', counts.ai);
  setTxt('countEmbedded', counts.embedded);

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map((p) => {
        const thumb = p.image
          ? `<div class="project-thumb"><img src="${p.image}" alt="${p.name} preview" loading="lazy" /></div>`
          : `<div class="project-thumb project-thumb-placeholder"><span>${p.badge}</span></div>`;

        const tags = p.tags
          .slice(0, 4)
          .map((t) => `<span>${t}</span>`)
          .join('');

        return `
          <article class="project-card" data-id="${p.id}">
            ${thumb}
            <div class="project-content">
              <div class="project-meta">
                <span class="project-cat">${p.categoryLabel}</span>
                <span class="project-badge">${p.badge}</span>
              </div>
              <h3 class="project-title">${p.name}</h3>
              <p class="project-desc">${p.summary}</p>
              <div class="tech-pills">${tags}</div>
              <div class="project-footer">
                <button type="button" class="details-btn" aria-label="Details for ${p.name}">Details &rarr;</button>
                <a href="${p.url}" target="_blank" rel="noopener" class="repo-link">
                  GitHub &nearr;
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      const id = card.dataset.id;
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        openProjectModal(id);
      });
      const detailsBtn = card.querySelector('.details-btn');
      if (detailsBtn) {
        detailsBtn.addEventListener('click', () => openProjectModal(id));
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('all');

  // Project modal
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalMedia = document.getElementById('modalMedia');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalRepoLink = document.getElementById('modalRepoLink');
  const openFlagshipBtn = document.getElementById('openFlagshipModal');

  function openProjectModal(id) {
    const proj = projects.find((p) => p.id === id);
    if (!proj || !modal) return;

    if (proj.image && modalImg && modalMedia) {
      modalImg.src = proj.image;
      modalImg.alt = `${proj.name} preview`;
      modalMedia.hidden = false;
    } else if (modalMedia) {
      modalMedia.hidden = true;
    }

    if (modalCategory) modalCategory.textContent = `${proj.categoryLabel} · ${proj.badge}`;
    if (modalTitle) modalTitle.textContent = proj.name;
    if (modalSummary) modalSummary.textContent = proj.summary;
    if (modalHighlights) {
      modalHighlights.innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalTags) {
      modalTags.innerHTML = proj.tags.map((t) => `<span>${t}</span>`).join('');
    }
    if (modalRepoLink) {
      modalRepoLink.href = proj.url;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (openFlagshipBtn) {
    openFlagshipBtn.addEventListener('click', () => openProjectModal('el-mostawsaf'));
  }
  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const val = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast('Email copied to clipboard');
      } catch {
        showToast(val);
      }
    });
  }

  // Mailto contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName')?.value.trim() || '';
      const subject = document.getElementById('emailSubject')?.value.trim() || '';
      const body = document.getElementById('emailBody')?.value.trim() || '';
      const fullBody = `Hi Mohamed,\n\n${body}\n\nBest regards,\n${name}`;
      const mailto = `mailto:moo.emad010@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
      window.location.href = mailto;
      showToast('Opening email client...');
    });
  }

  // Reveal animations via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY + 120;
      let current = '';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop) current = sec.getAttribute('id') || '';
      });
      navAnchors.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
    },
    { passive: true }
  );
})();
