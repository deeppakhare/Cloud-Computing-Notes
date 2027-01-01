/* ==========================================================================
   Cloud Computing · 10-Hour Sprint — shared page logic
   Each hour is its own HTML page (index.html, hour-2.html, ...).
   Shared data lives in assets/js/sprint-data.js (window.CLOUD_SPRINT):
     hours:   [{ hour, short, title, href, unlocked, roadmap? }]
     quizzes: { [hour]: { next, pass, items: [...] } }
   Adding an hour:
     1) copy an existing hour page and edit its hero + lesson sections
     2) add its metadata + quiz to assets/js/sprint-data.js, flip unlocked: true
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.CLOUD_SPRINT || { hours: [], quizzes: {} };
  const HOUR_META = Array.isArray(DATA.hours) ? DATA.hours : [];
  const QUIZ_BANK = DATA.quizzes || {};

  /* ---------------------------------------------------------------------
     Tiny helpers
     --------------------------------------------------------------------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, '0');

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function refreshLucide() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }
  }

  let toastTimer = null;
  const toastEl = $('#toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ---------------------------------------------------------------------
     Theme toggle (persists in localStorage across all hour pages)
     --------------------------------------------------------------------- */
  const themeBtn = $('#themeToggle');
  function syncThemeButton() {
    if (!themeBtn) return;
    const isDark = document.documentElement.dataset.theme !== 'light';
    const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
    themeBtn.setAttribute('aria-pressed', String(!isDark));
  }
  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('cloud-sprint-theme', next); } catch (e) {}
      syncThemeButton();
    });
  }

  /* ---------------------------------------------------------------------
     Current hour + shared progress
     --------------------------------------------------------------------- */
  const panel = $('.hour-panel[data-hour]');
  const currentHour = panel ? Number(panel.dataset.hour) : 1;
  let completedHours = store.get('cloud-sprint-completed', []);
  if (!Array.isArray(completedHours)) completedHours = [];

  function metaFor(hour) { return HOUR_META.find((h) => h.hour === hour); }
  function isUnlocked(hour) { const meta = metaFor(hour); return Boolean(meta && meta.unlocked); }
  function hrefFor(meta) { return meta.href || ('hour-' + meta.hour + '.html'); }
  function unlockedCount() { return HOUR_META.filter((h) => h.unlocked).length; }

  /* ---------------------------------------------------------------------
     Shared chrome: header pill, footer, roadmap copy
     --------------------------------------------------------------------- */
  function updateChrome() {
    const live = unlockedCount();
    const total = HOUR_META.length || 10;
    const queued = total - live;

    const pill = $('[data-live-pill]');
    if (pill) pill.textContent = live + (live === 1 ? ' hour live' : ' hours live');

    const foot = $('[data-live-footer]');
    if (foot) foot.textContent = live + ' of ' + total + ' hours live';

    const countEl = $('#unlockCount');
    if (countEl) countEl.textContent = live + ' of ' + total + ' unlocked';

    const copy = $('[data-roadmap-copy]');
    if (copy) {
      if (queued === 0) {
        copy.textContent = 'All ' + total + ' hours are live. Work through them in order or jump to any hour from the sprint map — same theme, same layout, one new set of notes and diagrams per hour.';
      } else {
        const liveText = live <= 1 ? 'Hour 1 is live.' : 'Hours 1–' + live + ' are live.';
        copy.textContent = liveText + ' Each next hour gets its own page as you finish the previous one — same theme, same layout, one new set of notes and diagrams.';
      }
    }

    const queuedEl = $('[data-roadmap-queued]');
    if (queuedEl) {
      if (queued === 0) {
        queuedEl.textContent = live + ' of ' + total + ' live';
        const pillEl = queuedEl.closest('.pill');
        if (pillEl && pillEl.classList.contains('violet')) {
          pillEl.classList.remove('violet');
          pillEl.classList.add('green');
          const oldIcon = pillEl.querySelector('svg, [data-lucide]');
          if (oldIcon) {
            const icon = document.createElement('i');
            icon.setAttribute('data-lucide', 'sparkles');
            icon.setAttribute('aria-hidden', 'true');
            icon.style.width = '11px';
            icon.style.height = '11px';
            oldIcon.replaceWith(icon);
          }
        }
      } else {
        queuedEl.textContent = queued + (queued === 1 ? ' hour queued' : ' hours queued');
      }
    }
  }

  /* ---------------------------------------------------------------------
     Stepper — unlocked hours are real links to their page; locked ones
     are buttons that explain when they unlock.
     --------------------------------------------------------------------- */
  function renderStepper() {
    const stepperEl = $('#stepper');
    if (!stepperEl) return;
    stepperEl.innerHTML = '';

    HOUR_META.forEach((meta) => {
      const unlocked = Boolean(meta.unlocked);
      const done = completedHours.includes(meta.hour);
      const isCurrent = meta.hour === currentHour;
      const inner = '<span class="step-dot">' + (done ? '✓' : pad2(meta.hour)) + '</span>' +
        '<span class="step-label">' + escapeHtml(meta.short) + '</span>';
      let el;

      if (unlocked) {
        el = document.createElement('a');
        el.href = hrefFor(meta);
        el.className = 'step unlocked' + (isCurrent ? ' active' : '') + (done ? ' completed' : '');
        el.setAttribute('aria-label', 'Hour ' + meta.hour + ': ' + meta.title + (isCurrent ? ' — current page' : ''));
        if (isCurrent) el.setAttribute('aria-current', 'page');
        el.title = 'Hour ' + meta.hour + ' — ' + meta.title;
        el.innerHTML = inner;
        if (isCurrent) {
          el.addEventListener('click', (event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
      } else {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'step locked' + (done ? ' completed' : '');
        el.setAttribute('aria-label', 'Hour ' + meta.hour + ': ' + meta.title + ' — locked, notes not added yet');
        el.title = 'Hour ' + meta.hour + ' — ' + meta.title + ' (unlocks when notes are added)';
        el.innerHTML = inner;
        el.addEventListener('click', () => {
          showToast('Hour ' + meta.hour + ' unlocks when its notes are added.');
        });
      }
      stepperEl.appendChild(el);
    });
  }

  /* ---------------------------------------------------------------------
     Roadmap — generated from HOUR_META so every page stays in sync.
     --------------------------------------------------------------------- */
  function renderRoadmap() {
    const grid = $('#roadmapGrid');
    if (!grid) return;
    grid.innerHTML = HOUR_META.filter((meta) => meta.hour > 1).map((meta) => {
      const rm = meta.roadmap || { title: meta.title, desc: '' };
      const desc = rm.desc + (meta.unlocked ? ' — live' : '');
      const num = '<span class="roadmap-num" aria-hidden="true">' + pad2(meta.hour) + '</span>';
      const copy = '<div class="roadmap-copy"><h3>' + escapeHtml(rm.title) + '</h3><p>' + escapeHtml(desc) + '</p></div>';
      if (meta.unlocked) {
        return '<a class="roadmap-card live reveal" href="' + escapeHtml(hrefFor(meta)) + '" aria-label="Hour ' + meta.hour + ': ' + escapeHtml(meta.title) + ' — open this hour">' +
          num + copy + '<span class="roadmap-go" aria-hidden="true">Open <i data-lucide="arrow-up-right"></i></span></a>';
      }
      return '<div class="roadmap-card locked reveal">' + num + copy +
        '<span class="roadmap-lock" aria-hidden="true"><i data-lucide="lock"></i></span></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------------
     TOC (built from h2[id] inside this page's .lesson)
     --------------------------------------------------------------------- */
  let tocObserver = null;
  function setActiveToc(id) {
    if (!panel) return;
    $$('.toc-link', panel).forEach((a) => a.classList.toggle('active', a.dataset.target === id));
  }
  function buildTOC() {
    if (!panel) return;
    const tocEl = $('.toc[data-toc]', panel);
    if (!tocEl) return;
    tocEl.innerHTML = '';
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    const headings = $$('.lesson h2[id]', panel);
    headings.forEach((heading, index) => {
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.className = 'toc-link';
      link.dataset.target = heading.id;
      link.innerHTML = '<span class="toc-num">' + pad2(index + 1) + '</span><span>' + (heading.dataset.toc || heading.textContent) + '</span>';
      link.addEventListener('click', () => setActiveToc(heading.id));
      tocEl.appendChild(link);
    });
    if (!headings.length) return;
    setActiveToc(headings[0].id);
    if ('IntersectionObserver' in window) {
      tocObserver = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveToc(visible[0].target.id);
      }, { rootMargin: '-100px 0px -64% 0px', threshold: 0 });
      headings.forEach((heading) => tocObserver.observe(heading));
    }
  }

  /* ---------------------------------------------------------------------
     Mermaid flowcharts
     --------------------------------------------------------------------- */
  let mermaidReady = false;
  function initMermaid() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: 'base',
      fontFamily: 'Inter, sans-serif',
      themeVariables: {
        darkMode: true,
        background: '#081021',
        primaryColor: '#12203c',
        primaryTextColor: '#eaf2ff',
        primaryBorderColor: '#38bdf8',
        lineColor: '#7dd3fc',
        secondaryColor: '#1e1b4b',
        secondaryTextColor: '#e5edff',
        secondaryBorderColor: '#a78bfa',
        tertiaryColor: '#0b1222',
        tertiaryTextColor: '#dbeafe',
        tertiaryBorderColor: '#334155',
        edgeLabelBackground: '#0b1222',
        clusterBkg: '#0f1a33',
        clusterBorder: '#334155',
        fontSize: '14px'
      },
      flowchart: { curve: 'basis', padding: 14, nodeSpacing: 34, rankSpacing: 42, useMaxWidth: true, htmlLabels: false }
    });
    mermaidReady = true;
  }
  function fontsSettled() {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 2000));
    return Promise.race([document.fonts.ready, timeout]);
  }
  async function renderDiagrams() {
    if (!mermaidReady) return;
    const root = panel || document;
    const nodes = $$('.mermaid', root).filter((el) => el.dataset.processed !== 'true');
    if (!nodes.length) return;
    try {
      // Wait for webfonts so Mermaid measures label widths with the final font.
      await fontsSettled();
      const pending = $$('.mermaid', root).filter((el) => el.dataset.processed !== 'true');
      if (!pending.length) return;
      await window.mermaid.run({ nodes: pending });
    } catch (err) {
      if (window.console) console.warn('Mermaid render failed:', err);
    }
  }

  /* ---------------------------------------------------------------------
     Reveal-on-scroll
     --------------------------------------------------------------------- */
  let revealObserver = null;
  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('in-view'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.04 });
    $$('.reveal').forEach((el) => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     Per-hour checklist (persisted as cloud-sprint-h{N}-checklist)
     --------------------------------------------------------------------- */
  const checklistCache = {};
  function checklistStorageKey(hour) { return 'cloud-sprint-h' + hour + '-checklist'; }
  function getChecklistState(hour) {
    if (!checklistCache[hour]) {
      let state = store.get(checklistStorageKey(hour), {});
      if (!state || typeof state !== 'object' || Array.isArray(state)) state = {};
      checklistCache[hour] = state;
    }
    return checklistCache[hour];
  }
  function syncChecklistUI() {
    if (!panel) return;
    const state = getChecklistState(currentHour);
    let done = 0;
    let total = 0;
    $$('input[data-check]', panel).forEach((cb) => {
      total += 1;
      cb.checked = Boolean(state[cb.dataset.check]);
      const item = cb.closest('.check-item');
      if (item) item.classList.toggle('checked', cb.checked);
      if (cb.checked) done += 1;
    });
    const count = $('[data-check-count]', panel);
    if (count) count.textContent = done + ' / ' + total;
  }
  function setChecklistItem(hour, key, value) {
    if (hour !== currentHour) return;
    const state = getChecklistState(hour);
    state[key] = Boolean(value);
    store.set(checklistStorageKey(hour), state);
    syncChecklistUI();
  }
  document.addEventListener('change', (event) => {
    const cb = event.target && event.target.closest ? event.target.closest('input[data-check]') : null;
    if (!cb || !panel || !panel.contains(cb)) return;
    const state = getChecklistState(currentHour);
    state[cb.dataset.check] = cb.checked;
    store.set(checklistStorageKey(currentHour), state);
    syncChecklistUI();
  });

  /* ---------------------------------------------------------------------
     Summary copy (one button per page)
     --------------------------------------------------------------------- */
  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
    area.remove();
    return copied;
  }
  document.addEventListener('click', (event) => {
    const btn = event.target && event.target.closest ? event.target.closest('[data-copy-summary]') : null;
    if (!btn) return;
    const host = btn.closest('.hour-panel') || panel;
    const list = host ? $('[data-summary-list]', host) : null;
    if (!list) return;
    const hour = host ? Number(host.dataset.hour) : currentHour;
    const items = $$('li', list).map((li, i) => (i + 1) + '. ' + li.textContent.replace(/\s+/g, ' ').trim());
    const text = items.join('\n');
    const onCopied = () => showToast('Hour ' + hour + ' notebook summary copied to clipboard.');
    const onFail = () => showToast('Could not copy automatically — select the summary manually.');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onCopied).catch(() => {
        if (fallbackCopy(text)) onCopied(); else onFail();
      });
    } else if (fallbackCopy(text)) {
      onCopied();
    } else {
      onFail();
    }
  });

  /* ---------------------------------------------------------------------
     Quizzes — one bank per hour, loaded from sprint-data.js
     --------------------------------------------------------------------- */
  function paintScore(score, total, ringEl, valueEl, titleEl, messageEl, hour, pass) {
    const ratio = total ? score / total : 0;
    ringEl.classList.remove('good', 'mid', 'low');
    ringEl.classList.add(score >= pass ? 'good' : ratio >= 0.6 ? 'mid' : 'low');
    valueEl.textContent = String(score);
    let title = '';
    let message = '';
    if (score >= pass && ratio >= 0.9) {
      title = 'Exam-ready.';
      message = 'Outstanding. You know the Hour ' + hour + ' mental model — keep this momentum going.';
    } else if (score >= pass) {
      title = 'Solid work — review your misses.';
      message = 'Reread the sections for the questions you missed, then continue. You cleared the ' + pass + '/' + total + ' target.';
    } else if (ratio >= 0.6) {
      title = 'Almost there — close the gaps.';
      message = 'Reread the weak sections, retake the quiz, and aim for at least ' + pass + '/' + total + ' before moving on.';
    } else {
      title = 'Revisit Hour ' + hour + ' before moving on.';
      message = 'Reread the weak sections and retake the quiz. Aim for at least ' + pass + '/' + total + '.';
    }
    titleEl.textContent = title;
    messageEl.textContent = message;
  }

  function buildQuizMount(mount) {
    const hour = Number(mount.dataset.quiz);
    const bank = QUIZ_BANK[hour];
    if (!bank || !Array.isArray(bank.items) || !bank.items.length) return;
    const total = bank.items.length;
    const pass = bank.pass || Math.ceil(total * 0.8);
    const nextLabel = bank.next || ('Hour ' + (hour + 1));

    mount.innerHTML =
      '<div class="quiz-top">' +
        '<p class="lead" style="margin:0;max-width:56ch">Answer without scrolling back first. Target <strong>' + pass + '/' + total + ' or higher</strong> before moving to ' + nextLabel + '.</p>' +
        '<div class="quiz-meta">' +
          '<span class="pill cyan">' + total + ' questions</span>' +
          '<span class="pill green">Instant score</span>' +
          '<span class="pill violet" data-quiz-best>Best: —</span>' +
        '</div>' +
      '</div>' +
      '<div class="quiz-list" data-quiz-list></div>' +
      '<div class="quiz-actions">' +
        '<button class="btn btn-primary" type="button" data-quiz-submit><i data-lucide="sparkles" aria-hidden="true"></i> Check my answers</button>' +
        '<button class="btn btn-soft" type="button" data-quiz-reset hidden><i data-lucide="rotate-ccw" aria-hidden="true"></i> Try again</button>' +
        '<span class="quiz-hint" data-quiz-hint>Pick one answer per question. Unanswered questions get flagged.</span>' +
      '</div>' +
      '<div class="quiz-result" role="status" aria-live="polite" data-quiz-result>' +
        '<div class="score-ring" data-score-ring><div class="score-value"><span data-score-value>0</span><small>/' + total + '</small></div></div>' +
        '<div class="score-copy"><h3 data-score-title>Result</h3><p data-score-message></p></div>' +
      '</div>';

    const listEl = $('[data-quiz-list]', mount);
    const submitBtn = $('[data-quiz-submit]', mount);
    const resetBtn = $('[data-quiz-reset]', mount);
    const resultEl = $('[data-quiz-result]', mount);
    const hintEl = $('[data-quiz-hint]', mount);
    const ringEl = $('[data-score-ring]', mount);
    const valueEl = $('[data-score-value]', mount);
    const titleEl = $('[data-score-title]', mount);
    const messageEl = $('[data-score-message]', mount);
    const bestBadge = $('[data-quiz-best]', mount);
    const bestKey = 'cloud-sprint-h' + hour + '-best';
    const defaultHint = 'Pick one answer per question. Unanswered questions get flagged.';
    let submitted = false;

    function renderItems() {
      listEl.innerHTML = bank.items.map((item, qi) => {
        const options = item.options.map((opt, oi) =>
          '<label class="quiz-option" data-opt="' + oi + '">' +
            '<input type="radio" name="h' + hour + '-q' + qi + '" value="' + oi + '">' +
            '<span class="quiz-radio" aria-hidden="true"></span>' +
            '<span class="opt-letter" aria-hidden="true">' + 'ABCD'[oi] + '</span>' +
            '<span class="opt-text">' + opt + '</span>' +
          '</label>'
        ).join('');
        return '<article class="quiz-item" data-q="' + qi + '">' +
          '<div class="quiz-q"><span class="quiz-num" aria-hidden="true">' + pad2(qi + 1) + '</span>' +
          '<p id="q-' + hour + '-' + qi + '">' + item.q + '</p></div>' +
          '<div class="quiz-options" role="radiogroup" aria-labelledby="q-' + hour + '-' + qi + '">' + options + '</div>' +
          '<p class="quiz-explain"><strong>Why:</strong> ' + item.why + '</p>' +
        '</article>';
      }).join('');
    }

    function storedBest() {
      const value = Number(store.get(bestKey, 0));
      return Number.isFinite(value) ? Math.min(total, Math.max(0, value)) : 0;
    }
    function refreshBestBadge(score) {
      const best = Math.max(storedBest(), typeof score === 'number' ? score : 0);
      bestBadge.textContent = best > 0 ? 'Best: ' + best + '/' + total : 'Best: —';
    }
    function resetQuiz() {
      submitted = false;
      renderItems();
      listEl.classList.remove('quiz-locked');
      resultEl.classList.remove('show');
      submitBtn.hidden = false;
      resetBtn.hidden = true;
      hintEl.textContent = defaultHint;
    }

    listEl.addEventListener('change', (event) => {
      if (submitted) return;
      const input = event.target.closest('input[type="radio"]');
      if (!input) return;
      const item = input.closest('.quiz-item');
      $$('.quiz-option', item).forEach((label) => label.classList.toggle('selected', label.contains(input)));
      item.classList.remove('needs-answer');
    });

    submitBtn.addEventListener('click', () => {
      if (submitted) return;
      const answers = bank.items.map((_, qi) => {
        const selected = listEl.querySelector('input[name="h' + hour + '-q' + qi + '"]:checked');
        return selected ? Number(selected.value) : null;
      });
      const missing = answers.findIndex((value) => value === null);
      if (missing !== -1) {
        const item = listEl.querySelector('.quiz-item[data-q="' + missing + '"]');
        if (item) {
          item.classList.add('needs-answer');
          item.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.setTimeout(() => item.classList.remove('needs-answer'), 2200);
        }
        showToast('Answer question ' + (missing + 1) + ' before checking.');
        return;
      }

      submitted = true;
      let score = 0;
      bank.items.forEach((item, qi) => {
        const itemEl = listEl.querySelector('.quiz-item[data-q="' + qi + '"]');
        itemEl.classList.add('checked');
        $$('input', itemEl).forEach((input) => { input.disabled = true; });
        $$('.quiz-option', itemEl).forEach((label) => {
          const optIndex = Number(label.dataset.opt);
          label.classList.remove('selected');
          if (optIndex === item.answer) label.classList.add('is-correct');
          if (answers[qi] === optIndex && optIndex !== item.answer) label.classList.add('is-wrong');
        });
        if (answers[qi] === item.answer) score += 1;
      });

      if (score > storedBest()) store.set(bestKey, score);
      refreshBestBadge(score);
      if (score >= pass) setChecklistItem(hour, 'quiz', true);

      ringEl.style.setProperty('--pct', String(Math.round((score / total) * 100)));
      paintScore(score, total, ringEl, valueEl, titleEl, messageEl, hour, pass);
      resultEl.classList.add('show');
      listEl.classList.add('quiz-locked');
      submitBtn.hidden = true;
      resetBtn.hidden = false;
      hintEl.textContent = 'Every answer now shows the correct option and why. Review the misses, then try again.';
      window.setTimeout(() => resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    });

    resetBtn.addEventListener('click', () => {
      resetQuiz();
      const first = $('.quiz-item', listEl);
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    renderItems();
    refreshBestBadge();
  }

  function renderQuizzes() {
    $$('.quiz-mount[data-quiz]').forEach(buildQuizMount);
  }

  /* ---------------------------------------------------------------------
     Hour completion
     --------------------------------------------------------------------- */
  function updateCompleteButtons() {
    $$('[data-complete-hour]').forEach((btn) => {
      const hour = Number(btn.dataset.completeHour);
      const done = completedHours.includes(hour);
      btn.classList.toggle('is-done', done);
      btn.setAttribute('aria-pressed', String(done));
      btn.innerHTML = done
        ? '<i data-lucide="check-circle-2" aria-hidden="true"></i> Hour ' + hour + ' completed'
        : '<i data-lucide="check-circle" aria-hidden="true"></i> Mark Hour ' + hour + ' complete';
    });
    refreshLucide();
  }
  document.addEventListener('click', (event) => {
    const btn = event.target && event.target.closest ? event.target.closest('[data-complete-hour]') : null;
    if (!btn) return;
    const hour = Number(btn.dataset.completeHour);
    const done = completedHours.includes(hour);
    if (done) {
      completedHours = completedHours.filter((h) => h !== hour);
      showToast('Hour ' + hour + ' marked as not completed.');
    } else {
      completedHours = completedHours.concat(hour).filter((h, index, list) => list.indexOf(h) === index);
      showToast('Hour ' + hour + ' complete. Great progress!');
    }
    store.set('cloud-sprint-completed', completedHours);
    renderStepper();
    updateCompleteButtons();
  });

  /* ---------------------------------------------------------------------
     Scroll progress + back-to-top
     --------------------------------------------------------------------- */
  const scrollBar = $('#scrollBar');
  const toTop = $('#toTop');
  let scrollTick = null;
  function updateScrollUI() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    if (scrollBar) scrollBar.style.width = progress + '%';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 700);
    scrollTick = null;
  }
  function requestScrollUpdate() {
    if (scrollTick !== null) return;
    scrollTick = window.requestAnimationFrame(updateScrollUI);
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  function realignHash() {
    const raw = (window.location.hash || '').slice(1);
    if (!raw) return;
    let id = raw;
    try { id = decodeURIComponent(raw); } catch (e) {}
    const target = document.getElementById(id);
    if (!target) return;
    // Diagrams and webfonts can change page height after the browser's first
    // jump, so re-align once everything has rendered.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'start' });
      updateScrollUI();
    }));
  }

  async function boot() {
    renderStepper();
    renderRoadmap();
    renderQuizzes();
    if (panel) syncChecklistUI();
    updateCompleteButtons();
    updateChrome();
    initReveal();
    initMermaid();
    if (panel) buildTOC();
    await renderDiagrams();
    refreshLucide();
    realignHash();
    updateScrollUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
