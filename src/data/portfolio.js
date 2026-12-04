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
// Categories: 'Tech' | 'AI' | 'Design'
// Add a new object to the top of this array whenever you finish (or start!) a project.
// =============================================================================
export const PROJECTS = [
  {
    id: 'this-portfolio',
    index: '#001',
    title: 'This Portfolio',
    subtitle: 'Interactive 3D Notebook & Project Archive',
    category: 'Tech',
    year: '2026',
    period: 'Dec 2026',
    role: 'Design Engineer · Solo Build',
    status: 'Shipped',
    featured: true,
    thumbnail: '/figma/notebook-cover.png',
    isLogoThumbnail: true,
    banner: '/figma/notebook-cover.png',
    isLogoBanner: true,
    summary:
      'A tactile, journal-inspired portfolio built in React + Three.js featuring real-time WebGL 3D curved page turns, draggable scrapbook stickers, and custom editorial case studies.',
    highlights: [
      'Engineered a custom Three.js WebGL 42×12 curved page-turn mesh with live html2canvas page textures and two-stage flip audio.',
      'Built an interactive 3D cover opening/closing transition, peelable page corners, keyboard navigation, and freely draggable stickers & sticky notes.',
      'Designed and coded a cohesive 100vh spread architecture with handwritten headings, custom transparent cutouts, and embedded case study readers.',
    ],
    tags: ['React', 'Vite', 'Three.js', 'WebGL', 'CSS 3D', 'Figma'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/chloechuajy/portfolio' },
    ],
    caseStudy: {
      team: 'Solo Project',
      problem:
        'Standard grid portfolios felt a little too sterile for how I actually work. Since I love journaling in real life, I wanted my portfolio to feel like opening my actual technical notebook — complete with tactile page flips, handwritten headings, and stickers you can move around.',
      myRoleSummary:
        'Designed and built the entire site end-to-end — from Figma visual direction and custom Procreate lettering to React architecture and Three.js WebGL page-turn physics.',
      contributions: [
        {
          title: 'Three.js WebGL Curved Page Turn',
          detail:
            'Built CurvedFlipLeaf.jsx using a 42×12 vertex mesh that bends dynamically along the spine, paired with html2canvas live texture capture, overflow canvas padding so the paper arcs freely, and two-stage flip audio.',
        },
        {
          title: 'Interactive Scrapbook & Notebook UX',
          detail:
            'Implemented the 3D cover open/close animation, physical index tabs, peelable page corners, arrow-key flipping, interactive to-do card, music player, and pointer-draggable stickers & sticky notes.',
        },
        {
          title: 'Editorial Case Study System',
          detail:
            'Structured all experience and project entries in a clean, scalable data layer (portfolio.js) powering single-page notebook spreads alongside full-screen case study readers.',
        },
      ],
      challenges:
        'Capturing live DOM pages into WebGL textures without flicker, font-weight shifts, or stretched images was the trickiest part — solved by gating frame-0 paint on texture readiness, preserving object-fit aspect ratios during cloning, and isolating per-page stacking contexts so draggable stickers stay beneath the turning leaf.',
    },
    note: 'You’re literally flipping through this project right now (˶ˆᗜˆ˵) — thanks for exploring my notebook!',
  },
  {
    id: 'chloai',
    index: '#002',
    title: 'chloai',
    subtitle: 'Hybrid RAG Portfolio Assistant (BM25 + Gemini)',
    category: 'AI',
    year: '2026',
    period: 'Dec 2026',
    role: 'AI Engineer · Solo Build',
    status: 'Shipped',
    featured: true,
    thumbnail: '/figma/starburst.png',
    isLogoThumbnail: true,
    banner: '/figma/starburst.png',
    isLogoBanner: true,
    summary:
      'A lightweight Retrieval-Augmented Generation (RAG) chatbot embedded right below my notebook so visitors and recruiters can ask anything about my work, projects, and background.',
    highlights: [
      'Built an automated build-time indexing pipeline (scripts/build-rag-index.mjs) chunking portfolio data, experience logs, and case studies into api/rag-index.json.',
      'Implemented hybrid retrieval combining BM25 lexical scoring with Gemini vector embeddings so answers stay grounded even without a heavy vector DB.',
      'Deployed as a serverless Vercel API route (/api/chat) with strict grounding instructions to prevent hallucinations and keep responses warm and concise.',
    ],
    tags: ['RAG', 'Gemini API', 'BM25', 'Node.js', 'Serverless', 'Vercel'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/chloechuajy/portfolio/tree/main/api' },
    ],
    caseStudy: {
      team: 'Solo Project',
      problem:
        'Recruiters and visitors often want quick, specific answers (“What did Chloe build at Vector InfoTech?” or “What’s her tech stack?”) without clicking through every single page. I wanted a fast, zero-hallucination assistant that actually knows my real projects.',
      myRoleSummary:
        'Built the end-to-end RAG pipeline — from build-time document chunking and hybrid search retrieval to the serverless chat endpoint and persistent notebook search bar.',
      contributions: [
        {
          title: 'Automated Build-Time RAG Indexer',
          detail:
            'Wrote scripts/build-rag-index.mjs to parse portfolio.js, clamstank copy, and knowledge docs into structured JSON chunks on every build, optionally enriching chunks with Gemini embeddings.',
        },
        {
          title: 'Hybrid BM25 + Vector Retrieval',
          detail:
            'Implemented a lightweight retrieval engine (api/_rag.js) combining BM25 keyword matching with cosine similarity when embeddings are available — zero external vector database overhead.',
        },
        {
          title: 'Grounded Serverless Chat API',
          detail:
            'Built api/chat.js to inject top retrieved chunks into the prompt with strict grounding rules, paired with the persistent chloai bar and quick-prompt chips in the UI.',
        },
      ],
      challenges:
        'Keeping retrieval fast, cheap, and reliable in a static + serverless setup meant avoiding heavy managed vector databases. Pre-computing the JSON index at build time with a BM25 fallback guarantees chloai works smoothly both locally and on Vercel.',
    },
    note: 'Try asking chloai anything in the bar right below this notebook!',
  },
  {
    id: 'clamstank',
    index: '#003',
    title: 'clamstank',
    subtitle: 'Rebranding My Crochet Account',
    category: 'Design',
    year: '2026',
    period: 'Nov 2026',
    role: 'Brand & Visual Designer · Procreate, Figma',
    status: 'Completed',
    featured: true,
    thumbnail: '/assets/clamstank/logo-yellow-bg.jpg',
    isLogoThumbnail: false,
    banner: '/assets/clamstank/hero-phone-ig.png',
    bannerPair: ['/assets/clamstank/mascot.png', '/assets/clamstank/wordmark-final.png'],
    isLogoBanner: false,
    summary:
      'Rebranding my dormant crochet account @clamstank into a cozy, playful, and authentic space I actually want to come back to!',
    highlights: [
      'Defined a warm, less-staged visual direction — cozy daylight, knit textures, and a 5-color cream, coral, and sage palette.',
      'Split the busy legacy logo into a hand-lettered wordmark (with a crochet hook forming the l & t) and a standalone running clam mascot!',
      'Iterated through 15 black-and-white wordmark thumbnails and 3 refined directions in Procreate & Figma.',
    ],
    tags: ['Brand Identity', 'Procreate', 'Figma', 'Illustration', 'Visual Direction'],
    links: [
      { label: '@clamstank on IG', url: 'https://instagram.com/clamstank' },
    ],
    caseStudy: {
      layout: 'clamstank',
    },
    note: 'clamstank feels like mine again (˶ˆᗜˆ˵) — a place to share what I’m making, messy bits included!',
  },
  {
    id: 'medical-vqa',
    index: '#004',
    title: 'Medical VQA — X-Ray AI',
    subtitle: 'Multimodal Radiograph Understanding with Grounding & Verification',
    category: 'AI',
    year: '2026',
    period: 'Aug 2026 – Nov 2026',
    role: 'AI / ML Engineer · NTU IE4422',
    status: 'Completed',
    featured: true,
    thumbnail: '/assets/medvqa-dental.png',
    isLogoThumbnail: false,
    banner: '/assets/medvqa-dental.png',
    isLogoBanner: false,
    summary:
      'A multimodal X-ray VQA system pairing LoRA fine-tuned Qwen2.5-VL-3B specialists with YOLO + ConvNeXt grounding and a PPO verification critic.',
    highlights: [
      'Fine-tuned Qwen2.5-VL-3B via LoRA on DENTEX & MSK X-rays — raising dental accuracy from 20.3% to 62.9% (vs. LLaVA-Med 35.5%).',
      'Paired VLMs with YOLOv8m (0.955 mAP@0.50), YOLO11s, and ConvNeXt-Tiny to ground bounding boxes in anatomical evidence.',
      'Built a PPO critic (Accept / Reground / Reroute / Abstain) lifting accuracy from 58.4% to 82.4% and cutting hallucinations to 1.3%.',
    ],
    tags: ['Qwen2.5-VL', 'LoRA', 'PPO / RL', 'YOLO', 'ConvNeXt', 'PyTorch'],
    links: [],
    caseStudy: {
      team: '6-member NTU EEE IE4422 Team (Group 4)',
      problem:
        'In after-hours emergency departments and general dental clinics, frontline clinicians often interpret radiographs without an on-site radiologist — unaided fracture sensitivity averages 64.8% and general dentists miss up to 61% of proximal caries. Existing detection models cannot answer follow-up questions, while general medical VLMs like LLaVA-Med can hallucinate without verifiable visual evidence.',
      myRoleSummary:
        'Working with our IE4422 team and industry stakeholder Dr. Arvind Channarayapatna Srinivasa (Lead Data Scientist, A*STAR), we designed, trained, and rigorously evaluated dual Dental and MSK multimodal pipelines plus an interactive prototype interface.',
      contributions: [
        {
          title: 'Domain-Specific VLM Specialists (LoRA)',
          detail:
            'Fine-tuned Qwen2.5-VL-3B-Instruct with frozen vision encoder and LoRA adapters (r=16, α=32, 29.9M trainable params) on 1,389 DENTEX dental radiographs (3,578 test QA pairs) and 5,509 MSK radiographs (OrthoFrac-XR + FracAtlas).',
        },
        {
          title: 'Visual Grounding & CV Verification Tools',
          detail:
            'Trained dedicated YOLOv8m (0.955 mAP@0.50 tooth numbering) and YOLO11s detectors alongside ConvNeXt-Tiny classifiers to cross-check and re-ground VLM bounding boxes against anatomical evidence.',
        },
        {
          title: 'PPO Selective Verification Critic',
          detail:
            'Developed a Proximal Policy Optimisation critic selecting Accept, Reground, Reroute, or Abstain — raising dental accepted-answer accuracy from 58.4% to 82.4% (at 78.5% coverage), dropping missing-tooth hallucinations from 10.4% to 1.3%, and blocking 100% of blank/noise-image hallucinations.',
        },
      ],
      gallery: [
        {
          src: '/assets/medvqa-arch.png',
          caption:
            'Overall System Architecture — Router dispatches radiographs to Dental or MSK Qwen2.5-VL + YOLO + ConvNeXt specialists, followed by a PPO verification critic.',
        },
        {
          src: '/assets/medvqa-nearmiss.png',
          caption:
            'Visual Grounding Error Analysis — comparing expert annotation (green) vs. VLM prediction (red) highlighted why independent YOLO re-grounding is critical for clinical reliability.',
        },
      ],
      challenges:
        'While the Dental specialist showed large gains across accuracy, grounding, and hallucination reduction, the MSK specialist struggled with fracture sensitivity (28.57%) and localisation (0.212 mAP@0.50) due to high anatomical variability, class imbalance, and a frozen vision encoder. Blank-image and swapped-image stress tests also revealed that VLMs can still lean on question patterns — underscoring why independent visual verification and honest reporting of failure cases matter in clinical AI.',
    },
    note: 'Built for NTU IE4422 Multimodal Large Language Models — huge thanks to our stakeholder Dr. Arvind Channarayapatna Srinivasa (A*STAR), instructor Dr. Supraja, and my Group 4 teammates Lucia, Dylan, Menujaa, Sriya, and Sharmayn!',
  },
  {
    id: 'ntu-stars',
    index: '#005',
    title: 'NTU STARS Case Study',
    subtitle: 'Course Registration UX Redesign · DV2008',
    category: 'Design',
    year: '2026',
    period: 'Aug 2026 – Nov 2026',
    role: 'UI/UX Designer · NTU DV2008',
    status: 'Completed',
    featured: true,
    thumbnail: '/assets/ntu-logo.png',
    isLogoThumbnail: true,
    banner: '/assets/ntu-stars-proto.png',
    isLogoBanner: false,
    summary:
      'Redesigning NTU’s STARS course registration planner around how students actually compare indexes, spot timetable clashes, and read course info.',
    highlights: [
      'Surveyed 46 NTU students via affinity mapping — 57% found checking timetable fit hardest and only 22% found STARS efficient.',
      'Designed hover index previews (dashed PREVIEW tiles), instant CLASH states, and split-screen course details with no tab-switching.',
      'Refined the visual system with NTU Navy & Red, calm status colors, and Lato typography; both usability testers preferred it over original STARS.',
    ],
    tags: ['Figma', 'UI/UX Design', 'User Research', 'Prototyping', 'Usability Testing'],
    links: [
      {
        label: 'Try Prototype',
        url: 'https://www.figma.com/proto/vlVOymep4gLgiFkhgZhhlI/DA3000-A3-Submission?node-id=2-8145&p=f&t=c9gTRwjyNl7Ougu7-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
      },
    ],
    caseStudy: {
      layout: 'ntu-stars',
      team: '4-member NTU DV2008 Team',
      prototypeUrl:
        'https://www.figma.com/proto/vlVOymep4gLgiFkhgZhhlI/DA3000-A3-Submission?node-id=2-8145&p=f&t=c9gTRwjyNl7Ougu7-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
      myRoleSummary:
        'Analyzed the 46-student survey results and turned them into the key findings that set our direction. Created the low-fidelity prototypes for our concepts and the storyboard for the walkthrough idea. Defined the visual design choices (color & typography), co-built the split-screen pages with Zhi Yuan, and mapped the end-to-end user flow.',
    },
    note: 'Built for NTU DV2008 — huge thanks to my groupmates Hau Zhi Yuan, Yong Hui Qi, and Thong Shi Ting, our DV2008 lecturer and classmates, and the 46 NTU students who shared their feedback!',
  },
  {
    id: 'deciwise',
    index: '#006',
    title: 'DeciWise',
    subtitle: 'AI-Powered Leadership & Crisis Simulation Platform',
    category: 'Tech',
    year: '2025',
    period: 'Aug 2025 – Nov 2025',
    role: 'Backend Engineer · NTU DIP08',
    status: 'Shipped',
    featured: true,
    thumbnail: '/assets/deciwise-logo.png',
    logo: '/assets/deciwise-logo.png',
    isLogoThumbnail: true,
    banner: '/assets/deciwise-flowchart.png',
    isLogoBanner: false,
    summary:
      'An AI-powered crisis simulation platform where trainers prompt branching scenarios (GPT-4o mini + Gemini 2.5 Flash) and evaluate trainees via psychology-backed analytical reports.',
    highlights: [
      'Designed and set up the MongoDB database schema storing nested scenario nodes, trainee playthroughs, user accounts, and analytics.',
      'Built Python Flask backend APIs powering User Authentication, the Admin Dashboard, and the Scenario/Playthrough Interface.',
      'Engineered the Backend Analytic Engine & Report Interface capturing decision time and 5 psychological dimensions for downloadable PDF reports.',
    ],
    tags: ['Python', 'Flask', 'MongoDB', 'React', 'GPT-4o mini', 'Gemini', 'Postman'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/zywork82/dip08/tree/submission_branch' },
    ],
    caseStudy: {
      team: '7-member NTU EEE DIP Team (Group DIP08)',
      problem:
        'Traditional leadership and crisis-management workshops are expensive, difficult to scale, and rely on static case studies with limited psychological grounding. Trainers needed a flexible way to author custom branching scenarios and measure how trainees actually make decisions under pressure — without spending weeks building simulations by hand.',
      myRoleSummary:
        'I served as Backend Engineer, owning the core data layer, authentication, server-side endpoints, and the behavioral analytics & reporting pipeline that turns raw trainee choices into structured psychological profiles.',
      contributions: [
        {
          title: 'Database Architecture (MongoDB)',
          detail:
            'Designed and configured the document-based MongoDB schema across scenarios, nested scenarioNodes, users, and analytics collections to support dynamic branching decision trees.',
        },
        {
          title: 'Analytic Engine & Report Backend',
          detail:
            'Built the backend logic capturing per-choice response times and scoring 5 psychological dimensions (Bias Profile, Risk Tolerance, Time vs. Relationship Orientation, Analytical Depth, Critical Thinking) for radar charts and downloadable PDF reports.',
        },
        {
          title: 'Core Flask APIs & User Auth',
          detail:
            'Developed Python Flask endpoints powering Admin & Trainee authentication (with password hashing), the Admin Dashboard, and the Scenario/Playthrough interface, validated end-to-end with Postman.',
        },
      ],
      video: {
        eyebrow: '03 · Product Overview & Demo',
        embedUrl:
          'https://drive.google.com/file/d/1KROUhp7-8wuCEXKmAuyVntKh3ZdzwGTO/preview',
        caption:
          'DeciWise promo & product demo — showcasing how the platform works, from AI scenario generation and branching playthroughs to psychological profile reports.',
      },
      challenges:
        'Early versions stored full base64 AI-generated images inside MongoDB documents, quickly hitting Atlas storage limits and slowing API calls. Moving generated images to temporary server-hosted URLs alongside client-side localforage caching kept payloads lightweight and made the demo smooth end-to-end.',
    },
    note: 'Built for NTU IM3180 Design & Innovation Project — huge thanks to our supervisor, Assoc. Prof. Andy Khong Wai Hoong, and my DIP08 groupmates Yee Ann, Wei Feng, Hui Qi, Zhi Yu, Sriya, and Zixuan for building this together!',
  },
  {
    id: 'mushmellow',
    index: '#007',
    title: 'mushmellow',
    subtitle: '3D Product Redesign of the IKEA TJINGA Clock',
    category: 'Design',
    year: '2025',
    period: 'Aug 2025 – Nov 2025',
    role: 'Industrial & 3D Designer · NTU DA3000',
    status: 'Completed',
    featured: true,
    thumbnail: '/assets/mushmellow/mushmellow-poster.png',
    isLogoThumbnail: false,
    banner: '/assets/mushmellow/mushmellow-board.png',
    isLogoBanner: false,
    summary:
      'Deconstructing and reimagining the IKEA TJINGA alarm clock in 3D CAD — from syntactic, pragmatic & semantic analysis to a soft, mushroom-inspired bedside clock.',
    highlights: [
      'Disassembled and modeled every internal component of the IKEA TJINGA clock in 3D CAD for a full exploded Syntactic Analysis.',
      'Conducted Pragmatic (ergonomics) and Semantic (context, form, spirit) audits, followed by 6 progressive 3D form deformations.',
      'Designed mushmellow — a butter-yellow & baby-pink mushroom silhouette crafted as a comforting, safe bedside companion.',
    ],
    tags: ['3D Modeling', 'Autodesk Inventor', 'Product Design', 'Ergonomics', 'Industrial Design'],
    links: [],
    caseStudy: {
      layout: 'mushmellow',
    },
    note: 'Built for NTU DA3000 — loved taking a simple IKEA clock apart piece by piece and turning it into something soft and joyful!',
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
