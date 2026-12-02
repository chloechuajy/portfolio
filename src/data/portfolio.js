// =============================================================================
// CHLOE'S NOTEBOOK PORTFOLIO DATA
// Edit this file to change fonts, add new projects to your archive,
// update fav songs, tweak your WIP list, or edit your washi footer!
// =============================================================================

// Change `preset` to try any curated font pairing instantly:
//   'cozy-scrapbook'    -> Gaegu + Nunito + DM Mono (your current Figma look)
//   'editorial-journal' -> Instrument Serif + DM Sans + Gaegu notes + DM Mono (cindyly.design-inspired)
//   'soft-moleskine'    -> Fraunces + Plus Jakarta Sans + Caveat notes + JetBrains Mono
//   'studio-zine'       -> Cormorant Garamond + DM Sans + Gaegu notes + DM Mono
//   'custom'            -> Uses the `custom` font strings below!
export const FONT_PRESETS = {
  'cozy-scrapbook': {
    display: "'Gaegu', cursive",
    body: "'Nunito', -apple-system, BlinkMacSystemFont, sans-serif",
    hand: "'Gaegu', cursive",
    mono: "'DM Mono', ui-monospace, monospace",
  },
  'editorial-journal': {
    display: "'Instrument Serif', Georgia, serif",
    body: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    hand: "'Gaegu', cursive",
    mono: "'DM Mono', ui-monospace, monospace",
  },
  'soft-moleskine': {
    display: "'Fraunces', Georgia, serif",
    body: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    hand: "'Caveat', cursive",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  'studio-zine': {
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    hand: "'Gaegu', cursive",
    mono: "'DM Mono', ui-monospace, monospace",
  },
};

export const TYPOGRAPHY = {
  preset: 'editorial-journal', // <-- swap preset name here!
  custom: {
    display: "'Newsreader', Georgia, serif",
    body: "'Nunito', sans-serif",
    hand: "'Gaegu', cursive",
    mono: "'DM Mono', monospace",
  },
};

export const PROFILE = {
  name: 'Chloe Chua',
  firstName: 'Chloe',
  handle: 'chloeechuajy',
  tagline: 'Somewhere between design, code, and crafts.',
  role: 'Information Engineering & Media Student',
  school: 'Nanyang Technological University, Singapore',
  location: 'Singapore',
  email: 'chloeechuajy@gmail.com',
  github: 'https://github.com/chloechuajy',
  linkedin: 'https://linkedin.com/in/your-username', // TODO: replace with your LinkedIn URL
  instagram: 'https://instagram.com/clamstank', // optional: your crochet account!
  bio: [
    "I'm an Information Engineering & Media undergrad at NTU who loves building at the intersection of software engineering and design (and also crafting... 😄).",
    "This notebook is an archive of my journey at NTU and beyond! I chose a notebook layout because I love journaling myself — and it felt only right since this is kind of my technical journal? Hope you have fun exploring!",
  ],
  quickFacts: [
    { label: 'Studying', value: 'B.Eng Information Engineering & Media @ NTU' },
    { label: 'Graduating', value: 'June 2027' },
    { label: 'Currently', value: 'Building my project archive & crocheting @clamstank' },
    { label: 'Interests', value: 'AI/RAG systems, UI/UX, crochet, good playlists' },
  ],
};

// =============================================================================
// PROJECT ARCHIVE
// Categories: 'Engineering' | 'Design' | 'Crafts'
// Add a new object to the top of this array whenever you finish (or start!) a project.
// =============================================================================
export const PROJECTS = [
  {
    id: 'deciwise',
    index: '#001',
    title: 'DeciWise',
    subtitle: 'Full-Stack AI Simulation Platform',
    category: 'Engineering',
    year: '2025',
    period: 'Aug 2025 – Nov 2025',
    role: 'Backend Engineer',
    status: 'Shipped',
    featured: true,
    summary:
      'An AI-powered simulation platform designed to help users explore scenarios and sharpen their decision-making through branching analytical profiles.',
    highlights: [
      'Designed a flexible MongoDB schema to store complex nested decision nodes and user analytical profiles.',
      'Built backend APIs powering the Admin Dashboard, Report Interface, and User Authentication.',
      'Implemented robust API validation and error handling for reliable frontend–backend sync during asynchronous AI generation.',
      'Validated end-to-end integration and endpoint reliability with Postman test suites.',
    ],
    tags: ['Node.js', 'MongoDB', 'REST APIs', 'AI Integration', 'Postman'],
    links: [
      { label: 'GitHub Repo', url: '#' },
    ],
    note: 'Learned a ton about handling async AI responses gracefully without breaking nested state.',
  },
  {
    id: 'clamstank',
    index: '#002',
    title: 'ClamsTank',
    subtitle: 'Crochet Brand, Craft Log & UX Case Study',
    category: 'Crafts',
    year: '2026',
    period: '2026 – Present',
    role: 'Maker & Designer',
    status: 'In Progress',
    featured: true,
    summary:
      'My personal crochet account turned digital case study — documenting handmade pieces, visual branding, pattern experiments, and storytelling.',
    highlights: [
      'Exploring how tactile craft storytelling translates into a warm, editorial web experience.',
      'Developing cohesive visual identity, photography direction, and color palettes for handmade drops.',
      'Documenting stitch experiments, yarn pairings, and behind-the-scenes making processes.',
    ],
    tags: ['Crochet', 'Brand Identity', 'Case Study', 'UI/UX', 'Figma'],
    links: [
      { label: 'Case Study (WIP)', url: '#' },
    ],
    note: 'My favorite overlap between physical making and digital design.',
  },
  {
    id: 'rag-assistant',
    index: '#003',
    title: 'Internal RAG Knowledge Chatbot',
    subtitle: 'Enterprise Retrieval-Augmented Generation Prototype',
    category: 'Engineering',
    year: '2026',
    period: 'Jan 2026 – Jun 2026',
    role: 'Sales & AI Solutions Intern @ Vector Infotech',
    status: 'Shipped',
    featured: true,
    summary:
      'Contributed to an internal RAG chatbot prototype enabling fast organisational knowledge retrieval across technical and business documents.',
    highlights: [
      'Worked directly with Python-based AI source code to support retrieval-augmented generation workflows.',
      'Supported API integration, endpoint testing via Postman, and containerisation with Docker.',
      'Translated complex AI architecture into clear client-facing technical proposals and solution decks.',
    ],
    tags: ['Python', 'RAG', 'Docker', 'Postman', 'APIs'],
    links: [],
    note: 'Bridged client conversations with real hands-on Python & Docker implementation.',
  },
  {
    id: 'greenology-apex',
    index: '#004',
    title: 'Greenology × Apex Harmony',
    subtitle: 'Therapeutic Plant Environment Design',
    category: 'Design',
    year: '2021',
    period: 'Feb 2021 – Jun 2021',
    role: 'Design Researcher',
    status: 'Archived',
    featured: false,
    summary:
      'A collaborative human-centered design project creating a sensory plant environment to support cognitive stimulation and well-being for dementia residents.',
    highlights: [
      'Collaborated in a 21-person team to design an accessible, calming biophilic space.',
      'Researched 4 plant varieties for sensory and cognitive benefits, validated with Greenology experts.',
      'Synthesized market research and expert feedback into actionable spatial design recommendations.',
    ],
    tags: ['Design Research', 'Human-Centered Design', 'Biophilic Space'],
    links: [],
    note: 'Early project that sparked my love for empathetic, research-backed design.',
  },
  {
    id: 'ux-placeholder',
    index: '#005',
    title: 'Campus Companion App Redesign',
    subtitle: 'UI/UX Design Study (Editable Template)',
    category: 'Design',
    year: '2025',
    period: '2025',
    role: 'Product Designer',
    status: 'Template',
    featured: false,
    summary:
      'Placeholder entry for your next UI/UX or Google UX Certificate case study — edit src/data/portfolio.js to swap in your own screens, findings, and Figma link.',
    highlights: [
      'Conducted user interviews and usability testing to streamline everyday student workflows.',
      'Created wireframes, interactive Figma prototypes, and a reusable component library.',
      'Replace these bullets with your own design project details whenever you are ready!',
    ],
    tags: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research'],
    links: [
      { label: 'Figma Prototype', url: '#' },
    ],
    note: 'Tip: copy any object in src/data/portfolio.js to archive a new project in 30 seconds.',
  },
];

// =============================================================================
// EXPERIENCE, EDUCATION & SKILLS
// =============================================================================
export const EDUCATION = [
  {
    school: 'Nanyang Technological University, Singapore',
    degree: 'Bachelor of Engineering in Information Engineering and Media',
    period: 'Aug 2023 – Jun 2027',
    details: 'Relevant areas: Software Development · Data Analytics · Machine Learning · UI/UX Design',
  },
];

export const EXPERIENCE = [
  {
    company: 'Vector Infotech Pte. Ltd',
    role: 'Sales and AI Solutions Intern',
    period: 'Jan 2026 – Jun 2026',
    accent: 'green',
    bullets: [
      'Supported end-to-end pre-sales activities including client meetings, requirements gathering, technical proposals, quotations, presentations, and tender submissions.',
      'Engaged with clients to uncover business pain points and communicate tailored AI and digital technology solutions.',
      'Contributed to an internal RAG chatbot prototype for organisational knowledge retrieval.',
      'Worked with Python-based AI source code, supporting API integration, endpoint testing (Postman), and Docker containerisation.',
      'Refreshed technical and marketing collateral to translate AI capabilities for business stakeholders.',
    ],
  },
  {
    company: 'Mexican Food Corp. Pte Ltd',
    role: 'Service Crew',
    period: 'Jun 2024 – Sep 2024',
    accent: 'yellow',
    bullets: [
      'Trained 2 new staff members and supported smooth operations during high-volume service hours.',
      'Managed cashiering and floor operations simultaneously while resolving customer issues with care.',
    ],
  },
];

export const COMMUNITY = [
  {
    title: 'Overseas Service Learning Project — Cambodia',
    period: 'Mar 2022 – May 2022',
    summary:
      'Engaged with 20 underprivileged Cambodian children, developing cross-cultural communication skills and curating practical supply kits tailored to local needs.',
  },
  {
    title: 'Greenology × Apex Harmony Project',
    period: 'Feb 2021 – Jun 2021',
    summary:
      'Collaborated with a class of 21 to design a dementia-friendly plant environment; researched 4 plant types for cognitive stimulation with guidance from Greenology experts.',
  },
];

export const CERTIFICATIONS = [
  'Google Data Analytics Professional Certificate',
  'Google UX Design Professional Certificate',
];

export const SKILL_GROUPS = [
  {
    label: 'Programming',
    color: 'green',
    items: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Development',
    color: 'brown',
    items: ['React', 'MongoDB', 'REST APIs', 'Docker', 'Git / GitHub'],
  },
  {
    label: 'AI & Data',
    color: 'yellow',
    items: ['RAG', 'Machine Learning', 'Data Analysis', 'Jupyter Notebook'],
  },
  {
    label: 'Product & Design',
    color: 'pink',
    items: ['Figma', 'UI/UX Design', 'Adobe Illustrator', 'Canva'],
  },
  {
    label: 'Tools',
    color: 'brown',
    items: ['Postman', 'Android Studio', 'Unity'],
  },
];

// =============================================================================
// EXTRAS TAB — WIP TRACKER & FAV SONGS
// Bullet Journal Key: 'in-progress' (•), 'exploring' (○), 'done' (✓)
// =============================================================================
export const WIP_PROJECTS = [
  {
    id: 'wip-1',
    title: 'ClamsTank crochet case study',
    category: 'Crafts & Design',
    status: 'in-progress',
    progress: 65,
    note: 'Photographing yarn textures & writing up the brand story.',
  },
  {
    id: 'wip-2',
    title: 'This notebook project archive',
    category: 'Code & Design',
    status: 'in-progress',
    progress: 85,
    note: 'Filling in past school & personal projects one page at a time.',
  },
  {
    id: 'wip-3',
    title: 'Next crochet pattern experiment',
    category: 'Crafts',
    status: 'exploring',
    progress: 25,
    note: 'Testing pastel pink + sage green colorwork swatches.',
  },
  {
    id: 'wip-4',
    title: 'Refresh resume & GitHub READMEs',
    category: 'Career',
    status: 'exploring',
    progress: 40,
    note: 'Cleaning up repos and adding screenshots from DeciWise.',
  },
];

export const FAV_SONGS = [
  {
    id: 'song-0',
    title: 'Selfless',
    artist: 'The Strokes',
    mood: 'all-time favorite',
    duration: '3:42',
    note: 'The guitar riff & vocals hit every single time — forever on repeat.',
  },
  {
    id: 'song-1',
    title: 'Glue Song',
    artist: 'beabadoobee',
    mood: 'cozy crochet afternoon',
    duration: '2:15',
    note: 'Soft, sweet, and instant calm while sketching or stitching.',
  },
  {
    id: 'song-2',
    title: 'From The Start',
    artist: 'Laufey',
    mood: 'late-night Figma sessions',
    duration: '2:49',
    note: 'Bossa nova warmth that makes debugging feel way less stressful.',
  },
  {
    id: 'song-3',
    title: 'Japanese Denim',
    artist: 'Daniel Caesar',
    mood: 'rainy Singapore bus rides',
    duration: '4:30',
    note: 'Timeless comfort track — always on repeat.',
  },
  {
    id: 'song-4',
    title: 'Super Shy',
    artist: 'NewJeans',
    mood: 'coding sprint energy',
    duration: '2:34',
    note: 'Instant tempo boost when shipping features before a deadline.',
  },
];

// =============================================================================
// WASHI-TAPE FOOTER TEXT (edit this to write your own footer message!)
// =============================================================================
export const FOOTER_WASHI_TEXT = 'updated 12/26';

// =============================================================================
// ABOUT PAGE — WASHI-TAPED PHOTO & MINI .TXT NOTE CARDS
// Drop your own image into public/assets/ and set photoUrl: '/assets/me.jpg'
// =============================================================================
export const ABOUT_PHOTO = {
  photoUrl: '/assets/korea-exchange.jpg',
  dateStamp: '',
  caption: 'summer exchange in korea!',
};

export const NOTE_CARDS = [
  {
    filename: 'currently.txt',
    lines: [
      'final year IEM @ NTU (graduating 2027)',
      'building my project archive & FYP',
      'exploring AI/RAG + human-centered UX',
    ],
  },
  {
    filename: 'after-hours.txt',
    lines: [
      'crocheting plushies for @clamstank',
      'curating cozy coding playlists',
      'hunting for good matcha & stationery',
    ],
  },
];

// =============================================================================
// JOURNAL TO-DO CARD (interactive checkboxes!)
// =============================================================================
export const INITIAL_TODOS = [
  { id: 'todo-1', text: 'build my portfolio', done: true },
  { id: 'todo-2', text: 'get an internship', done: false },
  { id: 'todo-3', text: 'resist the urge to buy yarn', done: false },
  { id: 'todo-4', text: 'continue creating', done: false },
];

// =============================================================================
// WORK LOG (SCALABLE FOR FUTURE INTERNSHIPS & ROLES!)
// Add a new object to this array whenever you start a new internship or role.
// =============================================================================
export const WORK_ENTRIES = [
  {
    id: 'vector-infotech',
    index: '#01',
    company: 'Vector InfoTech',
    logo: '/assets/vector-logo.png',
    role: 'Sales & AI Solutions Intern',
    period: 'Jan 2026 – Jun 2026',
    status: 'Completed',
    category: 'Internship',
    comingSoon: false,
    summary:
      'Six-month Professional Internship bridging commercial pre-sales and hands-on AI solutions — working directly with clients while building internal prototypes.',
    highlights: [
      'Supported end-to-end ==pre-sales & client pitches== — joining client meetings, uncovering pain points, and preparing ==quotations, proposals & tender submissions==.',
      'Translated AI, cybersecurity, and digital twin solutions into clear business value, and supported ==Singapore grant proposals== (==EDG, ECI, IMDA, PSG==).',
      'Built an ==AI workflow automation POC== from scratch using ==n8n + Ollama== to classify Gmail threads, extract action items, and auto-generate team to-do lists.',
      'Tested an ==OpenSearch RAG== chatbot pipeline (Docker & Postman) and migrated the company’s financial vault from ==AWS to on-premise FastAPI==.',
    ],
    tags: [
      'Pre-Sales',
      'OpenSearch RAG',
      'Grants & Tenders',
      'n8n',
      'Ollama',
      'Client Pitches',
      'FastAPI',
      'Docker',
    ],
    takeaway:
      'getting to meet so many people and getting experience from both the technical and commercial side',
  },
  {
    id: 'next-chapter-1',
    index: '#02',
    company: 'Coming Soon',
    logo: null,
    role: 'Next Internship / Grad Role',
    period: '2027',
    status: 'Coming Soon',
    category: 'Open',
    comingSoon: true,
    summary:
      'Saving this page for my next chapter — currently exploring software engineering, AI solutions, and UI/UX roles where code meets people and thoughtful design.',
    highlights: [],
    tags: ['Software Engineering', 'AI / Solutions', 'UI/UX'],
    takeaway: 'always happy to chat if you think we’d build great things together!',
  },
];
