(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      switch (character) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        default:
          return '&#39;';
      }
    });
  }

  const ICONS = {
    coffee: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Z"/><path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M7 3v2M11 3v2M15 3v2"/></svg>`,
    envelope: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>`,
    transfer: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14M15 5l3 3-3 3M20 16H6M9 13l-3 3 3 3"/></svg>`,
    send: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg>`,
    search: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    idCard: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="10.5" r="2"/><path d="M5.5 16c.6-1.2 1.7-1.8 3-1.8s2.4.6 3 1.8M14 10h4M14 14h3"/></svg>`,
    workflow: `<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8 8 0 0 1-8 8H5l-2 2V11.5a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><path d="m8.5 11.5 2.3 2.3 4.7-4.7"/></svg>`,
    arrowUpRight: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
    arrowDown: `<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>`,
    close: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    checkSmall: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>`,
    pointer: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l7.1 16 2.2-6.7L20 11 4 4Z"/></svg>`
  };

  /* ---------------------------------------------------------------------
     Project data
     - tools: shown on cards and in the detail view
     - skills: ONLY the skills the project details explicitly support
       (Django, MySQL, Vercel). Tools such as Tailwind CSS and SMTP email
       are not in the skills list, so they are not linked to skill filters.
     --------------------------------------------------------------------- */
  const projects = [
    {
      id: 'iverista',
      number: '01',
      title: 'Iverista',
      category: 'live',
      categoryLabel: 'Live website',
      summary: 'Storefront for a delivery-only coffee and fruit refresher shop.',
      problem:
        'A delivery-only coffee and fruit refresher shop needed a storefront for its menu, categories, and ordering information.',
      solution:
        'A storefront that presents the menu and categories, with ordering information for customers.',
      tools: ['Tailwind CSS', 'Vercel'],
      skills: ['Vercel'],
      cover: './assets/iverista-cover.webp',
      coverAlt:
        'Iverista home page with the headline "Your daily ritual, brewed with love." over a photo of an espresso machine.',
      url: 'https://iverista.vercel.app',
      linkLabel: 'Visit Iverista'
    },
    {
      id: 'at-eagles',
      number: '02',
      title: 'A&T Eagles',
      category: 'live',
      categoryLabel: 'Live website',
      summary: 'Responsive site for attracting clients, with an inquiry form that emails client and admin.',
      problem:
        'The business needed a responsive website to attract clients and collect inquiries.',
      solution:
        'A responsive site with an inquiry form that emails both the client and the admin.',
      tools: ['Tailwind CSS', 'Vercel'],
      skills: ['Vercel'],
      cover: './assets/at-eagles-cover.webp',
      coverWidth: 1600,
      coverHeight: 730,
      coverAlt:
        'A&T Eagles home page with the headline "Hassle-Free BIR Tax Filing, and Bookkeeping for Philippine Businesses" beside a compliance snapshot.',
      url: 'https://at-eagles.vercel.app',
      linkLabel: 'Visit A&T Eagles'
    },
    {
      id: 'internal-transmittal',
      number: '03',
      title: 'Internal Transmittal',
      category: 'company',
      categoryLabel: 'Company system',
      summary: 'Proof of delivery for items that move inside the company.',
      problem:
        'Senders had no proof when receivers said items never arrived.',
      solution:
        'An internal transmittal system where the admin tags items as In transit and Arrived, and the receiver confirms receipt.',
      tools: ['Django', 'MySQL', 'SMTP email'],
      skills: ['Django', 'MySQL'],
      artClass: 'art-lime',
      monogram: 'IT',
      icon: 'transfer'
    },
    {
      id: 'external-transmittal',
      number: '04',
      title: 'External Transmittal',
      category: 'company',
      categoryLabel: 'Company system',
      summary: 'Tracking for items sent outside the company.',
      problem:
        'Items sent outside the company needed to be tracked, with confirmation from external recipients.',
      solution:
        'An external transmittal system that tracks items sent outside the company. External recipients mark them received.',
      tools: ['Django'],
      skills: ['Django'],
      artClass: 'art-teal',
      monogram: 'ET',
      icon: 'send'
    },
    {
      id: 'cdc-picture-finder',
      number: '05',
      title: 'CDC Picture Finder',
      category: 'company',
      categoryLabel: 'Company system',
      summary: 'Top 10 product matches and codes from a design.',
      problem:
        'The old process manually searched 30,000–40,000 products to match a design.',
      solution:
        'A kitchenware picture finder that returns the top 10 matching products and codes from a design.',
      tools: ['Django'],
      skills: ['Django'],
      artClass: 'art-violet',
      monogram: 'PF',
      icon: 'search'
    },
    {
      id: 'hr-id-generator',
      number: '06',
      title: 'HR ID Generator',
      category: 'company',
      categoryLabel: 'Company system',
      summary: 'Form input becomes a print-ready ID PDF.',
      problem:
        'ID creation needed a direct path from form input to a print-ready PDF.',
      solution:
        'A generator where form input becomes a print-ready ID PDF.',
      tools: ['Django'],
      skills: ['Django'],
      artClass: 'art-amber',
      monogram: 'ID',
      icon: 'idCard'
    },
    {
      id: 'pdd-system',
      number: '07',
      title: 'PDD System',
      category: 'company',
      categoryLabel: 'Company system',
      summary: 'Design workflow with real-time chat and final approval.',
      problem:
        'Design work needed a workflow with real-time chat and a clear final approval step.',
      solution:
        'A design workflow with real-time chat and final approval.',
      tools: ['Django'],
      skills: ['Django'],
      artClass: 'art-rose',
      monogram: 'PDD',
      icon: 'workflow',
      wide: true
    }
  ];

  const LINKED_SKILL_NAMES = Array.from(new Set(projects.flatMap((project) => project.skills)));

  /* ---------------------------------------------------------------------
     Projects: cards, filters, and accessible detail dialog
     --------------------------------------------------------------------- */
  const projectGrid = $('#project-grid');
  const projectResults = $('#project-results');
  const filterButtons = $$('.filter-btn');
  const projectDialog = $('#project-dialog');
  const projectDialogContent = $('#project-dialog-content');
  const projectDialogStatus = $('#project-dialog-status');

  let projectItems = [];
  let currentFilter = 'all';
  let activeSkill = null;
  let currentProjectIndex = 0;
  let lastDialogTrigger = null;

  function artTemplate(project, extraClass = '') {
    if (project.cover) {
      return `
        <span
          class="project-art project-art--cover ${extraClass}"
          style="aspect-ratio: ${project.coverWidth || 1600} / ${project.coverHeight || 725}"
        >
          <img
            class="project-cover"
            src="${escapeHtml(project.cover)}"
            alt="${escapeHtml(project.coverAlt || '')}"
            width="${project.coverWidth || 1600}"
            height="${project.coverHeight || 725}"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </span>
      `;
    }

    const caption = project.category === 'live' ? 'Live' : 'System';
    return `
      <span class="project-art ${project.artClass} ${extraClass}">
        <span class="art-index" aria-hidden="true">${project.number} / ${String(projects.length).padStart(2, '0')}</span>
        <span class="art-caption" aria-hidden="true">${caption}</span>
        <span class="art-symbol" aria-hidden="true">${ICONS[project.icon]}</span>
        <span class="art-monogram" aria-hidden="true">${project.monogram}</span>
      </span>
    `;
  }

  function categoryParts(project) {
    return project.category === 'live'
      ? { text: 'text-live', dot: 'bg-live' }
      : { text: 'text-company', dot: 'bg-company' };
  }

  function renderProjectCards() {
    if (!projectGrid) return;

    projectGrid.innerHTML = projects
      .map((project) => {
        const color = categoryParts(project);
        const wideClass = project.wide ? 'md:col-span-2' : '';
        const cardWideClass = project.wide ? 'project-card--wide' : '';
        const tools = project.tools
          .map((tool) => `<span class="tool-chip">${escapeHtml(tool)}</span>`)
          .join('');

        return `
          <article
            class="project-item ${wideClass}"
            data-project-id="${project.id}"
            data-category="${project.category}"
            data-skills="${escapeHtml(project.skills.join(' '))}"
          >
            <button
              type="button"
              class="project-card ${cardWideClass}"
              data-open-project="${project.id}"
              aria-haspopup="dialog"
              aria-label="Open project details: ${escapeHtml(project.title)}"
            >
              ${artTemplate(project)}
              <span class="project-content flex flex-1 flex-col">
                <span class="flex items-center justify-between gap-3">
                  <span class="category-badge ${color.text}">
                    <span class="h-1.5 w-1.5 rounded-full ${color.dot}" aria-hidden="true"></span>
                    ${project.categoryLabel}
                  </span>
                  <span class="arrow-circle" aria-hidden="true">${ICONS.arrowUpRight}</span>
                </span>
                <span class="mt-4 block font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-[1.7rem]">${escapeHtml(project.title)}</span>
                <span class="mt-2.5 block text-sm leading-relaxed text-muted">${escapeHtml(project.summary)}</span>
                <span class="mt-4 flex flex-wrap gap-2">${tools}</span>
                <span class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                  <span class="text-sm font-bold text-ink">Open case study</span>
                  <span class="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Problem · Solution · Tools</span>
                </span>
              </span>
            </button>
          </article>
        `;
      })
      .join('');

    projectItems = $$('.project-item', projectGrid);
    setFilter('all', false);
    applySkillHighlight();
  }

  function setFilter(filter, animate = true) {
    if (!['all', 'live', 'company'].includes(filter)) return;

    currentFilter = filter;
    let visibleCount = 0;

    projectItems.forEach((item, index) => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.hidden = !show;

      if (show) {
        visibleCount += 1;
        if (animate && !prefersReducedMotion && typeof item.animate === 'function') {
          item.animate(
            [
              { opacity: 0, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ],
            {
              duration: 260,
              delay: Math.min(index, 6) * 35,
              easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
              fill: 'backwards'
            }
          );
        }
      }
    });

    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    });

    if (projectResults) {
      projectResults.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}`;
    }
  }

  function dialogTemplate(project) {
    const color = categoryParts(project);
    const tools = project.tools
      .map((tool) => `<span class="tool-chip">${escapeHtml(tool)}</span>`)
      .join('');
    const liveLink = project.url
      ? `
        <a
          href="${project.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-ink underline decoration-live/60 decoration-2 underline-offset-4 transition hover:text-live"
        >
          ${escapeHtml(project.linkLabel)}
          ${ICONS.arrowUpRight}
        </a>
      `
      : '';

    return `
      <div class="p-4 sm:p-5">
        ${artTemplate(project, 'project-art--dialog')}
        <div class="px-2 pb-2 pt-6 sm:px-3 sm:pb-3">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="category-badge ${color.text}">
                <span class="h-1.5 w-1.5 rounded-full ${color.dot}" aria-hidden="true"></span>
                ${project.categoryLabel}
              </span>
              <h2 id="project-dialog-title" class="mt-2 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-4xl">${escapeHtml(project.title)}</h2>
            </div>
            <button type="button" class="icon-btn -mt-1" data-dialog-close aria-label="Close project details">
              ${ICONS.close}
            </button>
          </div>

          <p class="mt-3 max-w-2xl text-base leading-relaxed text-muted">${escapeHtml(project.summary)}</p>

          <dl class="mt-7 grid gap-4 md:grid-cols-2">
            <div class="rounded-2xl border border-line bg-canvas p-5">
              <dt class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-live">Problem</dt>
              <dd class="mt-2.5 text-sm leading-relaxed text-ink sm:text-base">${escapeHtml(project.problem)}</dd>
            </div>
            <div class="rounded-2xl border border-line bg-canvas p-5">
              <dt class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-company">Solution</dt>
              <dd class="mt-2.5 text-sm leading-relaxed text-ink sm:text-base">${escapeHtml(project.solution)}</dd>
            </div>
          </dl>

          <div class="mt-4 rounded-2xl border border-line bg-canvas p-5">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Tools</p>
            <div class="mt-3 flex flex-wrap gap-2">${tools}</div>
            ${liveLink}
          </div>

          <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <button type="button" class="btn btn-secondary btn-sm" data-dialog-nav="-1">← Previous</button>
            <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">${project.number} / ${String(projects.length).padStart(2, '0')}</span>
            <button type="button" class="btn btn-secondary btn-sm" data-dialog-nav="1">Next project →</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDialog(project) {
    if (!projectDialogContent) return;
    projectDialogContent.innerHTML = dialogTemplate(project);
    if (projectDialogStatus) {
      projectDialogStatus.textContent = `Showing project details for ${project.title}.`;
    }
  }

  function closeProjectDialog() {
    if (!projectDialog) return;
    if (typeof projectDialog.close === 'function') {
      projectDialog.close();
    } else {
      projectDialog.removeAttribute('open');
      document.body.classList.remove('dialog-open');
      if (lastDialogTrigger && document.contains(lastDialogTrigger)) {
        lastDialogTrigger.focus({ preventScroll: true });
      }
    }
  }

  function openProject(projectId, trigger) {
    if (!projectDialog || !projectDialogContent) return;
    const index = projects.findIndex((project) => project.id === projectId);
    if (index < 0) return;

    lastDialogTrigger = trigger || document.activeElement;
    currentProjectIndex = index;
    renderDialog(projects[index]);

    if (typeof projectDialog.showModal === 'function') {
      if (!projectDialog.open) projectDialog.showModal();
    } else {
      projectDialog.setAttribute('open', '');
    }

    document.body.classList.add('dialog-open');
    if (projectDialogContent) projectDialogContent.scrollTop = 0;

    const closeButton = $('[data-dialog-close]', projectDialog);
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function navigateDialog(direction) {
    currentProjectIndex =
      (currentProjectIndex + direction + projects.length) % projects.length;
    renderDialog(projects[currentProjectIndex]);
    if (projectDialogContent) projectDialogContent.scrollTop = 0;
    const closeButton = $('[data-dialog-close]', projectDialog);
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function initProjects() {
    if (!projectGrid || !projectDialog) return;

    renderProjectCards();

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => setFilter(button.dataset.filter));
    });

    projectDialog.addEventListener('click', (event) => {
      if (event.target === projectDialog) {
        closeProjectDialog();
        return;
      }

      const closeButton = event.target.closest('[data-dialog-close]');
      if (closeButton) {
        closeProjectDialog();
        return;
      }

      const navButton = event.target.closest('[data-dialog-nav]');
      if (navButton) {
        navigateDialog(Number(navButton.dataset.dialogNav));
      }
    });

    projectDialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (lastDialogTrigger && document.contains(lastDialogTrigger)) {
        lastDialogTrigger.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && projectDialog.open) {
        closeProjectDialog();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Skills: highlight linked projects and show the matching tray
     --------------------------------------------------------------------- */
  const skillPanel = $('#skill-panel');
  const skillButtons = $$('.skill-chip');

  function defaultSkillPanelTemplate() {
    const linkedChips = LINKED_SKILL_NAMES.map(
      (skill) => `<span class="tool-chip">${escapeHtml(skill)}</span>`
    ).join('');
    const linkedText =
      LINKED_SKILL_NAMES.length > 1
        ? `${LINKED_SKILL_NAMES.slice(0, -1).join(', ')}, and ${LINKED_SKILL_NAMES[LINKED_SKILL_NAMES.length - 1]}`
        : LINKED_SKILL_NAMES[0] || '';

    return `
      <div class="flex items-start gap-4">
        <span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-ink" aria-hidden="true">
          ${ICONS.pointer}
        </span>
        <div>
          <p class="section-label">Skill explorer</p>
          <h3 class="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em]">Pick a skill</h3>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-muted">
        Click any skill on the left. Projects that use it will appear here and get a bright outline in the project list.
      </p>
      <div class="mt-5 flex flex-wrap gap-2" aria-hidden="true">${linkedChips}</div>
      <p class="mt-3 text-xs text-muted">${linkedText} link to projects in the details provided.</p>
    `;
  }

  function renderSkillPanel() {
    if (!skillPanel) return;

    if (!activeSkill) {
      skillPanel.innerHTML = defaultSkillPanelTemplate();
      return;
    }

    const matches = projects.filter((project) => project.skills.includes(activeSkill));
    const safeSkill = escapeHtml(activeSkill);

    if (matches.length === 0) {
      skillPanel.innerHTML = `
        <div class="flex items-start gap-4">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-canvas text-ink" aria-hidden="true">
            ${ICONS.pointer}
          </span>
          <div>
            <p class="section-label">Skill selected</p>
            <h3 class="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em]">${safeSkill}</h3>
          </div>
        </div>
        <p class="mt-4 text-sm leading-relaxed text-muted">
          No project in the details provided is linked to this skill.
        </p>
        <p class="mt-3 rounded-2xl border border-line bg-canvas p-4 text-sm leading-relaxed text-muted">
          Linked skills in this portfolio: <strong class="font-semibold text-ink">${escapeHtml(LINKED_SKILL_NAMES.join(', '))}</strong>.
        </p>
        <button type="button" class="btn btn-secondary btn-sm mt-5" data-skill-action="clear">Clear selection</button>
      `;
      return;
    }

    const matchCards = matches
      .map(
        (project) => `
          <button
            type="button"
            class="match-card"
            data-open-project="${project.id}"
            aria-haspopup="dialog"
          >
            <span class="min-w-0">
              <span class="block font-display text-base font-extrabold tracking-[-0.02em]">${escapeHtml(project.title)}</span>
              <span class="mt-0.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">${project.categoryLabel}</span>
            </span>
            <span class="match-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </button>
        `
      )
      .join('');

    skillPanel.innerHTML = `
      <div class="flex items-start gap-4">
        <span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-ink" aria-hidden="true">
          ${ICONS.pointer}
        </span>
        <div>
          <p class="section-label">Skill selected</p>
          <h3 class="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em]">${safeSkill}</h3>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-muted">
        ${matches.length} ${matches.length === 1 ? 'project uses' : 'projects use'} this skill in the details provided.
      </p>
      <div class="mt-5 space-y-2.5">${matchCards}</div>
      <div class="mt-5 flex flex-wrap gap-2">
        <button type="button" class="btn btn-primary btn-sm" data-skill-action="show">Show in projects ${ICONS.arrowDown}</button>
        <button type="button" class="btn btn-secondary btn-sm" data-skill-action="clear">Clear</button>
      </div>
    `;
  }

  function applySkillHighlight() {
    projectItems.forEach((item) => {
      const card = $('.project-card', item);
      if (!card) return;
      const linked = Boolean(activeSkill) && item.dataset.skills.split(' ').includes(activeSkill);
      card.classList.toggle('is-highlighted', linked);
      card.classList.toggle('is-dimmed', Boolean(activeSkill) && !linked);
    });
  }

  function setActiveSkill(skill) {
    if (skill && currentFilter !== 'all') setFilter('all', false);
    activeSkill = skill || null;

    skillButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.skill === activeSkill));
    });

    applySkillHighlight();
    renderSkillPanel();
  }

  function showSkillMatches() {
    if (!activeSkill || !projectGrid) return;

    setFilter('all', false);

    const firstHighlighted = projectItems.find((item) => {
      const card = $('.project-card', item);
      return card && card.classList.contains('is-highlighted');
    });

    projectGrid.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });

    if (firstHighlighted) {
      const card = $('.project-card', firstHighlighted);
      if (card) card.focus({ preventScroll: true });
    }
  }

  function initSkills() {
    if (!skillPanel) return;

    skillButtons.forEach((button) => {
      const skill = button.dataset.skill;
      const count = projects.filter((project) => project.skills.includes(skill)).length;

      if (count > 0) {
        const badge = document.createElement('span');
        badge.className = 'skill-count';
        badge.textContent = String(count);
        badge.setAttribute('aria-label', `${count} linked ${count === 1 ? 'project' : 'projects'}`);
        button.appendChild(badge);
      }

      button.addEventListener('click', () => {
        setActiveSkill(activeSkill === skill ? null : skill);
      });
    });

    skillPanel.addEventListener('click', (event) => {
      const action = event.target.closest('[data-skill-action]');
      if (!action) return;

      event.preventDefault();
      const actionName = action.dataset.skillAction;

      if (actionName === 'show') {
        showSkillMatches();
        return;
      }

      if (actionName === 'clear') {
        const previousSkill = activeSkill;
        setActiveSkill(null);
        const previousButton = skillButtons.find(
          (button) => button.dataset.skill === previousSkill
        );
        if (previousButton) previousButton.focus({ preventScroll: true });
      }
    });

    renderSkillPanel();
  }

  /* Hero stack chips jump to the skills section and select that skill. */
  document.addEventListener('click', (event) => {
    const jump = event.target.closest('[data-skill-jump]');
    if (jump) {
      const skill = jump.dataset.skillJump;
      setActiveSkill(skill);
      const skillSection = document.getElementById('skills');
      if (skillSection) {
        skillSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }
      const skillButton = skillButtons.find((button) => button.dataset.skill === skill);
      if (skillButton) skillButton.focus({ preventScroll: true });
      return;
    }

    const opener = event.target.closest('[data-open-project]');
    if (opener) {
      openProject(opener.dataset.openProject, opener);
    }
  });

  /* ---------------------------------------------------------------------
     Transmittal demo (fake data, client-side only)
     --------------------------------------------------------------------- */
  const DEMO_STEPS = [
    {
      key: 'transit',
      label: 'In transit',
      actor: 'Admin',
      note: 'Admin tagged the package as In transit.'
    },
    {
      key: 'arrived',
      label: 'Arrived',
      actor: 'Admin',
      note: 'Admin tagged the package as Arrived.'
    },
    {
      key: 'received',
      label: 'Received',
      actor: 'Receiver',
      note: 'Receiver confirmed receipt.'
    }
  ];

  const DEMO_STATUS_CLASSES = {
    transit: 'border-live/30 bg-live/10 text-live',
    arrived: 'border-company/30 bg-company/10 text-company',
    received: 'border-ink bg-accent text-accent-ink'
  };

  const DEMO_ACTIONS = [
    {
      label: 'Mark as Arrived',
      actor: 'Acting as admin',
      hint: 'Next: tag the package as Arrived.'
    },
    {
      label: 'Confirm receipt',
      actor: 'Acting as receiver',
      hint: 'Next: the receiver confirms receipt.'
    }
  ];

  function initDemo() {
    const actionButton = $('#demo-action');
    const actionLabel = $('#demo-action-label');
    const actorLabel = $('#demo-actor-label');
    const hint = $('#demo-action-hint');
    const success = $('#demo-success');
    const resetButton = $('#demo-reset');
    const badge = $('#demo-status-badge');
    const statusText = $('#demo-status-text');
    const stepElements = $$('.demo-step', $('#demo'));
    const logList = $('#demo-log');
    const logCount = $('#demo-log-count');

    if (
      !actionButton ||
      !actionLabel ||
      !actorLabel ||
      !hint ||
      !success ||
      !resetButton ||
      !badge ||
      !statusText ||
      !logList ||
      !logCount
    ) {
      return;
    }

    success.setAttribute('tabindex', '-1');

    let demoStep = 0;
    let demoLog = [];

    function formatTime(date) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }

    function makeLogEntry(stepKey) {
      const now = new Date();
      return {
        key: stepKey,
        time: formatTime(now),
        iso: now.toISOString()
      };
    }

    function logEntryTemplate(entry) {
      const step = DEMO_STEPS.find((item) => item.key === entry.key);
      if (!step) return '';
      return `
        <li class="log-entry" data-status="${entry.key}">
          <p class="text-sm font-bold">${step.label}</p>
          <p class="mt-0.5 text-sm text-muted">${step.note}</p>
          <p class="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
            <time datetime="${entry.iso}">${escapeHtml(entry.time)}</time> · ${step.actor}
          </p>
        </li>
      `;
    }

    function updateLogCount() {
      logCount.textContent = `${demoLog.length} ${demoLog.length === 1 ? 'step' : 'steps'}`;
    }

    function renderLog() {
      logList.innerHTML = demoLog.map(logEntryTemplate).join('');
      updateLogCount();
    }

    function appendLog(entry) {
      logList.insertAdjacentHTML('beforeend', logEntryTemplate(entry));
      updateLogCount();
    }

    function renderDemo() {
      const step = DEMO_STEPS[demoStep];
      const isComplete = demoStep === DEMO_STEPS.length - 1;

      badge.className = `status-badge ${DEMO_STATUS_CLASSES[step.key]}`;
      statusText.textContent = step.label;

      stepElements.forEach((element, index) => {
        const isDone = index < demoStep;
        const isActive = index === demoStep;
        element.classList.toggle('is-done', isDone);
        element.classList.toggle('is-active', isActive);

        const marker = $('.demo-marker', element);
        if (marker) {
          marker.innerHTML = isDone || (isActive && index === 2) ? ICONS.checkSmall : String(index + 1);
        }
      });

      if (isComplete) {
        actionButton.hidden = true;
        actorLabel.textContent = 'Demo complete';
        hint.textContent = 'Every step is logged with a timestamp.';
        success.hidden = false;
      } else {
        const action = DEMO_ACTIONS[demoStep];
        actionButton.hidden = false;
        success.hidden = true;
        actionLabel.textContent = action.label;
        actorLabel.textContent = action.actor;
        hint.textContent = action.hint;
      }
    }

    actionButton.addEventListener('click', () => {
      if (demoStep >= DEMO_STEPS.length - 1) return;

      const nextIndex = demoStep + 1;
      const entry = makeLogEntry(DEMO_STEPS[nextIndex].key);
      demoStep = nextIndex;
      demoLog.push(entry);
      appendLog(entry);
      renderDemo();

      if (demoStep === DEMO_STEPS.length - 1) {
        success.focus({ preventScroll: true });
      }
    });

    resetButton.addEventListener('click', () => {
      demoStep = 0;
      demoLog = [makeLogEntry('transit')];
      renderDemo();
      renderLog();
    });

    demoLog = [makeLogEntry('transit')];
    renderDemo();
    renderLog();
  }

  /* ---------------------------------------------------------------------
     Experience timeline
     --------------------------------------------------------------------- */
  function initTimeline() {
    $$('.timeline-toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        const panelId = button.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const item = button.closest('.timeline-item');

        button.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
        if (item) item.classList.toggle('is-open', !expanded);
      });
    });
  }

  /* ---------------------------------------------------------------------
     Theme toggle
     --------------------------------------------------------------------- */
  function initTheme() {
    const root = document.documentElement;
    const button = $('#theme-toggle');
    if (!button) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const getStored = () => {
      try {
        return localStorage.getItem('theme');
      } catch (error) {
        return null;
      }
    };

    function syncButton() {
      const dark = root.classList.contains('dark');
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
    }

    button.addEventListener('click', () => {
      const dark = !root.classList.contains('dark');
      root.classList.add('theme-changing');
      root.classList.toggle('dark', dark);

      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch (error) {}

      syncButton();
      window.setTimeout(() => root.classList.remove('theme-changing'), 320);
    });

    const handleSystemChange = (event) => {
      if (getStored()) return;
      root.classList.toggle('dark', event.matches);
      syncButton();
    };

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleSystemChange);
    }

    syncButton();
  }

  /* ---------------------------------------------------------------------
     Doomsday portrait toggle
     --------------------------------------------------------------------- */
  function initDoomEffect() {
    const card = $('#doom-card');
    const button = $('#doom-toggle');
    const label = $('#doom-toggle-label');
    const plainPhoto = $('#doom-photo-plain');
    const maskedPhoto = $('#doom-photo-masked');
    if (!card || !button) return;

    const shell = $('.doom-shell', card);
    const frame = $('.doom-frame', card);
    const alts = {
      plain: 'Portrait of Iverson C. Cabangis in a blue graduation sash.',
      masked: 'Portrait of Iverson C. Cabangis wearing a silver mask, dark green hooded cloak, and dark chainmail armor with silver clasps.'
    };

    const FLY_IN_MS = 1280;
    const FLY_OFF_MS = 880;
    const LANDING_MS = 950;

    let flightTimer = 0;
    let landingTimer = 0;

    function applyDoom(on) {
      card.dataset.doom = on ? 'on' : 'off';
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', on ? 'Turn doomsday effect off' : 'Turn doomsday effect on');
      if (label) label.textContent = on ? 'Doomsday on' : 'Doomsday off';

      // Only the photo the visitor can see is exposed to screen readers.
      if (plainPhoto) {
        plainPhoto.alt = on ? '' : alts.plain;
        if (on) plainPhoto.setAttribute('aria-hidden', 'true');
        else plainPhoto.removeAttribute('aria-hidden');
      }
      if (maskedPhoto) {
        maskedPhoto.alt = on ? alts.masked : '';
        if (on) maskedPhoto.removeAttribute('aria-hidden');
        else maskedPhoto.setAttribute('aria-hidden', 'true');
      }
    }

    function clearFlight() {
      window.clearTimeout(flightTimer);
      window.clearTimeout(landingTimer);
      card.classList.remove('is-flying-in', 'is-flying-off', 'is-landing');
    }

    function settleFlight(on) {
      card.classList.remove('is-flying-in', 'is-flying-off');
      if (!on) return;

      // Short flare when the mask locks onto the face.
      card.classList.remove('is-landing');
      void card.offsetWidth;
      card.classList.add('is-landing');
      landingTimer = window.setTimeout(() => card.classList.remove('is-landing'), LANDING_MS);
    }

    function playFlight(on) {
      window.clearTimeout(flightTimer);
      window.clearTimeout(landingTimer);
      card.classList.remove('is-flying-in', 'is-flying-off', 'is-landing');
      // Restart the 3D flight when the button is clicked again quickly.
      void card.offsetWidth;
      card.classList.add(on ? 'is-flying-in' : 'is-flying-off');
      flightTimer = window.setTimeout(() => settleFlight(on), on ? FLY_IN_MS : FLY_OFF_MS);
    }

    button.addEventListener('click', () => {
      const next = card.dataset.doom === 'off';
      applyDoom(next);
      if (prefersReducedMotion) {
        clearFlight();
        return;
      }
      playFlight(next);
    });

    applyDoom(card.dataset.doom !== 'off');

    // Pointer tilt and moving warm light, for mouse users without reduced motion.
    if (shell && frame && !prefersReducedMotion) {
      const handlePointer = (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        shell.style.setProperty('--tilt-y', ((x - 0.5) * 7).toFixed(2) + 'deg');
        shell.style.setProperty('--tilt-x', ((0.5 - y) * 6).toFixed(2) + 'deg');
        frame.style.setProperty('--glow-x', (x * 100).toFixed(1) + '%');
        frame.style.setProperty('--glow-y', (y * 100).toFixed(1) + '%');
      };
      const resetPointer = () => {
        shell.style.removeProperty('--tilt-y');
        shell.style.removeProperty('--tilt-x');
        frame.style.removeProperty('--glow-x');
        frame.style.removeProperty('--glow-y');
      };
      card.addEventListener('pointermove', handlePointer);
      card.addEventListener('pointerleave', resetPointer);
      card.addEventListener('pointercancel', resetPointer);
    }
  }

  /* ---------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------- */
  function initMobileMenu() {
    const button = $('#mobile-menu-button');
    const menu = $('#mobile-menu');
    const openIcon = $('#menu-icon-open');
    const closeIcon = $('#menu-icon-close');
    if (!button || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (openIcon) openIcon.classList.toggle('hidden', open);
      if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    }

    button.addEventListener('click', () => {
      setOpen(menu.classList.contains('hidden'));
    });

    $$('a', menu).forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (menu.classList.contains('hidden')) return;
      if (menu.contains(event.target) || button.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        setOpen(false);
        button.focus();
      }
    });

    const desktop = window.matchMedia('(min-width: 768px)');
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', (event) => {
        if (event.matches) setOpen(false);
      });
    }
  }

  /* ---------------------------------------------------------------------
     Scroll progress, header state, and active navigation
     --------------------------------------------------------------------- */
  function initScrollUi() {
    const header = $('#site-header');
    const firstSection = document.getElementById('projects');
    let ticking = false;

    function update() {
      const root = document.documentElement;
      const scrollable = root.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      root.style.setProperty('--progress', progress.toFixed(4));
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

      // The hero is not a tracked section, so clear the nav when it is above
      // the scroll-spy band. Without this, the last section stays active.
      if (firstSection && window.scrollY + window.innerHeight * 0.45 < firstSection.offsetTop) {
        setActiveSection(null);
      }

      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    const sectionIds = ['projects', 'demo', 'skills', 'experience', 'contact'];
    const navLinks = $$('[data-nav-link]');
    const mobileLinks = $$('[data-mobile-link]');

    function setActiveSection(id) {
      navLinks.forEach((link) => {
        const active = link.dataset.navLink === id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });

      mobileLinks.forEach((link) => {
        const active = link.dataset.mobileLink === id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    update();

    if (!('IntersectionObserver' in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */
  function initReveal() {
    const elements = $$('.reveal');
    if (elements.length === 0) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ---------------------------------------------------------------------
     Copy email address
     --------------------------------------------------------------------- */
  function initCopyEmail() {
    const button = $('#copy-email');
    const label = $('#copy-email-label');
    const status = $('#copy-status');
    const emailLink = $('#contact-email-link');
    if (!button || !label || !status || !emailLink) return;

    let resetTimer = null;

    button.addEventListener('click', async () => {
      const email = emailLink.textContent.trim();

      try {
        if (!navigator.clipboard || !window.isSecureContext) {
          throw new Error('Clipboard is not available.');
        }

        await navigator.clipboard.writeText(email);
        label.textContent = 'Copied!';
        status.textContent = `Email address copied: ${email}`;
      } catch (error) {
        label.textContent = 'Copy failed';
        status.textContent = 'Could not copy automatically. Select the email address and copy it.';
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(
        () => {
          label.textContent = 'Copy';
          status.textContent = '';
        },
        2600
      );
    });
  }

  /* ---------------------------------------------------------------------
     Contact form: validation, submit, status
     --------------------------------------------------------------------- */
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    const fields = {
      name: form.elements.namedItem('name'),
      email: form.elements.namedItem('email'),
      message: form.elements.namedItem('message')
    };
    const errors = {
      name: $('#name-error'),
      email: $('#email-error'),
      message: $('#message-error')
    };
    const submitButton = $('#contact-submit');
    const submitLabel = $('#contact-submit-label');
    const submitIcon = $('#contact-submit-icon');
    const submitSpinner = $('#contact-submit-spinner');
    const statusBox = $('#form-status');
    const messageCount = $('#message-count');
    const emailLink = $('#contact-email-link');
    const hpField = form.elements.namedItem('website');

    if (
      !fields.name ||
      !fields.email ||
      !fields.message ||
      !errors.name ||
      !errors.email ||
      !errors.message ||
      !submitButton ||
      !submitLabel ||
      !submitIcon ||
      !submitSpinner ||
      !statusBox ||
      !messageCount
    ) {
      return;
    }

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const fieldNames = ['name', 'email', 'message'];
    let isSubmitting = false;

    function validateField(name) {
      const input = fields[name];
      const value = input.value.trim();
      let message = '';

      if (name === 'name') {
        if (value.length < 2) message = 'Enter your name (at least 2 characters).';
        else if (value.length > 100) message = 'Name must be 100 characters or fewer.';
      }

      if (name === 'email') {
        if (!value) message = 'Enter your email address.';
        else if (value.length > 254 || !EMAIL_RE.test(value)) {
          message = 'Enter a valid email address, such as name@example.com.';
        }
      }

      if (name === 'message') {
        if (!value) message = 'Enter a message.';
        else if (value.length < 10) message = 'Add a little more detail (at least 10 characters).';
        else if (value.length > 3000) message = 'Message must be 3000 characters or fewer.';
      }

      const errorBox = errors[name];

      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorBox.textContent = message;
        errorBox.classList.add('is-visible');
        return false;
      }

      input.removeAttribute('aria-invalid');
      errorBox.textContent = '';
      errorBox.classList.remove('is-visible');
      return true;
    }

    function updateMessageCount() {
      messageCount.textContent = `${fields.message.value.length} / 3000`;
    }

    function showStatus(kind, message) {
      statusBox.hidden = false;
      statusBox.className =
        'mt-5 rounded-2xl border px-4 py-3 text-sm font-medium ' +
        (kind === 'success'
          ? 'border-accent bg-accent/15 text-ink'
          : 'border-live/40 bg-live/10 text-ink');
      statusBox.setAttribute('role', kind === 'success' ? 'status' : 'alert');
      statusBox.textContent = `${message} `;

      const directLink = document.createElement('a');
      directLink.href = emailLink
        ? emailLink.getAttribute('href')
        : 'mailto:your.email@example.com';
      directLink.className = 'font-bold underline underline-offset-2';
      directLink.textContent = emailLink ? emailLink.textContent.trim() : 'your.email@example.com';
      statusBox.appendChild(directLink);
      statusBox.appendChild(document.createTextNode('.'));
    }

    function hideStatus() {
      statusBox.hidden = true;
      statusBox.textContent = '';
    }

    function setSubmitting(busy) {
      isSubmitting = busy;
      submitButton.disabled = busy;
      submitButton.setAttribute('aria-busy', String(busy));
      submitLabel.textContent = busy ? 'Sending…' : 'Send message';
      submitIcon.classList.toggle('hidden', busy);
      submitSpinner.classList.toggle('hidden', !busy);
    }

    fieldNames.forEach((name) => {
      const input = fields[name];

      input.addEventListener('input', () => {
        input.dataset.touched = 'true';
        if (input.getAttribute('aria-invalid') === 'true') validateField(name);
        if (name === 'message') updateMessageCount();
      });

      input.addEventListener('blur', () => {
        if (input.dataset.touched === 'true' || input.value.trim() !== '') {
          validateField(name);
        }
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      hideStatus();

      const results = fieldNames.map((name) => validateField(name));
      if (results.includes(false)) {
        const firstInvalid = fieldNames
          .map((name) => fields[name])
          .find((input) => input.getAttribute('aria-invalid') === 'true');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const senderEmail = fields.email.value.trim();
      setSubmitting(true);

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: fields.name.value.trim(),
            email: senderEmail,
            message: fields.message.value.trim(),
            website: hpField ? hpField.value : ''
          })
        });

        let data = null;
        try {
          data = await response.json();
        } catch (error) {
          data = null;
        }

        if (!response.ok) {
          const serverMessage =
            data && typeof data.error === 'string'
              ? data.error
              : 'The message could not be sent.';
          throw new Error(serverMessage);
        }

        form.reset();
        fieldNames.forEach((name) => {
          delete fields[name].dataset.touched;
          fields[name].removeAttribute('aria-invalid');
          errors[name].textContent = '';
          errors[name].classList.remove('is-visible');
        });
        updateMessageCount();

        showStatus(
          'success',
          'Message sent. Your note is on its way. You can also email me directly at'
        );
      } catch (error) {
        const message =
          error && error.message ? error.message : 'The message could not be sent.';
        showStatus('error', `${message} You can also email me directly at`);
      } finally {
        setSubmitting(false);
      }
    });

    updateMessageCount();
  }

  function initFooterYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initProjects();
  initSkills();
  initDemo();
  initTimeline();
  initTheme();
  initDoomEffect();
  initMobileMenu();
  initScrollUi();
  initReveal();
  initCopyEmail();
  initContactForm();
  initFooterYear();
})();
