/**
 * ============================================================
 *  EDIT THIS FILE to update the whole website.
 *  Every section (hero, about, experience, projects, skills,
 *  achievements, contact) reads its content from here.
 *  Add a project = add one object to `projects`. That's it.
 * ============================================================
 */

export const profile = {
  name: 'Somoydip Chakraborty',
  firstName: 'Somoydip',
  role: 'Aspiring Product Manager | Product Analyst | Business & Data Enthusiast',
  headline: 'I turn business problems into products people actually use.',
  intro:
    'Computer Science engineer from KIIT, working in B2B demand generation at BeFiSc, ' +
    'where I sit at the intersection of fintech, identity verification and growth. ' +
    'I build product teardowns, PRDs, dashboards and working software to understand ' +
    'how great products are made, measured and sold.',
  location: 'Noida, India',
  email: 'somoydipchakraborty@gmail.com',
  github: 'https://github.com/Somoydip',
  linkedin: 'https://www.linkedin.com/in/somoydip/',
  // Replace this file with your real photo (keep the same filename, or update the path).
  photo: './profile-placeholder.svg',
  availability: 'Open to APM / Product Analyst opportunities',
};

export const about = {
  paragraphs: [
    'I am a Computer Science and Engineering student at KIIT University with experience across product-oriented thinking, business development, GTM strategy, data analysis and technology. Most people pick a lane, engineering or business. I have deliberately worked in both, because product management lives exactly where they meet.',
    'At BeFiSc, a fintech identity-verification company, I work on B2B demand generation: researching NBFC and fintech prospects, running outbound, and learning how verification and fraud-prevention products are actually bought. Before that, at Steel Authority of India Limited, I built a Material Gatepass Management System that digitised material movement tracking.',
    'On campus I lead Kraya & Kuber, KIIT\u2019s 400+ member Marketing & Finance society, as President, running teams, recruitment drives that brought in 1,300+ registrations, and campaigns that reached 500K+ people on Instagram.',
  ],
  interests: [
    'Product Management',
    'Product Strategy',
    'Business Analysis',
    'Data Analytics',
    'Growth Strategy',
    'Technology & Innovation',
  ],
};

export const experience = [
  {
    company: 'BeFiSc',
    role: 'Demand Generation',
    period: '2026 · Present',
    place: 'Noida · Fintech / Identity Verification',
    points: [
      'B2B demand generation and outbound prospecting for identity-verification and fraud-prevention products.',
      'Research potential clients across NBFCs and fintechs; identify business opportunities and decision-makers.',
      'Lead generation, LinkedIn outreach and CRM workflows (Zoho CRM, Apollo, Lusha).',
      'Front-row exposure to how KYC, verification and risk products are positioned, priced and sold.',
    ],
  },
  {
    company: 'Steel Authority of India Limited (SAIL)',
    role: 'IT Intern',
    period: 'Internship',
    place: 'Enterprise IT',
    points: [
      'Developed a Material Gatepass Management System for tracking material movement in and out of plant premises.',
      'Built with Java, SQL, Oracle Database, JSP and Apache Tomcat.',
      'Contributed to improving material movement tracking and inventory management processes.',
    ],
  },
  {
    company: 'Kraya & Kuber, KIIT University',
    role: 'President, Marketing & Finance Society',
    period: '2026 · Present',
    place: 'KIIT University, Bhubaneswar',
    points: [
      'Lead a 400+ member society; manage multiple teams and coordinate cross-functional operations.',
      'Recruitment and marketing initiatives generating 1,300+ registrations.',
      'Grew Instagram to 500K+ reach and 1.5K+ new followers through campaign-led content.',
    ],
  },
];

/**
 * Projects, newest first. Fields:
 *  title, tagline, description, tags[], github (optional repo URL), demo (optional live URL),
 *  note (optional non-link label shown when there is no public repo),
 *  accent (hex used for the card glow), featured (bigger card)
 */
export const projects = [
  {
    title: 'CRED: Product Teardown + PRD',
    tagline: 'Why a bill-payment app is really a trust-filtered audience business',
    description:
      'Deep teardown of CRED\u2019s 750+ credit-score gate, rewards economics and lending flywheel, ' +
      'followed by a full PRD for a rewards-transparency layer: rupee-denominated statements, a guaranteed ' +
      'redemption floor, RICE prioritisation, metrics tree and experiment design.',
    tags: ['Product Teardown', 'PRD', 'RICE', 'Metrics', 'Fintech'],
    github: 'https://github.com/Somoydip/apm-portfolio/tree/main/project-01-cred-teardown-prd',
    accent: '#c6f000',
    featured: true,
  },
  {
    title: 'Campaign & Inventory Dashboard',
    tagline: 'SQL + Power BI analytics for an Indian D2C brand (Mamaearth example)',
    description:
      'Interactive dashboard analysing campaign CTR, conversion rate, ROAS and inventory turnover across ' +
      'Google, Meta, WhatsApp CRM, YouTube and influencer channels, by region and city tier. ' +
      'Key finding: the lowest-CTR channel delivered the best conversion and ROAS.',
    tags: ['SQL', 'Power BI', 'DAX', 'KPIs', 'Data Analysis'],
    github: 'https://github.com/Somoydip/apm-portfolio/tree/main/project-02-campaign-inventory-dashboard',
    accent: '#22d3ee',
    featured: true,
  },
  {
    title: 'Reducing KYC Drop-Off: Case Study',
    tagline: 'Where Indian fintech onboarding leaks, and how to fix it',
    description:
      'Funnel analysis of digital KYC (mobile OTP → PAN → Aadhaar/DigiLocker → selfie → penny-drop → approval) ' +
      'using Groww/Zerodha and PhonePe/Paytm as public examples. India-specific friction, RICE-prioritised ' +
      'solutions, compliance guardrails and an experiment plan.',
    tags: ['Case Study', 'Funnel Analysis', 'RICE', 'KYC', 'Fintech'],
    github: 'https://github.com/Somoydip/apm-portfolio/tree/main/project-03-kyc-dropoff-case-study',
    accent: '#f472b6',
    featured: true,
  },
  {
    title: 'NEON DECK: Party DJ Website',
    tagline: 'An auto-DJ that drops every song straight into its best part',
    description:
      'Pick languages, genres and favourite artists; NEON DECK builds a 50-song set from a 1000-track ' +
      'catalogue (Hindi, Punjabi, Haryanvi, Bengali, Tamil, Telugu) and crossfades hook-to-hook between two decks, ' +
      'with an ambient glow that reflects each video\u2019s colours. Live and mobile-ready.',
    tags: ['JavaScript', 'YouTube API', 'Product Design', 'Web App'],
    github: 'https://github.com/Somoydip/apm-portfolio/tree/main/project-04-dj-party-playlist',
    demo: 'https://neon-deck-sandy.vercel.app',
    accent: '#a78bfa',
    featured: true,
  },
  {
    title: 'Enterprise Agro-Industrial ERP Suite',
    tagline: 'Rice mill ERP: gate telemetry, offline PWA and Pure FAQ CMR',
    description:
      'Full ERP for rice mill operations across two units: weighbridge gate console with tare-drift guardrails, ' +
      'offline-first field procurement PWA, milling and 68% outturn tracking, Pure FAQ quality lab, CMR dispatch, ' +
      'statutory registers and a SHA-256 audit chain. Eight role-based logins, demo PIN 1001 for Owner.',
    tags: ['ERP', 'PWA', 'RBAC', 'JavaScript', 'Systems Design'],
    github: 'https://github.com/Somoydip/enterprise-agro-industrial-erp',
    demo: 'https://enterprise-agro-industrial-erp.vercel.app',
    accent: '#4ade80',
    featured: true,
  },
  {
    title: 'Personal Brand Website',
    tagline: 'Fintech-style personal brand site, built and shipped live',
    description:
      'Premium personal brand website in a deep green and lime fintech design language: floating header, ' +
      'rotating hero, project marquee, sticky how-it-works, use-case tabs, FAQ and contact form. ' +
      'Fully responsive with a working mobile menu and reduced-motion support.',
    tags: ['Web Design', 'JavaScript', 'Personal Brand', 'Responsive'],
    github: 'https://github.com/Somoydip/somoydip-brand-site',
    demo: 'https://somoydip-brand-site.vercel.app',
    accent: '#a9e04e',
    featured: true,
  },
  {
    title: 'AI Hand Sign to Natural Language Translator',
    tagline: 'Computer vision that turns gestures into spoken words',
    description:
      'Real-time hand-landmark detection with MediaPipe and OpenCV, gesture classification from finger-state ' +
      'geometry, a hold-to-confirm sentence builder and text-to-speech output, built for accessible communication.',
    tags: ['Python', 'Computer Vision', 'MediaPipe', 'OpenCV', 'Gesture Recognition'],
    note: 'Code available on request',
    accent: '#34d399',
  },
  {
    title: 'Material Gatepass Management System',
    tagline: 'Digitising material movement at SAIL',
    description:
      'Gatepass creation, approval workflow and material in/out tracking for plant premises. ' +
      'Java servlets + JSP on Apache Tomcat with an Oracle database, built during my SAIL IT internship.',
    tags: ['Java', 'SQL', 'Oracle', 'JSP', 'Apache Tomcat'],
    note: 'Code available on request',
    accent: '#fbbf24',
  },
  {
    title: 'Incident Management System',
    tagline: 'Ticket lifecycle, priorities and SLA tracking with a REST API',
    description:
      'Java backend exposing REST endpoints for incident CRUD, assignment, comments and SLA-breach detection ' +
      '(P1–P4), backed by a relational schema and a live dashboard.',
    tags: ['Java', 'REST APIs', 'Backend', 'Database Design'],
    note: 'Code available on request',
    accent: '#fb7185',
  },
];

export const skills = [
  {
    category: 'Programming & Technical',
    items: ['Java', 'Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Data & Analytical',
    items: ['Data Analysis', 'Excel', 'SQL Queries', 'Data Visualisation', 'Business Analysis', 'Problem Solving'],
  },
  {
    category: 'Product & Business',
    items: ['Product Management', 'Product Research', 'Market Research', 'GTM Strategy', 'Competitive Analysis', 'User Research', 'Business Development'],
  },
  {
    category: 'Tools',
    items: ['Git & GitHub', 'VS Code', 'Zoho CRM', 'Apollo', 'Lusha', 'Power BI'],
  },
];

export const achievements = [
  { value: 400, suffix: '+', label: 'Society members led', note: 'President, Kraya & Kuber, KIIT\u2019s Marketing & Finance society' },
  { value: 1300, suffix: '+', label: 'Recruitment registrations', note: 'Generated through society recruitment & marketing initiatives' },
  { value: 500, suffix: 'K+', label: 'Instagram reach', note: 'Campaign-led content for Kraya & Kuber events' },
  { value: 1.5, suffix: 'K+', label: 'Follower growth', decimals: 1, note: 'Organic growth during my leadership tenure' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
