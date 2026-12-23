export const OWNER = {
  name: 'Mohammad Saif Khan',
  role: 'Analytics engineer and software builder',
  location: 'Indore, India',
  availability: 'Open to remote and India-based roles',
  email: 'imohammadsaifkhan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mdsaifkhan10/',
  github: 'https://github.com/saif78642',
  resumeUrl: '/resume.pdf',
  portraitWebp: '/portrait.webp',
  portraitJpg: '/portrait.jpg',
  portraitAlt: 'Mohammad Saif Khan, analytics engineer and software builder',
  lead: 'I make measurement trustworthy, then build the tools that prove it.',
  intro:
    'Digital analytics specialist at A2Z Digital Marketing since January 2024, doing client tracking work through Rampiq alongside it. I audit GTM and GA4 setups end to end, fix consent and conversion defects with evidence, and ship software in Rust, TypeScript, Java and Python when the tool I need does not exist yet.',
};

export const READINGS = [
  { value: 'Jan 2024', label: 'in analytics implementation, to present' },
  { value: '8', label: 'client tracking audits and fix plans delivered' },
  { value: '71/71', label: 'tests passing on the Rust GTM and GA4 auditor' },
  { value: '90%', label: 'accuracy, facial-recognition attendance model' },
];

export const CLIENT_WORK = [
  {
    sector: 'Compliance training, United States',
    work: 'GA4 and GTM configuration audit, ecommerce funnel verification in DebugView, Google Ads conversion and Consent Mode v2 review, Salesforce lead-flow gap analysis.',
    proof: 'view_item, add_to_cart and begin_checkout verified received in GA4 DebugView after item fixes.',
  },
  {
    sector: 'Fleet services, United States',
    work: 'Conversion-attribution investigation: rep-emailed payment links, checkout_source persistence design, CallRail call tracking, test-order evidence.',
    proof: 'Root-caused missing GTM on the offers template and source loss in checkout; fix plan sent to the client team.',
  },
  {
    sector: 'B2B SaaS, several clients',
    work: 'GA4 key-event audits, HubSpot form and meeting tracking, Meta, LinkedIn, X and OpenAI pixel wiring, consent-gating reviews.',
    proof: 'Found inverted meeting-event logic excluding the demo page, and a bulk consent change that cut sessions by about three quarters.',
  },
  {
    sector: 'Agency site, AI search',
    work: 'dataLayer event renaming, CTA and form-success tracking across GA4, Meta, LinkedIn and OpenAI, Meta Lead exclusion for a checklist funnel.',
    proof: 'Exclusion implemented, Preview-verified with video evidence, and published the same day.',
  },
  {
    sector: 'Robotics data pilot',
    work: 'X (Twitter) pixel conversion setup and diagnostics: form-submission event activation, click-ID and landing-page-view gap analysis.',
    proof: 'Website Form Submission event active and receiving; explained the tracked-vs-reported gap with evidence.',
  },
  {
    sector: 'Metals and mining, investor site',
    work: 'GA4 account audit, GTM container setup and installation, Search Console configuration QA.',
    proof: 'Audit delivered ahead of the client deadline; main container verified live.',
  },
];

export const PROJECTS = [
  {
    title: 'BrightHorizon GTM and GA4 Auditor',
    group: 'AI & Analytics',
    kind: 'AI product',
    year: '2025 to 2026',
    summary:
      'Chat interface that audits Google Tag Manager containers and GA4 properties with full context: container JSON ingestion, KV context caching, Gemini streaming over SSE, persistent threads. Rebuilt the backend in Rust with parity phases (71 of 71 local tests passing, live cutover in progress), GA4 Admin and Data API integration, function-calling chat with charts, and an Android build.',
    stack: ['Rust', 'TypeScript', 'React', 'Cloudflare Workers', 'Google Gemini', 'GA4 APIs', 'Postgres', 'Cloud Run'],
    link: 'https://github.com/saif78642/gtm_audit',
    linkLabel: 'GitHub repo',
  },
  {
    title: 'House Viewer, Rust and wgpu',
    group: 'Rust & Systems',
    kind: 'Graphics',
    year: '2026',
    summary:
      'A 25 by 36 ft house rendered in the browser: first a single-file WebGPU build with HDR, bloom, SSAO and PCF shadows, then a full Rust and wgpu version compiled to WebAssembly with ray-traced mode, adaptive resolution, and WebGL2 and CPU fallbacks. Published on Cloudflare Pages with a launch film.',
    stack: ['Rust', 'wgpu', 'WGSL', 'WebAssembly', 'WebGPU', 'Cloudflare Pages'],
    link: 'https://house-rust-wgpu.pages.dev/',
    linkLabel: 'Live site',
  },
  {
    title: 'Ladybird for Windows',
    group: 'Rust & Systems',
    kind: 'Open source build',
    year: '2026',
    summary:
      'Built and released a native Windows x64 build of the Ladybird browser: fork, GitHub Actions pipeline with vcpkg dependencies, clang-cl and MSVC, headless smoke test, verified on my own laptop. Released under my JohnCarter2021 GitHub account.',
    stack: ['C++ build systems', 'GitHub Actions', 'vcpkg', 'clang-cl', 'MSVC'],
    link: 'https://github.com/JohnCarter2021/ladybird/releases/tag/windows-x64-a7bc17a',
    linkLabel: 'Release',
  },
  {
    title: 'Nayta Patel Samaj platform',
    group: 'Web & Open Source',
    kind: 'Full stack',
    year: '2025 to 2026',
    summary:
      'Community platform covering 176 villages across 5 districts and 20 tehsils: React and Vite frontend with seven pages served from Cloudflare Workers, Node and Express backend design with MySQL and PostgreSQL schemas, bot-blocking rules verified live.',
    stack: ['React', 'Vite', 'Node', 'Express', 'MySQL', 'PostgreSQL', 'Cloudflare'],
    link: 'https://naytapatel.iammsk.workers.dev/',
    linkLabel: 'Live site',
  },
  {
    title: 'bolt.diy open-source contribution',
    group: 'Web & Open Source',
    kind: 'Open source',
    year: '2025',
    summary:
      'Contributed GenAI model integrations to the bolt.diy open-source project: Gemini 2.0 Flash thinking and DeepSeek R1 distill Llama 70B through Groq.',
    stack: ['TypeScript', 'Gemini', 'Groq', 'DeepSeek'],
    link: 'https://github.com/saif78642/bolt.diy',
    linkLabel: 'GitHub repo',
  },
  {
    title: 'Facial recognition attendance',
    group: 'AI & Analytics',
    kind: 'Machine learning',
    year: '2024',
    summary:
      'Convolutional neural network in Python that automates attendance from camera frames, reaching 90 percent classification accuracy on evaluation data.',
    stack: ['Python', 'CNNs', 'Computer vision'],
    link: '',
    linkLabel: '',
  },
  {
    title: 'whatRust settings, Dioxus port',
    group: 'Rust & Systems',
    kind: 'Systems',
    year: '2026',
    summary:
      'Porting a desktop app settings UI from JavaScript to Dioxus in Rust: typed API over 44 backend commands, generated i18n across 306 keys and four locales, shared dialog, toast and hotkey components, with unit tests and release smoke checks at each phase.',
    stack: ['Rust', 'Dioxus', 'Tauri', 'i18n'],
    link: '',
    linkLabel: '',
  },
  {
    title: 'Saif Explains Analytics',
    group: 'AI & Analytics',
    kind: 'Content',
    year: '2026',
    summary:
      'A video series explaining analytics implementation with proof at every step: real screens, charts and versus cards for numbers, chapter cards, no hype and no false claims. First episodes scripted and in production.',
    stack: ['Video editing', 'FFmpeg', 'Captions', 'Analytics education'],
    link: '',
    linkLabel: '',
  },
];

export const SKILLS = [
  {
    group: 'Analytics and measurement',
    items: [
      'Google Tag Manager', 'Google Analytics 4', 'Consent Mode v2', 'Google Ads conversions',
      'Meta Pixel', 'LinkedIn Insight Tag', 'X Pixel', 'OpenAI Pixel', 'CallRail',
      'HubSpot tracking', 'Search Console', 'Tag Assistant and DebugView QA',
      'Server-side and offline conversions', 'dataLayer design',
    ],
  },
  {
    group: 'Data and reporting',
    items: [
      'BigQuery SQL', 'Looker Studio', 'Power BI', 'Agency Analytics',
      'Excel audit workbooks', 'Python data analysis', 'Marketing mix modeling research (Google Meridian)',
    ],
  },
  {
    group: 'Languages',
    items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'Rust', 'SQL', 'Hindi (native)', 'English (fluent)'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'WebGPU and WGSL', 'WebAssembly', 'Accessibility-minded UI'],
  },
  {
    group: 'Backend and cloud',
    items: [
      'Spring Boot', 'Node and Express', 'Cloudflare Workers, KV, D1, Pages',
      'Google Cloud Run', 'Postgres', 'MySQL', 'REST APIs', 'SSE streaming',
    ],
  },
  {
    group: 'AI engineering',
    items: [
      'Google Gemini API', 'Function calling', 'Context caching', 'Prompt design for audits',
      'faster-whisper', 'FFmpeg and OpenCV pipelines', 'CNNs and regression modeling',
    ],
  },
  {
    group: 'Tools and practice',
    items: [
      'Git and GitHub Actions', 'Postman', 'Wrangler', 'Evidence-first QA with screenshots and video',
      'Audit reporting clients can act on', 'Zero-trust and least-privilege habits',
    ],
  },
];

export const TIMELINE = [
  {
    role: 'Data Analyst and Implementation Specialist',
    org: 'A2Z Digital Marketing, Indore',
    period: 'Jan 2024 to present',
    points: [
      'Implement and manage tracking with Google Tag Manager for accurate data collection.',
      'Analyze user behavior and campaign performance in Google Analytics 4.',
      'Build Looker Studio dashboards and query warehouse data in BigQuery.',
      'Client tracking audits and fixes through Rampiq, alongside the A2Z role.',
    ],
  },
  {
    role: 'B.Tech, Computer Science, Data Science specialisation',
    org: 'Acropolis Institute of Technology and Research, Indore',
    period: '2020 to 2024, 7.62 CGPA',
    points: [
      'Specialised in data science, analytics, visualisation and machine learning.',
      'Major projects in facial recognition and predictive modeling.',
    ],
  },
  {
    role: 'Class XII, CBSE',
    org: 'Little Flower School, Indore',
    period: '2020, 72.8 percent',
    points: [],
  },
];

export const CERTIFICATES = [
  {
    title: 'Google AI Professional Certificate',
    org: 'Google, via Coursera, eight courses',
    period: 'Completed Nov 2026',
    link: 'https://coursera.org/verify/professional-cert/O5CAKPUSEJN0',
  },
  {
    title: 'Java Full Stack, Digital Skills Readiness Program',
    org: 'Wipro TalentNext',
    period: 'May to Sep 2023, certified Oct 2023',
    link: '',
  },
];

export const METHOD = [
  { step: 'Measure first', text: 'Reproduce the defect in Preview and DebugView before claiming it exists.' },
  { step: 'Prove receipt', text: 'A tag firing is not a conversion recorded. Verify in the platform that spends the money.' },
  { step: 'Fix with evidence', text: 'Screenshots, video and container exports attached to every finding and fix.' },
  { step: 'Say what is unverified', text: 'Open checks are listed plainly instead of being rounded up to done.' },
];
