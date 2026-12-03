/* ============================================================
   Mohamed Emad Fawzy — Portfolio v2 interactions
   Vanilla JS · no dependencies
   ============================================================ */
(function () {
  'use strict';

  /* The URL stays static: strip any #fragment the page was opened with. */
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Footer year ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state + scroll progress + back-to-top ---------- */
  var header = $('.site-header');
  var progress = $('#scrollProgress');
  var backToTop = $('#backToTop');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 12);
    if (backToTop) backToTop.classList.toggle('visible', y > 650);

    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    updateTimeline();
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = $('#navToggle');
  var navLinks = $('#navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav-link', navLinks).forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* In-page anchors: scroll only, never change the URL (no #hash). */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var hash = link.getAttribute('href');
      if (!hash || hash.charAt(0) !== '#') return; // link now points elsewhere (e.g. a repo URL set later): let it work
      e.preventDefault();
      if (hash === '#' || hash === '#top') {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
      var target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- Scrollspy ---------- */
  var spyLinks = $$('.nav-link');
  var sections = spyLinks
    .map(function (l) { return $(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spyLinks.forEach(function (l) {
          l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    // Stagger siblings inside grids for a cascading entrance.
    revealEls.forEach(function (el) {
      var siblings = el.parentElement ? $$('.reveal', el.parentElement) : [];
      var idx = siblings.indexOf(el);
      if (idx > 0) el.style.setProperty('--d', Math.min(idx * 0.09, 0.36) + 's');
    });
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Toggle both ways: animations replay every time a section re-enters view.
        entry.target.classList.toggle('revealed', entry.isIntersecting);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 22% 0px' });
    revealEls.forEach(function (el) { revealer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Animated stat counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (prefersReduced) { el.textContent = target; return; }
    var start = null, dur = 1300;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  var statsRow = $('#statsRow');
  if (statsRow) {
    var statsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (entry.isIntersecting) {
          $$('.stat-num[data-count]', statsRow).forEach(animateCount);
          var grade = $('.stat-grade', statsRow);
          if (grade) { grade.classList.remove('pop'); void grade.offsetWidth; grade.classList.add('pop'); }
        }
      });
    }, { threshold: 0.4 });
    statsObs.observe(statsRow);
  }

  /* ---------- Skill bars ---------- */
  var proficiency = $('#proficiency');
  if (proficiency) {
    var barObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          // Reset so the bars animate again on the next entry.
          $$('.bar-fill', proficiency).forEach(function (fill) { fill.style.width = '0%'; });
          $$('.bar-pct', proficiency).forEach(function (pct) { pct.textContent = '0%'; });
          return;
        }
        $$('.bar-fill', proficiency).forEach(function (fill, i) {
          var level = parseInt(fill.getAttribute('data-level'), 10) || 0;
          window.setTimeout(function () { fill.style.width = level + '%'; }, prefersReduced ? 0 : i * 110);
        });
        $$('.bar-pct', proficiency).forEach(function (pct) {
          var target = parseInt(pct.getAttribute('data-pct'), 10) || 0;
          if (prefersReduced) { pct.textContent = target + '%'; return; }
          var start = null, dur = 1300;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            pct.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + '%';
            if (p < 1) window.requestAnimationFrame(step);
          }
          window.requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.3 });
    barObs.observe(proficiency);
  }

  /* ---------- Timeline draw-on-scroll ---------- */
  var timeline = $('#timeline');
  var timelineFill = $('#timelineFill');
  var timelineItems = timeline ? $$('.timeline-item', timeline) : [];

  function updateTimeline() {
    if (!timeline || !timelineFill) return;
    var rect = timeline.getBoundingClientRect();
    var viewAnchor = window.innerHeight * 0.62;
    var progressRatio = (viewAnchor - rect.top) / rect.height;
    progressRatio = Math.max(0, Math.min(1, progressRatio));
    timelineFill.style.height = (progressRatio * 100) + '%';

    timelineItems.forEach(function (item) {
      var r = item.getBoundingClientRect();
      item.classList.toggle('lit', r.top < viewAnchor);
    });
  }

  /* ---------- Hero particle network ---------- */
  var canvas = $('#heroCanvas');
  if (canvas && !prefersReduced) {
    var ctx = canvas.getContext('2d');
    var hero = $('.hero');
    var particles = [], rafId = null, running = false;
    var mouse = { x: -9999, y: -9999 };
    var DPR = Math.min(window.devicePixelRatio || 1, 2);

    function sizeCanvas() {
      var w = hero.clientWidth, h = hero.clientHeight;
      canvas.width = w * DPR; canvas.height = h * DPR;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      seed(w, h);
    }

    function seed(w, h) {
      var count = Math.max(34, Math.min(88, Math.floor(w * h / 16000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.7 + 0.6,
          orange: Math.random() < 0.32
        });
      }
    }

    function draw() {
      var w = hero.clientWidth, h = hero.clientHeight;
      ctx.clearRect(0, 0, w, h);
      var LINK = 130, MOUSE_LINK = 170;
      var i, j, p, q, dx, dy, dist;

      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        dx = p.x - mouse.x; dy = p.y - mouse.y;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_LINK && dist > 0.01) {
          ctx.strokeStyle = 'rgba(56, 189, 248, ' + (0.35 * (1 - dist / MOUSE_LINK)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }

        for (j = i + 1; j < particles.length; j++) {
          q = particles[j];
          dx = p.x - q.x; dy = p.y - q.y;
          dist = dx * dx + dy * dy;
          if (dist < LINK * LINK) {
            var alpha = 0.16 * (1 - Math.sqrt(dist) / LINK);
            ctx.strokeStyle = 'rgba(110, 160, 255, ' + alpha + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }

        ctx.fillStyle = p.orange ? 'rgba(56, 189, 248, 0.9)' : 'rgba(150, 190, 255, 0.75)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running) rafId = window.requestAnimationFrame(draw);
    }

    function startParticles() { if (!running) { running = true; draw(); } }
    function stopParticles() { running = false; if (rafId) window.cancelAnimationFrame(rafId); }

    sizeCanvas();
    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(sizeCanvas, 180);
    });

    if (finePointer) {
      hero.addEventListener('mousemove', function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      });
      hero.addEventListener('mouseleave', function () { mouse.x = -9999; mouse.y = -9999; });
    }

    // Only animate while the hero is on screen and the tab is visible.
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !document.hidden) startParticles(); else stopParticles();
      });
    }, { threshold: 0.02 }).observe(hero);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopParticles();
    });
  }

  /* ---------- Typing / rotating roles ---------- */
  var typedEl = $('#typedRole');
  if (typedEl) {
    var roles = [
      'Network Engineer',
      'Embedded Systems Developer',
      'Software Engineer',
      'Team Leader — El-Mostawsaf'
    ];
    if (prefersReduced) {
      typedEl.textContent = roles[0];
    } else {
      var roleIdx = 0, charIdx = roles[0].length, deleting = true, pauseTicks = 0;
      typedEl.textContent = roles[0];
      (function typeLoop() {
        var current = roles[roleIdx];
        if (deleting) {
          if (pauseTicks > 0) { pauseTicks--; }
          else {
            charIdx--;
            typedEl.textContent = current.slice(0, Math.max(charIdx, 0));
            if (charIdx <= 0) {
              deleting = false;
              roleIdx = (roleIdx + 1) % roles.length;
            }
          }
          window.setTimeout(typeLoop, charIdx <= 0 ? 350 : 34);
        } else {
          var next = roles[roleIdx];
          charIdx++;
          typedEl.textContent = next.slice(0, charIdx);
          if (charIdx >= next.length) { deleting = true; pauseTicks = 26; }
          window.setTimeout(typeLoop, charIdx >= next.length ? 60 : 62);
        }
      })();
    }
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !prefersReduced) {
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        el.style.transform = 'translate(' + (x * 7) + 'px, ' + (y * 6 - 2) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Button ripple ---------- */
  $$('.btn').forEach(function (btn) {
    btn.addEventListener('pointerdown', function (e) {
      if (prefersReduced) return;
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = d + 'px';
      ripple.style.left = (e.clientX - r.left - d / 2) + 'px';
      ripple.style.top = (e.clientY - r.top - d / 2) + 'px';
      btn.appendChild(ripple);
      window.setTimeout(function () { ripple.remove(); }, 650);
    });
  });

  /* ---------- Projects: render, filter, tilt, modal ---------- */
  var grid = $('#projectsGrid');
  var projects = (window.PROJECTS_DATA || []).slice();

  var CAT_ICONS = {
    software: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"></rect><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"></path><circle cx="12" cy="12" r="2.2"></circle></svg>',
    embedded: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"></path></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function cardHtml(p, idx) {
    var media = p.image
      ? '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + ' preview" loading="lazy" />'
      : '<div class="card-placeholder">' + (CAT_ICONS[p.category] || CAT_ICONS.software) +
        '<span class="ph-repo">' + escapeHtml(p.repo) + '</span></div>';
    var tags = (p.tags || []).slice(0, 4).map(function (t) {
      return '<span>' + escapeHtml(t) + '</span>';
    }).join('');
    return '' +
      '<div class="card-media">' + media +
        (p.badge ? '<span class="card-badge">' + escapeHtml(p.badge) + '</span>' : '') +
      '</div>' +
      '<div class="card-body">' +
        '<span class="card-cat">' + escapeHtml(p.categoryLabel) + '</span>' +
        '<h3>' + escapeHtml(p.name) + '</h3>' +
        '<p class="card-summary">' + escapeHtml(p.summary) + '</p>' +
        '<div class="card-tags">' + tags + '</div>' +
        '<span class="card-more">View details ' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' +
        '</span>' +
      '</div>';
  }

  var cardEls = [];
  if (grid) {
    projects.forEach(function (p, idx) {
      var card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'View details for ' + p.name);
      card.setAttribute('data-category', p.category);
      card.setAttribute('data-id', p.id);
      card.style.setProperty('--d', (idx % 6) * 0.06 + 's');
      card.innerHTML = cardHtml(p, idx);
      grid.appendChild(card);
      cardEls.push(card);

      card.addEventListener('click', function () { openProjectModal(p); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(p); }
      });

      // Pointer-tracked glow + subtle 3D tilt.
      if (finePointer && !prefersReduced) {
        card.addEventListener('mousemove', function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width;
          var py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (px * 100) + '%');
          card.style.setProperty('--my', (py * 100) + '%');
          card.style.transform =
            'perspective(900px) rotateX(' + ((0.5 - py) * 5) + 'deg) rotateY(' + ((px - 0.5) * 5) + 'deg) translateY(-4px)';
        });
        card.addEventListener('mouseleave', function () { card.style.transform = ''; });
      } else {
        card.addEventListener('mousemove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
          card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        });
      }
    });

    // Entrance cascade when the grid first scrolls into view.
    var gridObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        cardEls.forEach(function (c) { c.classList.add('card-in'); });
        gridObs.disconnect();
      });
    }, { threshold: 0.08 });
    gridObs.observe(grid);
  }

  /* ---------- Filter counts + animated filtering ---------- */
  function countBy(cat) {
    return projects.filter(function (p) { return cat === 'all' || p.category === cat; }).length;
  }
  var countMap = { all: '#countAll', software: '#countSoftware', ai: '#countAi', embedded: '#countEmbedded' };
  Object.keys(countMap).forEach(function (cat) {
    var el = $(countMap[cat]);
    if (el) el.textContent = countBy(cat);
  });

  var filterBtns = $$('.filter-btn');
  var emptyMsg = $('#projectsEmpty');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('active')) return;
      filterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var filter = btn.getAttribute('data-filter');
      var visibleCount = 0;

      cardEls.forEach(function (card, i) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        if (match) {
          visibleCount++;
          card.classList.remove('card-hide');
          // Force reflow so the entrance animation replays cleanly.
          void card.offsetWidth;
          card.classList.remove('card-out');
          card.classList.remove('card-in');
          void card.offsetWidth;
          card.style.setProperty('--d', (visibleCount % 6) * 0.05 + 's');
          card.classList.add('card-in');
        } else if (!card.classList.contains('card-hide')) {
          card.classList.add('card-out');
          card.classList.remove('card-in');
          window.setTimeout(function () {
            if (card.classList.contains('card-out')) card.classList.add('card-hide');
          }, prefersReduced ? 0 : 230);
        }
      });
      if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
    });
  });

  /* ---------- Project modal ---------- */
  var modal = $('#projectModal');
  var modalClose = $('#modalClose');
  var lastFocus = null;

  function openProjectModal(p) {
    if (!modal || !p) return;
    lastFocus = document.activeElement;

    var media = $('#modalMedia'), img = $('#modalImg');
    if (p.image) {
      img.src = p.image; img.alt = p.name + ' preview';
      media.hidden = false;
    } else { media.hidden = true; img.removeAttribute('src'); }

    $('#modalCategory').textContent = p.categoryLabel || '';
    $('#modalTitle').textContent = p.name || '';
    $('#modalSummary').textContent = p.summary || '';
    $('#modalHighlights').innerHTML = (p.highlights || []).map(function (h) {
      return '<li>' + escapeHtml(h) + '</li>';
    }).join('');
    $('#modalTags').innerHTML = (p.tags || []).map(function (t) {
      return '<span>' + escapeHtml(t) + '</span>';
    }).join('');
    $('#modalRepoLink').href = p.url || '#';

    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    window.setTimeout(function () { modal.hidden = true; }, prefersReduced ? 0 : 280);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeProjectModal(); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) closeProjectModal();
  });

  var flagshipBtn = $('#openFlagshipModal');
  if (flagshipBtn) {
    flagshipBtn.addEventListener('click', function () {
      var flagship = projects.filter(function (p) { return p.id === 'el-mostawsaf'; })[0];
      openProjectModal(flagship || projects[0]);
    });
  }

  /* ---------- Flagship preview tabs ---------- */
  var previewImg = $('#flagshipPreviewImg');
  if (previewImg) {
    var initFrame = previewImg.closest('.flagship-frame');
    if (initFrame) initFrame.style.setProperty('--frame-bg', 'url("' + previewImg.src + '")');
  }
  var caption = $('#flagshipCaption');
  $$('.tab-btn').forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (tab.classList.contains('active')) return;
      $$('.tab-btn').forEach(function (t) {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      var swap = function () {
        var frame = previewImg.closest('.flagship-frame');
        if (frame) {
          frame.classList.toggle('is-portrait', tab.getAttribute('data-fit') === 'portrait');
          frame.style.setProperty('--frame-bg', 'url("' + new URL(tab.getAttribute('data-img'), document.baseURI).href + '")');
        }
        previewImg.src = tab.getAttribute('data-img');
        if (caption) caption.textContent = tab.getAttribute('data-caption');
        previewImg.classList.remove('fading');
      };
      if (prefersReduced || !previewImg) { swap(); return; }
      previewImg.classList.add('fading');
      window.setTimeout(swap, 200);
    });
  });

  /* ---------- Toast ---------- */
  var toast = $('#toast'), toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  /* ---------- Copy email ---------- */
  var copyBtn = $('#copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-copy');
      function done() {
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('copied');
        showToast('Email copied to clipboard');
        window.setTimeout(function () {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () { fallbackCopy(email); done(); });
      } else { fallbackCopy(email); done(); }
    });
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
    ta.remove();
  }

  /* ---------- Contact form -> mailto draft ---------- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('#senderName') || {}).value || '';
      var subject = ($('#emailSubject') || {}).value || '';
      var body = ($('#emailBody') || {}).value || '';
      var fullBody = body + '\n\n— ' + name;
      window.location.href = 'mailto:moo.emad010@outlook.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(fullBody);
      showToast('Opening your email app…');
    });
  }

  /* ---------- Initial paint ---------- */
  updateTimeline();
  onScroll();
})();
