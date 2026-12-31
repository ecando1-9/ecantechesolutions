export const STUDIO_BRAND = {
  name: 'EcanTech E-Solutions',
  tagline: 'Software Engineering Studio',
  founder: 'Yuvakiran Reddy',
  founderRole: 'Founder & Lead Engineer, EcanTech E-Solutions',
  statement:
    'We design and build practical software that simplifies daily operations and helps businesses run online smoothly.',
  charanStoreUrl: 'https://charanorganics.com',
  charanAcademyUrl: 'https://learn.charanorganics.com',
  elAutoPostUrl: 'https://elautopost.vercel.app/',
  founderImageUrl:
    'https://res.cloudinary.com/dur6fkyoz/image/upload/v1773336396/ChatGPT_Image_Mar_12_2026_10_56_15_PM_wa8wob.png',
  charanLogoUrl: '/images/charan-organics-logo.jpg',
  elAutoPostLogoUrl:
    'https://res.cloudinary.com/dur6fkyoz/image/upload/v1776360689/eLautopost_logo_or7et5.png',
};

export const PROJECT_TYPES = [
  'E-Commerce Store',
  'Store + Course Portal',
  'Custom Web/Mobile Software',
  'Ongoing Tech Support',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const SELECT_PROJECT_TYPE_EVENT = 'ecantech:select-project-type';

export type ProjectStatus = 'Production' | 'In Development' | 'Prototype / Research';

export interface ServiceCategory {
  id: 'websites-ecommerce' | 'web-desktop-apps' | 'learning-platforms' | 'automation-apis';
  title: string;
  description: string;
  capabilities: string[];
  cta: string;
  projectType: ProjectType;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'websites-ecommerce',
    title: 'Business Websites & E-Commerce',
    description:
      'Fast, mobile-ready websites and online stores built to handle real product catalogs, orders, and payments reliably.',
    capabilities: [
      'Custom online storefronts',
      'Product catalog & checkout setup',
      'Payment & order management',
    ],
    cta: 'Start a Storefront',
    projectType: 'E-Commerce Store',
  },
  {
    id: 'web-desktop-apps',
    title: 'Custom Web & Desktop Applications',
    description:
      'Tailored software and internal tools designed around how your team actually tracks data, workflows, and operations.',
    capabilities: [
      'Admin dashboards & internal portals',
      'Windows & cross-platform apps',
      'Role-based access & reporting',
    ],
    cta: 'Plan Your App',
    projectType: 'Custom Web/Mobile Software',
  },
  {
    id: 'learning-platforms',
    title: 'Learning Platforms & Digital Products',
    description:
      'Dedicated course portals and protected student areas so educators and brands can sell knowledge alongside products.',
    capabilities: [
      'Gated course access control',
      'Student & enrollment management',
      'Course purchasing workflows',
    ],
    cta: 'Launch a Platform',
    projectType: 'Store + Course Portal',
  },
  {
    id: 'automation-apis',
    title: 'Business Automation & API Integrations',
    description:
      'Connect the services your business already relies on to cut down manual follow-ups, spreadsheets, and repetitive tasks.',
    capabilities: [
      'Third-party API integrations',
      'Automated alerts & notifications',
      'Ongoing updates & maintenance',
    ],
    cta: 'Automate a Workflow',
    projectType: 'Ongoing Tech Support',
  },
];

export interface PortfolioProject {
  id: string;
  name: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  imageFit: 'contain' | 'cover';
  imageBg: string;
  imageBadge?: string;
  caseStudyUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'charan-organics',
    name: 'Charan Organics Platform',
    status: 'Production',
    summary: 'Flagship D2C online store managing 300+ products, orders, payments, and shipping.',
    problem: 'Product sales, orders, shipping, and paid courses were difficult to manage across separate tools.',
    solution: 'Built one connected ecosystem linking a 300+ SKU storefront with automated order and admin workflows.',
    technologies: ['Custom Storefront', 'Fast Image Optimization', 'UPI & Cards', 'Shipping Automation', 'Order Alerts'],
    imageUrl: '/images/charan-organics-logo.jpg',
    imageAlt: 'Charan Organics Platform full logo',
    imageFit: 'contain',
    imageBg: '#ffffff',
    imageBadge: 'charanorganics.com',
    caseStudyUrl: '/work/charan-organics',
    liveUrl: 'https://charanorganics.com',
    liveLabel: 'Visit Storefront',
    featured: true,
  },
  {
    id: 'charan-organics-academy',
    name: 'Charan Organics Academy (LMS)',
    status: 'Production',
    summary: 'Dedicated online learning management platform for paid courses and enrolled students.',
    problem: 'Paid formula classes needed protected access and enrollment tracking separate from retail shopping.',
    solution: 'Launched a standalone gated academy subdomain with student accounts, course purchases, and admin control.',
    technologies: ['Online Academy', 'Protected Access', 'Student Accounts', 'Enrollment Admin'],
    imageUrl: '/images/charan-organics-logo.jpg',
    imageAlt: 'Charan Organics Academy learning management system logo',
    imageFit: 'contain',
    imageBg: '#ffffff',
    imageBadge: 'learn.charanorganics.com',
    caseStudyUrl: '/work/charan-organics',
    liveUrl: 'https://learn.charanorganics.com',
    liveLabel: 'Visit Academy',
  },
  {
    id: 'elautopost',
    name: 'elAutoPost',
    status: 'Production',
    summary: 'SaaS web platform for generating, scheduling, and publishing LinkedIn posts.',
    problem: 'Publishing consistently across personal profiles and company pages takes repetitive manual effort.',
    solution: 'Shipped an OAuth-connected queue with AI drafting, calendar scheduling, and live post status tracking.',
    technologies: ['Next.js', 'React', 'LinkedIn OAuth', 'Scheduling Queue'],
    imageUrl: 'https://res.cloudinary.com/dur6fkyoz/image/upload/v1776360689/eLautopost_logo_or7et5.png',
    imageAlt: 'elAutoPost LinkedIn content automation platform logo',
    imageFit: 'contain',
    imageBg: '#ffffff',
    liveUrl: 'https://elautopost.vercel.app/',
    liveLabel: 'Open App',
  },
  {
    id: 'emonitor',
    name: 'eMonitor',
    status: 'Production',
    summary: 'Windows personal safety and monitoring suite with an optional web admin dashboard.',
    problem: 'Cloud-only monitoring tools take data ownership away from the device owner.',
    solution: 'Built a local-first Windows app with activity logs, emergency email alerts, and optional cloud sync.',
    technologies: ['Python', 'Tkinter', 'Local Storage', 'Web Admin Portal'],
    imageUrl: 'https://github.com/user-attachments/assets/56fabf1c-b34a-4ff1-9480-3c548a54dc72',
    imageAlt: 'eMonitor Windows personal security application logo',
    imageFit: 'cover',
    imageBg: '#0b1528',
    liveUrl: 'https://emonitoradmin.vercel.app/',
    liveLabel: 'Admin Portal',
    githubUrl: 'https://github.com/ecando1-9/emonitor-releases/tree/main',
  },
  {
    id: 'emalware',
    name: 'E-Malware',
    status: 'Production',
    summary: 'Offline Windows malware scanner combining signature checks with explainable ML.',
    problem: 'Sensitive or offline environments cannot upload files to cloud antivirus APIs.',
    solution: 'Created a portable scanner with quarantine storage, PDF reports, and clear reasons behind each flag.',
    technologies: ['Python', 'Tkinter', 'Scikit-Learn', 'SQLite3'],
    imageUrl: 'https://github.com/user-attachments/assets/c8a7e176-3aca-44ec-b27a-34d42ca7ec02',
    imageAlt: 'E-Malware offline dual-engine malware detection emblem',
    imageFit: 'contain',
    imageBg: '#f0f7ff',
    liveUrl: 'https://github.com/ecando1-9/emalware/releases/download/v1.0.0/E-Monitor.exe',
    liveLabel: 'Download',
    githubUrl: 'https://github.com/ecando1-9/emalware',
  },
  {
    id: 'evideocut-pro',
    name: 'eVideoCut Pro',
    status: 'Production',
    summary: 'Portable Windows utility that turns long videos into ready-to-post vertical clips.',
    problem: 'Cutting, resizing to 9:16, and labeling short-form clips manually takes hours.',
    solution: 'Built a no-install desktop app powered by FFmpeg with overlapping cuts, overlays, and live preview.',
    technologies: ['Python', 'FFmpeg', 'Windows Desktop UI'],
    imageUrl: 'https://github.com/user-attachments/assets/b45a92b3-f559-4ef7-994e-36431c127200',
    imageAlt: 'eVideoCut Pro Windows video splitting utility graphic',
    imageFit: 'cover',
    imageBg: '#0b1528',
    liveUrl: 'https://github.com/ecando1-9/videocut/releases/download/v2.0.0/VideoCut_Pro.exe',
    liveLabel: 'Download',
    githubUrl: 'https://github.com/ecando1-9/videocut',
  },
  {
    id: 'eimage-steganography',
    name: 'eImage Steganography',
    status: 'Prototype / Research',
    summary: 'Offline desktop prototype for hiding and extracting files inside images using LSB.',
    problem: 'Exploring practical data-hiding techniques requires hands-on encoding and decoding tooling.',
    solution: 'Built a lightweight GUI tool using OpenCV for educational and cybersecurity research use.',
    technologies: ['Python', 'OpenCV'],
    imageUrl: 'https://github.com/user-attachments/assets/4eef95c2-f224-4611-8adc-66e1548dbb27',
    imageAlt: 'eImage Steganography LSB file hiding research graphic',
    imageFit: 'cover',
    imageBg: '#0b1528',
    githubUrl: 'https://github.com/ecando1-9/STEGNOGRAPHY-USING-LSB',
  },
];

export const CHARAN_CASE_STUDY = {
  title: 'Charan Organics',
  subtitle: 'Connected E-Commerce Storefront & Learning Academy',
  storeUrl: 'https://charanorganics.com',
  academyUrl: 'https://learn.charanorganics.com',
  status: 'Production' as ProjectStatus,
  role: 'Architecture, Full-Stack Development, Integrations & Deployment',
  overview:
    'A connected e-commerce and online learning ecosystem built for managing 300+ product SKUs, online payments, customer orders, shipping, course purchases, and protected student access.',
  verifiedFacts: [
    { value: '300+', label: 'Product SKUs in live catalog' },
    { value: '2', label: 'Connected apps (store & academy)' },
    { value: '1', label: 'Unified order & enrollment backend' },
    { value: 'Live', label: 'Serving real customers & students' },
  ],
  businessChallenge: [
    'Managing a 300+ SKU organic product catalog across desktop and mobile without slow page loads.',
    'Handling online payments, order records, shipping updates, and customer notifications without manual spreadsheets.',
    'Selling paid formula classes alongside physical products while keeping course content restricted to enrolled students.',
  ],
  solutionSummary: [
    'Built a dedicated online storefront and a separate gated learning academy connected through one structured database.',
    'Automated the core post-purchase flow across payment verification, order status tracking, email receipts, and WhatsApp alerts.',
    'Provided internal admin workflows to manage products, orders, enrollments, and customer records in one place.',
  ],
  modules: [
    {
      id: 'storefront',
      title: 'Storefront (charanorganics.com)',
      points: [
        'Structured catalog supporting 300+ product SKUs with clean mobile browsing.',
        'Optimized, fast-loading product imagery so pages open quickly on mobile.',
        'Streamlined cart and mobile-friendly checkout flow.',
      ],
    },
    {
      id: 'academy',
      title: 'Learning Academy (learn.charanorganics.com)',
      points: [
        'Separate subdomain isolating student course delivery from retail traffic.',
        'Protected lesson access gated strictly by active enrollment records.',
        'Clean student account and course purchase workflows.',
      ],
    },
    {
      id: 'admin',
      title: 'Admin Functionality',
      points: [
        'Centralized order viewing, fulfillment progress, and status management.',
        'Product catalog maintenance across categories and variants.',
        'Student and enrollment tracking for academy access control.',
      ],
    },
    {
      id: 'integrations',
      title: 'Payments & Integrations',
      points: [
        'Verified UPI and card checkout with automatic payment confirmation.',
        'Automated shipping labels and live parcel tracking updates.',
        'Instant email receipts and direct WhatsApp order alerts for customers.',
      ],
    },
  ],
  architectureStack: [
    { name: 'Mobile-First Storefront', role: 'Fast, search-friendly pages designed to convert mobile visitors smoothly' },
    { name: 'Customer & Admin Portals', role: 'Simple screens for shopping, checkout, learning, and order management' },
    { name: 'Secure Accounts & Records', role: 'Protected customer, order, and student data with role-based privacy' },
    { name: 'Reliable Cloud Hosting', role: 'Stable production hosting that keeps the store responsive every day' },
    { name: 'Image Optimization', role: 'Compressed, fast-loading product visuals that help customers reach your catalog faster' },
    { name: 'Automated Email Updates', role: 'Instant order confirmations, receipts, and student account emails' },
  ],
  securityAndAuth: [
    'Role-based and enrollment-based access control protecting admin tools and paid courses.',
    'Server-side verification of payments before confirming orders or unlocking lessons.',
    'Private isolation of payment, email, and notification credentials on the server.',
    'Input validation and access rules safeguarding customer, order, and student records.',
  ],
  engineeringDecisions: [
    {
      title: 'Separate Subdomains, Connected Operations',
      description:
        'Hosting the storefront (charanorganics.com) and learning academy (learn.charanorganics.com) separately keeps student learning focused and lets either platform update independently while staying connected to the same order and enrollment records.',
    },
    {
      title: 'Server-Verified Order Lifecycle',
      description:
        'Order confirmations and course unlocks happen only after server-side payment verification, preventing spoofed client requests from granting unpaid access.',
    },
    {
      title: 'Independent Business Integrations',
      description:
        'Image optimization, automated emails, shipping, and WhatsApp alerts run through separate server connections so each workflow stays reliable, easy to maintain, and private.',
    },
  ],
};

export interface CapabilityGroup {
  id: string;
  title: string;
  items: string[];
}

export const TECHNICAL_CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & API Development',
    items: ['REST APIs', 'Server-Side Logic', 'Authentication', 'Webhooks'],
  },
  {
    id: 'database-infra',
    title: 'Database & Hosting',
    items: ['Supabase', 'PostgreSQL', 'Railway', 'Vercel', 'Cloudinary'],
  },
  {
    id: 'integrations',
    title: 'Third-Party Integrations',
    items: ['Payment Gateways', 'Shipping APIs', 'WhatsApp APIs', 'Resend Email', 'OAuth Flows'],
  },
  {
    id: 'desktop',
    title: 'Desktop Application Development',
    items: ['Python', 'Tkinter', 'SQLite3', 'FFmpeg', 'OpenCV', 'Scikit-Learn'],
  },
  {
    id: 'quality',
    title: 'DevOps, Cloud & Maintenance',
    items: [
      'Docker',
      'Kubernetes',
      'AWS',
      'AWS Amplify',
      'Git & GitHub',
      'CI/CD Pipelines',
      'Debugging',
      'Performance Optimisation',
      'Security Fundamentals',
      'Ongoing Support',
    ],
  },
];

export interface JourneyItem {
  date: string;
  project: string;
  summary: string;
  status: ProjectStatus;
}

export const ENGINEERING_JOURNEY: JourneyItem[] = [
  {
    date: 'Nov 2025',
    project: 'eImage Steganography',
    summary: 'Built an offline LSB file-hiding research tool using Python and OpenCV.',
    status: 'Prototype / Research',
  },
  {
    date: 'Dec 2025',
    project: 'eVideoCut Pro',
    summary: 'Released a portable Windows utility using FFmpeg to split long videos into vertical clips.',
    status: 'Production',
  },
  {
    date: 'Jan 2026',
    project: 'eMonitor',
    summary: 'Shipped a local-first Windows safety monitoring app with email alerts and a web admin portal.',
    status: 'Production',
  },
  {
    date: 'Mar 2026',
    project: 'E-Malware',
    summary: 'Built an offline dual-engine malware scanner combining signature checks with explainable ML.',
    status: 'Production',
  },
  {
    date: '2026',
    project: 'Charan Organics Storefront & Academy',
    summary: 'Delivered a live 300+ SKU online store and gated LMS academy (learn.charanorganics.com).',
    status: 'Production',
  },
  {
    date: 'Apr 2026',
    project: 'elAutoPost',
    summary: 'Launched a LinkedIn content scheduling and publishing SaaS with OAuth and status tracking.',
    status: 'Production',
  },
];

export const STUDIO_FAQS = [
  {
    question: 'What types of projects do you take on?',
    answer:
      'Business websites, online stores, course portals, internal dashboards, Windows utilities, API integrations, and ongoing maintenance.',
  },
  {
    question: 'Do I need technical knowledge to start a project?',
    answer:
      'No. Share your business goal or current manual process, and we will recommend a straightforward plan and scope.',
  },
  {
    question: 'How is a project scoped and quoted?',
    answer:
      'Every quote is based on your specific features, workflows, and integrations after a quick discussion via WhatsApp or email.',
  },
  {
    question: 'Are all projects shown in your portfolio live in production?',
    answer:
      'Each project is labeled honestly as Production or Prototype / Research so you can see exactly what is live.',
  },
  {
    question: 'What happens after I submit the contact form?',
    answer:
      'Yuvakiran Reddy replies directly on WhatsApp to clarify your requirements and share next steps, timeline, and a tailored quote.',
  },
  {
    question: 'Do you support and update software after launch?',
    answer:
      'Yes. We offer ongoing fixes, integration updates, security checks, and feature additions as your business grows.',
  },
];
