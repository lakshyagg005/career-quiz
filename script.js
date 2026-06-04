/* ═══════════════════════════════════════════════════════════
   CAREER COMPASS — script.js
   Vanilla ES6 | Production Ready
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────
   QUIZ DATA — 25 Questions
───────────────────────────────────────────────────────── */
const QUESTIONS = [
  {
    category: 'Personality',
    question: 'When facing a difficult challenge, what excites you the most?',
    answers: [
      { text: 'Designing a technical system or algorithm to solve it',      scores: { tech: 3, data: 2 } },
      { text: 'Rallying a team and guiding everyone toward a shared goal',  scores: { business: 3, leadership: 2 } },
      { text: 'Developing a creative or visual solution that stands out',   scores: { creative: 3, design: 2 } },
      { text: 'Directly helping the person or community affected by it',    scores: { healthcare: 2, education: 2, legal: 1 } },
    ],
  },
  {
    category: 'Interests',
    question: 'Which of these activities would you happily do for free on a weekend?',
    answers: [
      { text: 'Building a personal app, script, or automation tool',       scores: { tech: 3, devops: 2 } },
      { text: 'Sketching logos, designing posters, or editing videos',      scores: { creative: 3, design: 2, content: 2 } },
      { text: 'Reading legal cases, financial reports, or business news',   scores: { legal: 2, finance: 2, business: 1 } },
      { text: 'Volunteering, tutoring, or working with local communities',  scores: { education: 2, healthcare: 2 } },
    ],
  },
  {
    category: 'Technology',
    question: 'How do you feel about writing code or working with software tools?',
    answers: [
      { text: 'I love it — coding is one of my strongest skills',           scores: { tech: 4, data: 2, devops: 2 } },
      { text: 'I am comfortable using software but prefer non-coding work', scores: { business: 2, design: 2, content: 1 } },
      { text: 'I work with data and analytical tools more than code',       scores: { data: 3, finance: 2, business: 1 } },
      { text: 'I avoid technical tools and prefer hands-on or field work',  scores: { engineering: 2, healthcare: 2, education: 1 } },
    ],
  },
  {
    category: 'Problem Solving',
    question: 'You are given an ambiguous problem with no clear answer. Your first instinct is to:',
    answers: [
      { text: 'Break it into smaller components and prototype a solution',  scores: { tech: 3, data: 2, engineering: 1 } },
      { text: 'Research precedents, regulations, or existing frameworks',   scores: { legal: 3, finance: 2, business: 1 } },
      { text: 'Interview stakeholders and map the human journey involved',  scores: { design: 3, business: 2, content: 1 } },
      { text: 'Draft a plan, form a team, and assign responsibilities',     scores: { business: 3, leadership: 2 } },
    ],
  },
  {
    category: 'Work Style',
    question: 'Which work environment brings out your best performance?',
    answers: [
      { text: 'Quiet, focused, deep-work sessions with minimal interruptions', scores: { tech: 2, data: 3, finance: 1 } },
      { text: 'Fast-paced, creative studio with lots of collaboration',         scores: { creative: 3, design: 2, content: 2 } },
      { text: 'Structured corporate or institutional environment',               scores: { legal: 2, finance: 3, engineering: 1 } },
      { text: 'Dynamic environment with client meetings and field visits',       scores: { business: 2, healthcare: 2, education: 2 } },
    ],
  },
  {
    category: 'Leadership',
    question: 'When working in a group project, you naturally tend to:',
    answers: [
      { text: 'Take ownership, set the roadmap, and keep the team accountable', scores: { business: 3, leadership: 3 } },
      { text: 'Handle the most complex technical parts of the project',          scores: { tech: 3, data: 2 } },
      { text: 'Design the presentation, visuals, or communication strategy',     scores: { creative: 3, design: 2, content: 1 } },
      { text: 'Mediate disagreements and make sure everyone is heard',           scores: { education: 2, healthcare: 1, legal: 2 } },
    ],
  },
  {
    category: 'Creativity',
    question: 'Which statement best describes your creative process?',
    answers: [
      { text: 'I express creativity through elegant code and system design',   scores: { tech: 2, design: 2, data: 1 } },
      { text: 'I thrive making visual and multimedia content for audiences',    scores: { creative: 4, content: 3, design: 2 } },
      { text: 'I craft persuasive arguments, proposals, or narratives',         scores: { legal: 2, business: 2, content: 2 } },
      { text: 'I find creativity in solving physical or structural problems',   scores: { engineering: 3, architecture: 2 } },
    ],
  },
  {
    category: 'Interests',
    question: 'Which field of knowledge genuinely fascinates you the most?',
    answers: [
      { text: 'Artificial intelligence, machine learning, and data systems',   scores: { tech: 3, data: 3, ai: 3 } },
      { text: 'Human biology, medicine, mental health, or social care',        scores: { healthcare: 4 } },
      { text: 'Business strategy, markets, startups, and entrepreneurship',    scores: { business: 3, finance: 2, leadership: 2 } },
      { text: 'Art, design, storytelling, photography, or filmmaking',         scores: { creative: 4, content: 3, design: 2 } },
    ],
  },
  {
    category: 'Career Motivation',
    question: 'What motivates you most when thinking about your future career?',
    answers: [
      { text: 'Building products or technologies that millions of people use', scores: { tech: 3, business: 2, ai: 2 } },
      { text: 'Earning a prestigious, stable, and respected professional role', scores: { legal: 3, finance: 2, healthcare: 2 } },
      { text: 'Having creative freedom and building a personal brand',          scores: { creative: 3, content: 3, design: 2 } },
      { text: 'Making a direct, meaningful difference in other lives',          scores: { education: 3, healthcare: 2, legal: 1 } },
    ],
  },
  {
    category: 'Technology',
    question: 'How do you feel about working with data, statistics, or numbers?',
    answers: [
      { text: 'I love it — analysing datasets and finding patterns excites me', scores: { data: 4, finance: 2, ai: 2 } },
      { text: 'I prefer building systems over studying the data they produce',  scores: { tech: 3, devops: 2 } },
      { text: 'I use numbers for business decisions but am not deeply analytical', scores: { business: 2, finance: 2 } },
      { text: 'I rarely work with numerical data in my ideal role',              scores: { creative: 2, education: 1, legal: 1 } },
    ],
  },
  {
    category: 'Problem Solving',
    question: 'A startup offers you an early-stage role. What would you most want to build?',
    answers: [
      { text: 'The core product — its algorithms, infrastructure, and backend', scores: { tech: 3, devops: 2, ai: 2 } },
      { text: 'The go-to-market strategy, pricing, and customer acquisition',    scores: { business: 3, leadership: 2 } },
      { text: 'The brand identity, website, and social media presence',          scores: { creative: 3, design: 2, content: 2 } },
      { text: 'The legal structure, contracts, and compliance framework',        scores: { legal: 3, finance: 2 } },
    ],
  },
  {
    category: 'Communication',
    question: 'Which communication style feels most natural to you?',
    answers: [
      { text: 'Writing documentation, technical reports, or research papers',  scores: { data: 2, tech: 2, legal: 1 } },
      { text: 'Pitching ideas, negotiating deals, and persuading audiences',   scores: { business: 3, leadership: 2, content: 1 } },
      { text: 'Teaching, explaining, or breaking down complex topics clearly', scores: { education: 4, healthcare: 1 } },
      { text: 'Creating visual stories through design, video, or social media',scores: { creative: 3, content: 3, design: 2 } },
    ],
  },
  {
    category: 'Learning Style',
    question: 'How do you most enjoy acquiring new skills?',
    answers: [
      { text: 'Building real projects and learning through code and iteration',  scores: { tech: 3, data: 2 } },
      { text: 'Taking structured professional courses, certifications, exams',   scores: { finance: 2, legal: 2, healthcare: 2 } },
      { text: 'Watching tutorials, practising design tools, and experimenting',  scores: { creative: 3, design: 2, content: 2 } },
      { text: 'Reading case studies, attending seminars, and shadowing experts', scores: { business: 2, education: 2, engineering: 1 } },
    ],
  },
  {
    category: 'Personality',
    question: 'Which of these best describes how your closest friends see you?',
    answers: [
      { text: 'The logical problem-solver who always has a technical fix',      scores: { tech: 3, data: 2 } },
      { text: 'The born leader who takes charge and gets things done',          scores: { business: 3, leadership: 3 } },
      { text: 'The creative soul with a unique vision and aesthetic sense',     scores: { creative: 3, design: 3, content: 2 } },
      { text: 'The empathetic listener who genuinely cares for others',        scores: { healthcare: 2, education: 3, legal: 1 } },
    ],
  },
  {
    category: 'Work Style',
    question: 'When a project deadline is approaching, you typically:',
    answers: [
      { text: 'Optimise your system, run tests, and document everything cleanly', scores: { tech: 2, devops: 2, data: 2 } },
      { text: 'Rally the team, reassign tasks, and keep stakeholders informed',   scores: { business: 3, leadership: 3 } },
      { text: 'Pull an all-nighter polishing the creative output to perfection',  scores: { creative: 2, design: 2, content: 2 } },
      { text: 'Review your calculations, verify compliance, and audit your work', scores: { finance: 3, legal: 2, engineering: 2 } },
    ],
  },
  {
    category: 'Interests',
    question: 'Which of these industries genuinely excites you to work in?',
    answers: [
      { text: 'Big Tech, AI research, or deep-tech startups',                  scores: { tech: 3, ai: 3, data: 2 } },
      { text: 'Healthcare, pharmaceuticals, or medical research',               scores: { healthcare: 4 } },
      { text: 'Media, entertainment, advertising, or fashion',                  scores: { creative: 3, content: 3, design: 2 } },
      { text: 'Infrastructure, construction, or manufacturing',                 scores: { engineering: 4, architecture: 2 } },
    ],
  },
  {
    category: 'Technology',
    question: 'How comfortable are you with cloud platforms, servers, and deployment pipelines?',
    answers: [
      { text: 'Very comfortable — I manage or build cloud infrastructure',      scores: { devops: 4, tech: 2 } },
      { text: 'Somewhat comfortable — I deploy apps but avoid deep infra work', scores: { tech: 2, data: 1 } },
      { text: 'I understand the concepts but prefer product or design work',    scores: { business: 1, design: 1 } },
      { text: 'This is outside my area of interest entirely',                   scores: { creative: 1, legal: 1, healthcare: 1, education: 1 } },
    ],
  },
  {
    category: 'Career Motivation',
    question: 'Which statement about success resonates with you most deeply?',
    answers: [
      { text: 'Success means building scalable technology that outlasts me',    scores: { tech: 3, ai: 2, devops: 1 } },
      { text: 'Success means financial security, prestige, and peer respect',   scores: { finance: 3, legal: 2, healthcare: 2 } },
      { text: 'Success means creative legacy — work people remember forever',   scores: { creative: 3, content: 3, design: 2 } },
      { text: 'Success means transforming the lives of people I serve',         scores: { education: 3, healthcare: 2 } },
    ],
  },
  {
    category: 'Leadership',
    question: 'If you were leading a company, what type of leader would you be?',
    answers: [
      { text: 'A visionary founder — bold bets, disruption, high ambition',     scores: { business: 3, leadership: 3, tech: 1 } },
      { text: 'An analytical leader — data-driven, precise, methodical',        scores: { data: 3, finance: 2, business: 1 } },
      { text: 'A creative director — culture, brand, story, and experience',    scores: { creative: 3, design: 2, content: 2 } },
      { text: 'A servant leader — empowering teams and serving stakeholders',   scores: { education: 2, healthcare: 2, legal: 1 } },
    ],
  },
  {
    category: 'Creativity',
    question: 'When you imagine your ideal creative output, it looks like:',
    answers: [
      { text: 'An elegant codebase, machine learning model, or data pipeline',  scores: { tech: 3, ai: 2, data: 2 } },
      { text: 'A viral social campaign, brand identity, or video series',        scores: { creative: 3, content: 3, design: 2 } },
      { text: 'A published research paper, legal argument, or audit report',    scores: { legal: 2, finance: 2, data: 1 } },
      { text: 'A physical structure, medical solution, or engineered system',   scores: { engineering: 3, healthcare: 2, architecture: 2 } },
    ],
  },
  {
    category: 'Communication',
    question: 'You are presenting your work to a senior audience. You feel most confident when:',
    answers: [
      { text: 'Walking them through a technical demo or data visualisation',     scores: { tech: 2, data: 3 } },
      { text: 'Delivering a polished pitch deck with strategy and financials',   scores: { business: 3, finance: 2, leadership: 2 } },
      { text: 'Showing a visual portfolio, prototype, or creative concept',      scores: { design: 3, creative: 2, content: 2 } },
      { text: 'Explaining procedures, outcomes, or findings with empathy',       scores: { healthcare: 2, education: 3, legal: 1 } },
    ],
  },
  {
    category: 'Interests',
    question: 'Which of these courses sounds most exciting to you right now?',
    answers: [
      { text: 'Deep Learning, System Design, or Kubernetes Mastery',             scores: { tech: 3, ai: 2, devops: 2 } },
      { text: 'Brand Strategy, Growth Marketing, or Venture Capital',            scores: { business: 3, creative: 1, finance: 2 } },
      { text: 'UI/UX Fundamentals, Film Editing, or Social Media Creation',      scores: { design: 3, creative: 3, content: 2 } },
      { text: 'Medical Ethics, Constitutional Law, or Structural Engineering',   scores: { healthcare: 2, legal: 3, engineering: 2 } },
    ],
  },
  {
    category: 'Learning Style',
    question: 'You learn a new professional concept best by:',
    answers: [
      { text: 'Coding a project from scratch and debugging until it works',     scores: { tech: 3, data: 2 } },
      { text: 'Running a real business experiment and measuring the outcome',   scores: { business: 3, leadership: 2, finance: 1 } },
      { text: 'Creating something — a design, video, article, or campaign',     scores: { creative: 3, content: 3, design: 2 } },
      { text: 'Studying detailed theory, reading textbooks, and taking exams',  scores: { legal: 2, finance: 2, healthcare: 2, engineering: 1 } },
    ],
  },
  {
    category: 'Problem Solving',
    question: 'When your team hits a crisis, what role do you instinctively play?',
    answers: [
      { text: 'Diagnosing the root cause technically and deploying a fix fast',  scores: { tech: 3, devops: 3, data: 1 } },
      { text: 'Staying calm, taking charge, and organising the recovery plan',   scores: { business: 3, leadership: 3 } },
      { text: 'Finding a creative workaround nobody else had thought of yet',    scores: { creative: 2, design: 2, content: 1, tech: 1 } },
      { text: 'Making sure people are safe, supported, and legally protected',   scores: { legal: 2, healthcare: 2, education: 1 } },
    ],
  },
  {
    category: 'Career Motivation',
    question: 'Ten years from now, which headline would make you proudest?',
    answers: [
      { text: '"Engineer builds AI system that revolutionises an entire industry"',   scores: { ai: 3, tech: 3, data: 2 } },
      { text: '"Entrepreneur takes company from zero to a billion-dollar exit"',      scores: { business: 4, leadership: 3, finance: 1 } },
      { text: '"Creative director wins global award for groundbreaking design work"', scores: { creative: 4, design: 3, content: 2 } },
      { text: '"Professional transforms thousands of lives through dedicated service"',scores: { education: 3, healthcare: 3, legal: 2 } },
    ],
  },
];

/* ─────────────────────────────────────────────────────────
   CAREER SCORE MAPPING
   Maps internal score keys → career IDs with weights
───────────────────────────────────────────────────────── */
const CAREER_SCORE_MAP = {
  'ai-engineer':             { ai: 4, tech: 3, data: 2 },
  'machine-learning-engineer':{ ai: 3, tech: 3, data: 3 },
  'software-engineer':       { tech: 4, devops: 1, data: 1 },
  'full-stack-developer':    { tech: 4, design: 1, devops: 1 },
  'data-scientist':          { data: 4, ai: 3, tech: 2 },
  'data-analyst':            { data: 4, finance: 2, business: 1 },
  'cybersecurity-analyst':   { tech: 3, devops: 3, data: 1 },
  'devops-engineer':         { devops: 4, tech: 3 },
  'cloud-engineer':          { devops: 4, tech: 3, data: 1 },
  'product-manager':         { business: 3, leadership: 3, design: 1, tech: 1 },
  'startup-founder':         { leadership: 4, business: 4, finance: 1 },
  'business-analyst':        { business: 3, data: 2, finance: 2, leadership: 1 },
  'sales-manager':           { leadership: 3, business: 3, content: 1 },
  'chartered-accountant':    { finance: 4, data: 2, legal: 1 },
  'ui-ux-designer':          { design: 4, creative: 3, tech: 1 },
  'graphic-designer':        { design: 4, creative: 4, content: 1 },
  'digital-marketer':        { content: 3, creative: 2, business: 2, data: 1 },
  'content-creator':         { content: 4, creative: 4, design: 1 },
  'video-editor':            { content: 3, creative: 4, design: 2 },
  'doctor':                  { healthcare: 4, data: 1, legal: 1 },
  'lawyer':                  { legal: 4, leadership: 2, business: 1 },
  'teacher':                 { education: 4, leadership: 2, content: 1 },
  'architect':               { architecture: 3, engineering: 3, design: 2, creative: 1 },
  'mechanical-engineer':     { engineering: 4, tech: 2, data: 1 },
  'civil-engineer':          { engineering: 4, architecture: 2, data: 1 },
};

/* ─────────────────────────────────────────────────────────
   CAREER DESCRIPTIONS
───────────────────────────────────────────────────────── */
const CAREER_DESCRIPTIONS = {
  'ai-engineer':             'You design and build intelligent systems — from natural language models to computer vision pipelines. Your analytical mind and love for cutting-edge technology make you a natural fit for the fastest-growing field in the world.',
  'machine-learning-engineer':'You train, optimise, and deploy machine learning models at scale. Your strength lies at the intersection of mathematics, programming, and real-world problem solving.',
  'software-engineer':       'You build the digital products the world runs on. Your logical thinking, attention to detail, and passion for elegant code make software engineering your ideal arena.',
  'full-stack-developer':    'You command both the front end and back end, building complete applications from pixel to database. Your versatility and broad technical range make you indispensable to any team.',
  'data-scientist':          'You extract hidden insight from complex datasets to drive critical decisions. Your love of statistics, machine learning, and storytelling through data sets you apart.',
  'data-analyst':            'You turn raw numbers into actionable intelligence. Your methodical approach, comfort with data tools, and business acumen help organisations understand what is actually happening.',
  'cybersecurity-analyst':   'You protect systems, networks, and people from digital threats. Your sharp analytical mind and passion for staying one step ahead of attackers make cybersecurity your natural domain.',
  'devops-engineer':         'You bridge development and operations — automating pipelines, managing cloud infrastructure, and ensuring software ships reliably at scale.',
  'cloud-engineer':          'You architect and manage the cloud infrastructure that powers modern businesses. Your deep technical knowledge and systems thinking make cloud engineering your calling.',
  'product-manager':         'You sit at the intersection of technology, design, and business — defining what gets built and why. Your leadership, empathy, and strategic vision drive product success.',
  'startup-founder':         'You have the bold vision, risk tolerance, and leadership energy of a true entrepreneur. Building companies from scratch, rallying teams, and disrupting markets is where you come alive.',
  'business-analyst':        'You bridge business problems with data-driven solutions. Your analytical mindset, stakeholder communication skills, and process thinking make you the engine behind smart decisions.',
  'sales-manager':           'You inspire teams, build client relationships, and drive revenue growth. Your charisma, resilience, and natural persuasiveness make sales leadership your power zone.',
  'chartered-accountant':    'You bring financial precision, regulatory expertise, and deep analytical skill to organisations. Your detail-oriented nature and love of structured problem solving make CA your ideal path.',
  'ui-ux-designer':          'You craft digital experiences that feel intuitive, beautiful, and human. Your empathy for users, sharp aesthetic sense, and systems thinking make UX design your natural home.',
  'graphic-designer':        'You communicate ideas through visual language — colour, typography, form, and composition. Your artistic instincts and creative drive are built for design.',
  'digital-marketer':        'You build brands, grow audiences, and drive conversions through data and creativity. Your blend of analytical thinking and creative flair is exactly what modern marketing demands.',
  'content-creator':         'You turn ideas into engaging content that captures attention and builds communities. Your storytelling ability, creativity, and audience instinct are your superpowers.',
  'video-editor':            'You shape raw footage into compelling narratives through rhythm, pacing, and visual storytelling. Your creative eye and technical precision make video editing your craft.',
  'doctor':                  'You are driven by a deep commitment to human health, evidence-based care, and helping others. Your scientific curiosity, empathy, and resilience are the foundations of a remarkable medical career.',
  'lawyer':                  'You have a sharp analytical mind, a gift for persuasion, and a passion for justice. The law rewards your ability to construct arguments, interpret complexity, and advocate with conviction.',
  'teacher':                 'You have a rare ability to communicate, inspire, and empower others to grow. Your patience, empathy, and passion for knowledge make teaching one of the most impactful careers you could choose.',
  'architect':               'You blend engineering precision with artistic vision to create spaces people live and work in. Your spatial thinking, creativity, and problem-solving instincts are built for architecture.',
  'mechanical-engineer':     'You design and build the physical systems that power the world — from engines to medical devices. Your love of how things work and your problem-solving discipline make mechanical engineering your field.',
  'civil-engineer':          'You plan, design, and build the infrastructure society depends on. Your analytical rigour, spatial reasoning, and passion for lasting impact make civil engineering your calling.',
};

/* ─────────────────────────────────────────────────────────
   STATE
───────────────────────────────────────────────────────── */
const state = {
  currentQuestion: 0,
  answers: {},
  results: null,
  activeFilter: 'all',
};

/* ─────────────────────────────────────────────────────────
   DOM HELPERS
───────────────────────────────────────────────────────── */
const $ = (selector, ctx = document) => ctx.querySelector(selector);
const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

/* ─────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar      = $('#navbar');
  const hamburger   = $('#nav-hamburger');
  const navLinks    = $('#nav-links');
  const allNavLinks = $$('#nav-links a');

  if (!navbar) return;

  // Scroll class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
 if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    navLinks.classList.toggle('nav-open', !isOpen);
  });
 }

  // Close menu on link click
  allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (hamburger) {
      hamburger.setAttribute('aria-expanded', 'false');
    }

    if (navLinks) {
      navLinks.classList.remove('nav-open');
    }
  });
});
}

/* ─────────────────────────────────────────────────────────
   FOOTER YEAR
───────────────────────────────────────────────────────── */
function initFooterYear() {
  const el = $('#footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ─────────────────────────────────────────────────────────
   CAREER GRID
───────────────────────────────────────────────────────── */
function renderCareerGrid(filter = 'all') {
  const grid    = $('#career-grid');
  const careers = window.__careers || [];
  if (!grid) return;

  const filtered = filter === 'all'
    ? careers
    : careers.filter(c => c.category === filter);

  grid.innerHTML = filtered.map(career => `
    <article class="career-card" role="listitem" data-category="${career.category}" data-pdf="${career.pdf}">
      <div class="career-card-category">${career.category}</div>
      <div class="career-card-name">${career.name}</div>
      <div class="career-card-arrow" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </article>
  `).join('');
}

function initCareerFilters() {
  const filterContainer = $('.career-filters');
  if (!filterContainer) return;

  filterContainer.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    $$('.filter-btn').forEach(b => {
      b.classList.remove('filter-btn--active');
      b.setAttribute('aria-selected', 'false');
    });

    btn.classList.add('filter-btn--active');
    btn.setAttribute('aria-selected', 'true');

    state.activeFilter = btn.dataset.filter || 'all';
    renderCareerGrid(state.activeFilter);
  });

  renderCareerGrid('all');
}

function initCareerCardClicks() {
  const grid = $('#career-grid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.career-card');
    if (!card) return;

    const pdf = card.dataset.pdf;
    if (!pdf) return;

    window.open(pdf, '_blank');
  });
}

/* ─────────────────────────────────────────────────────────
   SECTION VISIBILITY
───────────────────────────────────────────────────────── */
function showSection(sectionId) {
  const sections = ['#quiz-section', '#results-section'];
  const mainContent = $('#main-content');

  sections.forEach(id => {
    const el = $(id);
    if (!el) return;
    const show = id === `#${sectionId}`;
    el.setAttribute('aria-hidden', String(!show));
    el.style.display = show ? '' : 'none';
  });

  // Hide or show non-quiz main content sections
  const homeSections = [
    '#hero', '#features', '#how-it-works',
    '#careers', '#testimonials', '#faq', '#cta-banner',
  ];
  homeSections.forEach(id => {
    const el = $(id);
    if (!el) return;
    const hide = sectionId === 'quiz-section' || sectionId === 'results-section';
    el.style.display = hide ? 'none' : '';
  });
}

function showHomePage() {
  ['#quiz-section', '#results-section'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.setAttribute('aria-hidden', 'true');
    el.style.display = 'none';
  });

  ['#hero', '#features', '#how-it-works', '#careers', '#testimonials', '#faq', '#cta-banner'].forEach(id => {
    const el = $(id);
    if (el) el.style.display = '';
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleHashNavigation() {
  const hash = window.location.hash;

  // If user navigates away from quiz/results routes,
  // always restore the normal homepage sections.
  if (hash !== '#quiz-section' && hash !== '#results-section') {
    showHomePage();
  }
}

/* ─────────────────────────────────────────────────────────
   QUIZ RENDER
───────────────────────────────────────────────────────── */
function renderQuestion(index) {
  const q              = QUESTIONS[index];
  const categoryTag    = $('#question-category-tag');
  const questionText   = $('#question-text');
  const answersGrid    = $('#answers-grid');
  const progressFill   = $('#quiz-progress-fill');
  const currentNumEl   = $('#current-question');
  const totalNumEl     = $('#total-questions');
  const prevBtn        = $('#quiz-prev-btn');
  const nextBtn        = $('#quiz-next-btn');

  if (!q) return;

  if (categoryTag)  categoryTag.textContent  = q.category;
  if (questionText) questionText.textContent = q.question;
  if (currentNumEl) currentNumEl.textContent = index + 1;
  if (totalNumEl)   totalNumEl.textContent   = QUESTIONS.length;

  const progress = ((index + 1) / QUESTIONS.length) * 100;
  if (progressFill) {
    progressFill.style.width = `${progress}%`;
    const container = $('#quiz-progress-bar-container');
    if (container) container.setAttribute('aria-valuenow', Math.round(progress));
  }

  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) {
    nextBtn.disabled = state.answers[index] === undefined;

    const isLast = index === QUESTIONS.length - 1;
    nextBtn.innerHTML = isLast
      ? 'See Results <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
      : 'Next <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  }

  if (answersGrid) {
    answersGrid.innerHTML = q.answers.map((a, i) => `
      <button
        class="answer-btn${state.answers[index] === i ? ' selected' : ''}"
        data-index="${i}"
        type="button"
        aria-pressed="${state.answers[index] === i}"
      >${a.text}</button>
    `).join('');
  }
}

function initQuizNavigation() {
  const answersGrid = $('#answers-grid');
  const prevBtn     = $('#quiz-prev-btn');
  const nextBtn     = $('#quiz-next-btn');

  // Answer selection via event delegation
  answersGrid && answersGrid.addEventListener('click', e => {
    const btn = e.target.closest('.answer-btn');
    if (!btn) return;

    const selectedIndex = parseInt(btn.dataset.index, 10);
    state.answers[state.currentQuestion] = selectedIndex;

    $$('.answer-btn', answersGrid).forEach((b, i) => {
      b.classList.toggle('selected', i === selectedIndex);
      b.setAttribute('aria-pressed', String(i === selectedIndex));
    });

    const nextBtn = $('#quiz-next-btn');
    if (nextBtn) nextBtn.disabled = false;
  });

  prevBtn && prevBtn.addEventListener('click', () => {
    if (state.currentQuestion > 0) {
      state.currentQuestion--;
      renderQuestion(state.currentQuestion);
    }
  });

  nextBtn && nextBtn.addEventListener('click', () => {
    if (state.answers[state.currentQuestion] === undefined) return;
    if (state.currentQuestion < QUESTIONS.length - 1) {
      state.currentQuestion++;
      renderQuestion(state.currentQuestion);
    } else {
      computeResults();
    }
  });
}

/* ─────────────────────────────────────────────────────────
   SCORING ENGINE
───────────────────────────────────────────────────────── */
function computeResults() {
  const dimensionScores = {};

  QUESTIONS.forEach((q, qIndex) => {
    const answerIndex = state.answers[qIndex];
    if (answerIndex === undefined) return;

    const chosenAnswer = q.answers[answerIndex];
    if (!chosenAnswer?.scores) return;

    Object.entries(chosenAnswer.scores).forEach(([dim, pts]) => {
      dimensionScores[dim] = (dimensionScores[dim] || 0) + pts;
    });
  });

  const careers = window.__careers || [];

  const careerScores = careers.map(career => {
    const mapping = CAREER_SCORE_MAP[career.id] || {};

    let earned = 0;
    let possible = 0;

    Object.entries(mapping).forEach(([dim, weight]) => {
  earned += (dimensionScores[dim] || 0) * weight;

  let maxDimensionScore = 0;

  QUESTIONS.forEach(question => {
    let highest = 0;

    question.answers.forEach(answer => {
      highest = Math.max(
        highest,
        answer.scores?.[dim] || 0
      );
    });
    maxDimensionScore += highest;
    });

  possible += maxDimensionScore * weight;
     });

    const match = possible > 0
      ? Math.round((earned / possible) * 100)
      : 0;

    return {
      ...career,
      earned,
      possible,
      match,
    };
  });

  const highestEarned = Math.max(
    ...careerScores.map(c => c.earned),
    1
  );

  careerScores.forEach(career => {
    const relativeScore = career.earned / highestEarned;

    career.match = Math.max(
      35,
      Math.round(relativeScore * 95)
    );
  });

  careerScores.sort((a, b) => b.match - a.match);

  state.results = careerScores;
  renderResults(careerScores);
}

/* ─────────────────────────────────────────────────────────
   RESULTS RENDER
───────────────────────────────────────────────────────── */
function renderResults(results) {
  if (!results || results.length === 0) return;

  const top     = results[0];
  const others = results
    .filter(c => c.id !== top.id)
    .slice(0, 4);

  // Populate text fields
  const nameEl  = $('#results-career-name');
  const catEl   = $('#results-career-category');
  const descEl  = $('#results-career-desc');
  const pctEl   = $('#match-percent-number');
  const dlBtn   = $('#download-guide-btn');

  if (nameEl) nameEl.textContent = top.name;
  if (catEl)  catEl.textContent  = top.category;
  if (descEl) descEl.textContent = CAREER_DESCRIPTIONS[top.id] || `${top.name} is an excellent match based on your quiz responses.`;
  if (pctEl)  animateCounter(pctEl, 0, top.match, 1400, '%');

  if (dlBtn) {
    dlBtn.href     = top.pdf;
    dlBtn.download = `${top.id}-career-guide.pdf`;
  }

  // Match ring animation
  const ringFill  = $('#ring-fill');
  const dashTotal = 326.7;
  if (ringFill) {
    ringFill.style.strokeDashoffset = String(dashTotal);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const offset = dashTotal * (1 - top.match / 100);
        ringFill.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1) 0.3s';
        ringFill.style.strokeDashoffset = String(offset);
      });
    });
  }

  // Other careers
  const otherList = $('#other-careers-list');
  if (otherList) {
    otherList.innerHTML = others.map(c => `
      <div class="other-career-chip">
        <span class="other-career-chip-name">${c.name}</span>
        <span class="other-career-chip-pct">${c.match}% match</span>
      </div>
    `).join('');
  }

  showSection('results-section');

  if (window.location.hash !== '#results-section') {
    history.replaceState(null, '', '#results-section');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function animateCounter(el, from, to, duration, suffix = '') {
  const start    = performance.now();
  const range    = to - from;

  const step = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + range * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

/* ─────────────────────────────────────────────────────────
   START / EXIT / RETAKE
───────────────────────────────────────────────────────── */
function startQuiz() {
  state.currentQuestion = 0;
  state.answers = {};
  state.results = null;

  showSection('quiz-section');
  renderQuestion(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function exitQuiz() {
  showHomePage();
}

function retakeQuiz() {
  state.currentQuestion = 0;
  state.answers         = {};
  state.results         = null;
  startQuiz();
}

function initQuizTriggers() {
  // All CTA links pointing to #quiz-section
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href="#quiz-section"]');
    if (!link) return;
    e.preventDefault();
    startQuiz();
  });

  const exitBtn   = $('#quiz-close-btn');
  const retakeBtn = $('#retake-quiz-btn');

  exitBtn   && exitBtn.addEventListener('click',   exitQuiz);
  retakeBtn && retakeBtn.addEventListener('click', retakeQuiz);
}

/* ─────────────────────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────────────────────── */
function initFAQ() {
  const faqList = $('.faq-list');
  if (!faqList) return;

  faqList.addEventListener('click', e => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;

    const item    = btn.closest('.faq-item');
    const answer  = item.querySelector('.faq-answer');
    const isOpen  = btn.getAttribute('aria-expanded') === 'true';

    // Close all
    $$('.faq-question').forEach(q => {
      q.setAttribute('aria-expanded', 'false');
    });
    $$('.faq-answer').forEach(a => {
      a.hidden = true;
    });

    // Open clicked if it was closed
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      if (answer) answer.hidden = false;
    }
  });
}

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
function init() {
  // Hide quiz/results sections on load
  ['#quiz-section', '#results-section'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.setAttribute('aria-hidden', 'true');
    el.style.display = 'none';
  });

  initNavbar();
  initFooterYear();
  initCareerFilters();
  initCareerCardClicks();
  initQuizNavigation();
  initQuizTriggers();
  initFAQ();

  handleHashNavigation();
  window.addEventListener('hashchange', handleHashNavigation);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}