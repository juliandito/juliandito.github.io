import type { Capability, Experience, Project, ProofPoint } from '../types'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const proofPoints: ProofPoint[] = [
  { value: '5+ years', label: 'Building software that businesses depend on' },
  { value: '5 industries', label: 'HR & payroll, finance, data analytics, manufacturing, education' },
  { value: 'PSM I', label: 'Certified Scrum Master for predictable, collaborative delivery' },
]

export const capabilities: Capability[] = [
  {
    title: 'Automate manual operations',
    description:
      'Turn complex, spreadsheet-heavy processes such as payroll, finance reporting, and ERP workflows into accurate, automated systems your team can rely on.',
    tools: ['Go', 'Python', 'NestJS', 'Laravel', 'PostgreSQL'],
  },
  {
    title: 'Ship faster, with fewer surprises',
    description:
      'Standardized deployments, CI/CD pipelines, and isolated test environments, run through Scrum, so releases are frequent, safe, and predictable.',
    tools: ['Kubernetes', 'Docker', 'Jenkins', 'GitHub Actions', 'Scrum'],
  },
  {
    title: 'Secure platforms that scale',
    description:
      'Enterprise SSO, hardened access control, background processing, and monitoring, so the platform grows with the business and issues are caught before customers notice.',
    tools: ['Azure AD', 'Redis', 'Elasticsearch', 'Prometheus', 'React', 'Vue'],
  },
]

export const experience: Experience[] = [
  {
    company: 'Brighty Official',
    role: 'Senior Fullstack Developer',
    period: 'Jun 2026 — Present',
    location: 'Bekasi, Indonesia',
    highlights: [
      'Automated end-to-end payroll on the HRIS platform, covering compensation rules, tax calculations, and compliance workflows for accurate payroll at scale.',
      'Kept facial-recognition attendance fast and reliable during peak check-in times by offloading heavy processing and reducing compute overhead.',
      'Strengthened multi-tenant security with hardened authentication and access control, protecting customer data across the SaaS platform.',
      'Introduced monitoring across APIs, databases, and background jobs so incidents are caught early, and authored system documentation that speeds up team onboarding.',
    ],
  },
  {
    company: 'VA Insight Software Pte Ltd',
    role: 'Software Engineer',
    period: 'Oct 2022 — Jun 2026',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Enabled enterprise adoption of a data intelligence platform by integrating Microsoft Entra ID single sign-on and role-based access control.',
      'Made releases faster and safer by standardizing Kubernetes deployments, improving CI/CD pipelines, and provisioning isolated test environments.',
      'Gave users richer analysis through query builder and interactive data visualization enhancements for exploring large-scale information.',
      'As Certified Scrum Master, strengthened cross-team collaboration and delivery predictability.',
    ],
  },
  {
    company: 'Machine Vision Indonesia',
    role: 'Back End Developer',
    period: 'Nov 2021 — Oct 2022',
    location: 'Surabaya, Indonesia',
    highlights: [
      'Delivered ERP solutions for multiple clients across the full lifecycle, from requirement gathering to deployment.',
      'Shortened proof-of-concept and internal tooling time by building on open-source platforms like Directus and Appsmith.',
      'Supported go-live, data migration, and integration in client environments, keeping systems stable after delivery.',
    ],
  },
  {
    company: 'MechTech Indonesia',
    role: 'Web Developer',
    period: 'Apr 2021 — Oct 2022',
    location: 'Surabaya, Indonesia',
    highlights: [
      'Built and owned the company Learning Management System, enabling it to sell online courses beyond its WordPress site.',
      'Modernized legacy modules and improved performance and SEO to support a growing user base.',
      'Mentored three internship batches through technical guidance and knowledge sharing.',
    ],
  },
]

export const contactLinks = [
  {
    label: 'Email',
    value: 'sjuliandito@gmail.com',
    href: 'mailto:sjuliandito@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kevinjuliandito',
    href: 'https://www.linkedin.com/in/kevinjuliandito/',
  },
  {
    label: 'GitHub',
    value: 'github.com/juliandito',
    href: 'https://github.com/juliandito',
  },
]

export const resumeHref = asset('resume-kevin.pdf')
export const profilePhoto = asset('media/profile/photo.jpg')

export const projects: Project[] = [
  {
    id: 'grooving-pips',
    icon: '💼',
    title: 'Grooving Pips',
    summary:
      'One HR system for contracts, face-recognition attendance, leave, operations and payroll, behind a single company login.',
    challenge:
      'HR worked out pay by gathering attendance, leave, overtime, contract changes and resignations from separate places. Indonesian rules like BPJS, THR and carried-over corrections made mistakes easy and costly. Database changes were also unmanaged, with no migration history, so every release risked environments drifting apart.',
    overview:
      'Grooving Pips covers contracts, attendance, leave, operations, payroll, and compensation and benefits. I built the payroll module end to end and connected it to every HR module, so contract dates, schedules, overtime, leave encashments and salaries all feed pay without double payments. I also added BPJS, THR and off-cycle runs, HR-to-C-level approval, bank transfer export and emailed PDF payslips, and sped up face-recognition check-in. I also introduced managed database migrations (goose and Alembic) across three services, where schema changes had previously been applied without any tracking.',
    scope: 'Work',
    role: 'Fullstack engineering',
    thumbnail: asset('media/projects/pips-1.png'),
    hero: asset('media/projects/pips-1.png'),
    tools: ['Go (Fiber)', 'GORM', 'PostgreSQL', 'Redis', 'goose', 'Python (FastAPI, Alembic, OpenCV)', 'Vue 3', 'Vite', 'Pinia', 'Tailwind CSS', 'MediaPipe', 'Docker Compose', 'GitHub Actions', 'Nomad', 'Infisical'],
    highlights: [
      'Payroll connected to every HR module',
      'Faster, steadier face-recognition check-in',
      'Managed database migrations introduced',
    ],
    screenshots: [
      {
        src: asset('media/projects/pips-1.png'),
        alt: 'Grooving Pips admin dashboard with headcount, attendance and payroll status',
      },
      {
        src: asset('media/projects/pips-2.png'),
        alt: 'Live attendance log with face-match score, location and device',
      },
      {
        src: asset('media/projects/pips-3.png'),
        alt: 'Payroll run steps from draft to paid, with calculated totals and review notes',
      },
      {
        src: asset('media/projects/pips-4.png'),
        alt: 'Employee time summary feeding the payroll run',
      },
      {
        src: asset('media/projects/pips-5.png'),
        alt: 'Overtime dashboard with hours and cost by department',
      },
      {
        src: asset('media/projects/pips-6.png'),
        alt: 'Multi-level approval workflows, including payroll run approval',
      },
    ],
    takeaways: [
      'Payroll is where every module meets; one rule for join and exit dates kept them from disagreeing.',
      'Payroll demands close attention to edge cases and number accuracy: every module must agree to the last rupiah, so overtime, leave and corrections are calculated in one shared place.',
      'Freeze money records at the moment of decision, so later edits can\'t rewrite what someone was paid.',
      'Corrections should add new entries against what was already paid, never overwrite old ones.',
      'Block the run on bad data, and let HR fix it right where it\'s found.',
      'Moving from unmanaged schema changes to versioned migrations, run as their own release step, made every database change recorded, repeatable and safe to roll out.',
    ],
  },
  {
    id: 'grooving-wave',
    icon: '🌊',
    title: 'Grooving Wave',
    summary:
      'Helps brands run KOL and affiliate campaigns in one place, from scheduling creators to collecting their post results, with background automation that keeps campaign data up to date.',
    challenge:
      'Brands tracked KOL and affiliate schedules, post links and results by hand in spreadsheets and chats, chasing each creator for their link after posting. Recurring work like data refreshes, renewals and reminder emails also had to run without anyone triggering it.',
    overview:
      'Grooving Wave lets brands manage creator schedules, briefs, affiliate products and approvals, with campaign performance from TikTok data via RapidAPI. I worked mostly on the backend: moved all recurring jobs out of the API into a separate cron service, added Prometheus and Grafana monitoring, built a secure email flow for KOLs to submit post links, and reworked login with access and refresh tokens. I also built smaller frontend features such as the submission page, a tutorial tray and a landing page with live pricing.',
    scope: 'Work',
    role: 'Backend engineering & frontend features',
    thumbnail: asset('media/projects/wave-1.png'),
    hero: asset('media/projects/wave-1.png'),
    tools: ['Go (Fiber)', 'GORM', 'PostgreSQL', 'Redis', 'gocron', 'Prometheus', 'Grafana', 'Docker Compose', 'GitHub Actions', 'Nuxt 3 (Vue)', 'Astro', 'RapidAPI'],
    highlights: [
      'Automated collection of KOL post links',
      'Background jobs that run separately and can be monitored',
      'Stronger authentication with access and refresh tokens',
    ],
    screenshots: [
      {
        src: asset('media/projects/wave-1.png'),
        alt: 'Grooving Wave dashboard with KOL awareness, budget and tracker metrics',
      },
      {
        src: asset('media/projects/wave-2.png'),
        alt: 'KOL Discovery page for finding TikTok Shop creators by product category',
      },
      {
        src: asset('media/projects/wave-3.png'),
        alt: 'KOL schedule list with status summary and order details',
      },
      {
        src: asset('media/projects/wave-4.png'),
        alt: 'Affiliate sample requests synced from TikTok Shop',
      },
    ],
    takeaways: [
      'Scheduled jobs belong in their own service, so scaling the API never runs the same job twice.',
      'Background jobs fail silently unless you measure them; a dashboard answers "did it run?" in seconds.',
      'A public link is an entry point like any other and needs the same rate limits, token checks and approval rules.',
    ],
  },
  {
    id: 'insight-portal',
    icon: '🔎',
    title: 'Insight Portal Origin',
    summary:
      'Helps organizations find and understand information in large datasets quickly, with enterprise login and deployment flexible enough for on-premise clients.',
    challenge:
      'Organizations working with large volumes of data needed a fast, accurate way to search, filter, and make sense of it, inside their own corporate security policies and infrastructure.',
    overview:
      'Insight Portal is a data analytics and visualization platform for large-scale data. Users can build complex queries without writing code, search across datasets instantly, and explore relationships through interactive graphs and charts. I worked on the query builder, visualizations, enterprise single sign-on, and the Kubernetes-based deployment that lets the platform scale to more users and run on client infrastructure.',
    scope: 'Work',
    role: 'Fullstack engineering & deployment',
    thumbnail: asset('media/projects/insight-portal-2.jpg'),
    hero: asset('media/projects/insight-portal-2.jpg'),
    tools: ['Django DRF', 'Vue JS', 'PostgreSQL', 'MSSQL', 'Redis', 'Elasticsearch', 'Kubernetes', 'Docker'],
    highlights: ['Faster information discovery', 'Enterprise-ready SSO', 'Runs in client infrastructure'],
    screenshots: [
      {
        src: asset('media/projects/insight-portal-hero.jpg'),
        alt: 'Main hero image of Insight Portal',
      },
      {
        src: asset('media/projects/insight-portal-1.jpg'),
        alt: 'Insight Portal dashboard showing chart feature',
      },
      {
        src: asset('media/projects/insight-portal-2.jpg'),
        alt: 'Insight Portal dashboard showing tactical visualization',
      },
      {
        src: asset('media/projects/insight-portal-3.jpg'),
        alt: 'Insight Portal search engine',
      },
    ],
    takeaways: [
      'Working across the full product lifecycle keeps engineering decisions tied to the product vision and business goals.',
      'Enterprise customers adopt faster when the product fits their existing identity and security setup.',
      'Running Kubernetes on bare-metal VMs let us serve clients whose infrastructure did not support Docker, so more clients could adopt the platform.',
    ],
  },
  {
    id: 'manufacture-execution-system',
    icon: '⚙️',
    title: 'Manufacture Execution System (MES)',
    summary:
      'One place for a client to manage and find spare parts, with e-commerce-style search and configurable item data.',
    challenge:
      'A manufacturing client needed to manage its spare-part resources and let staff find the right part quickly, with item details that vary widely from one part type to another.',
    overview:
      'An ERP platform built for the client to manage its spare-part resources. It reuses an existing set of core services (such as login and permissions) to get started quickly, then adds features tailored to the client: e-commerce-style search and filtering, stable ERP workflows, and a flexible data model so each item type can carry its own details without custom development.',
    scope: 'Work',
    role: 'Backend engineering & client deployment',
    thumbnail: asset('media/projects/mes-1.png'),
    hero: asset('media/projects/mes-1.png'),
    tools: ['Nest JS', 'Vue JS', 'PostgreSQL', 'MongoDB', 'gRPC'],
    highlights: ['Faster spare-part lookup', 'Configurable per client', 'Legacy data migrated'],
    screenshots: [
      {
        src: asset('media/projects/mes-1.png'),
        alt: 'Login page and dashboard of the MES application',
      },
      {
        src: asset('media/projects/mes-2.png'),
        alt: 'Sparepart search page with filter and search result list',
      },
      {
        src: asset('media/projects/mes-3.png'),
        alt: 'Sparepart database and detail page',
      },
      {
        src: asset('media/projects/mes-4.png'),
        alt: 'System configuration page',
      },
    ],
    takeaways: [
      'Reusing proven core services shortens time to delivery and lets the team focus on what the client actually needs.',
      'Flexibility is valuable, but it needs deliberate design up front to avoid long-term maintenance costs.',
      'Being on site for client deployments builds the problem-solving and communication skills needed to deliver under pressure.',
    ],
  },
  {
    id: 'mechtech',
    icon: '📖',
    title: 'MechTech Indonesia LMS Platform',
    summary:
      'Opened an online course channel with payments and certificates, later rebuilt to support a growing user base.',
    challenge:
      'In 2020, MechTech Indonesia relied solely on a WordPress site, which limited its ability to sell and deliver online courses.',
    overview:
      'I built a complete Learning Management System: an online course area for students and an admin panel for managing courses, users, payments, and certificate generation. After about a year in production, the growing user base called for more modern and flexible features, so we rebuilt the platform on a new backend and frontend and migrated the live product and its data.',
    scope: 'Work',
    role: 'Product owner & fullstack developer',
    thumbnail: asset('media/projects/mechtech-1.png'),
    hero: asset('media/projects/mechtech-1.png'),
    tools: ['Laravel', 'MySQL', 'jQuery', 'Rich Text Editor integration (TinyMCE)', 'Payment Gateway Integration (Midtrans)', 'Golang Gin', 'Vue JS'],
    highlights: ['New online revenue channel', 'Payments & certificates built in', 'Live platform migrated'],
    screenshots: [
      {
        src: asset('media/projects/mechtech-1.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-2.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-3.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-4.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-5.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-6.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-7.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-8.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-9.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-10.png'),
        alt: 'MechTech LMS',
      },
      {
        src: asset('media/projects/mechtech-11.png'),
        alt: 'MechTech LMS',
      },
    ],
    takeaways: [
      'Owning a product end to end means adapting quickly as business needs change during development.',
      'Migrating a live product needs careful planning so customers and their data are never put at risk.',
    ],
  },
  {
    id: 'reporting-system',
    icon: '📊',
    title: 'Auto Reporting System',
    summary:
      'Turns complex Excel finance reports into structured data and interactive reports, cutting manual report preparation.',
    challenge:
      'An enterprise client depended on complex Excel-based financial reports that were time-consuming to prepare and hard to turn into clear, shareable insight.',
    overview:
      'Working closely with the client to define requirements, I designed and built a reporting system with a guided workflow: upload the Excel file, preview it, configure charts, and generate the report. A data processing engine turns the spreadsheets into structured datasets, and I set up the testing environments, deployment, and operational workflows to run it reliably.',
    scope: 'Project',
    role: 'Fullstack engineer',
    period: 'Jan 2026 — May 2026',
    thumbnail: asset('media/projects/reporting-1.png'),
    hero: asset('media/projects/reporting-1.png'),
    tools: ['Golang', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Tailwind CSS', 'DaisyUI'],
    highlights: ['Less manual reporting', 'Built around client requirements', 'Ready-to-run environments'],
    screenshots: [
      {
        src: asset('media/projects/reporting-1.png'),
        alt: 'Reporting system',
      },
      {
        src: asset('media/projects/reporting-2.png'),
        alt: 'Reporting system',
      },
      {
        src: asset('media/projects/reporting-3.png'),
        alt: 'Reporting system',
      },
      {
        src: asset('media/projects/reporting-4.png'),
        alt: 'Reporting system',
      },
      {
        src: asset('media/projects/reporting-5.png'),
        alt: 'Reporting system',
      },
    ],
    takeaways: [
      'Aligning early and often with the client on requirements keeps the product focused on the reports they actually use.',
      'A simple step-by-step workflow (upload → preview → configure → generate) makes powerful tooling usable by non-technical finance teams.',
    ],
  },
  {
    id: 'timatcher',
    icon: '👥',
    title: 'TiMatcher',
    summary:
      'Automated lecturer-defined group formation; won 1st Best Web Application at PENS Fest 2022.',
    challenge:
      'Lecturers at PENS formed student groups by hand using their own formulas, a slow and repetitive process.',
    overview:
      'TiMatcher automates group creation based on the formulas lecturers define. Built for PENS Fest 2022 (organized by SimHive / AgileTeknik), it was developed over a few months with Agile practices from day one, with each iteration bringing a meaningful improvement. It won 1st place in the Best Web Application category.',
    scope: 'Project',
    role: 'Fullstack developer',
    thumbnail: asset('media/projects/timatcher-1.png'),
    hero: asset('media/projects/timatcher-1.png'),
    tools: ['Laravel','MySQL', 'Vue JS', 'Vuetify'],
    highlights: ['1st Best Web Application', 'Manual grouping automated', 'Delivered in Agile sprints'],
    screenshots: [
      {
        src: asset('media/projects/timatcher-1.png'),
        alt: 'TiMatcher',
      },
      {
        src: asset('media/projects/timatcher-2.png'),
        alt: 'TiMatcher',
      },
      {
        src: asset('media/projects/timatcher-3.png'),
        alt: 'TiMatcher',
      },
      {
        src: asset('media/projects/timatcher-4.png'),
        alt: 'TiMatcher',
      },
    ],
    takeaways: [
      'Applying Agile from ideation through post-deployment turns a big idea into achievable sprints that deliver value early.',
    ],
  },
]
