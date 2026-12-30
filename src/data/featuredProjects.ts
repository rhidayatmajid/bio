export interface PortfolioProject {
  title: string;
  slug: string;
  summary: string;
  year: string;
  role: string;
  team: {
    size: number;
    label: string;
  };
  visibility: 'public' | 'private';
  problem: string;
  /** Why it is built this way: the choice and the trade-off, in my own words. */
  why?: string;
  contributions: string[];
  outcomes: string[];
  technologies: string[];
  image?: string;
  gallery?: string[];
  color: string;
  repository?: string;
  demo?: string;
}

export const featuredProjects: PortfolioProject[] = [
  {
    title: 'SAJAN Superapp (Smart Aceh Jaya Terdepan)',
    slug: 'sajan',
    summary:
      'Integrated public service superapp for Aceh Jaya Government featuring SAJAN Lapor (public complaint system), digital village administration, real-time commodity prices, and strategic public data integration (BMKG weather, hospital bed availability, CCTV traffic).',
    year: '2024-2026',
    role: 'System Analyst & Lead Architect',
    team: { size: 1, label: 'Lead Architect with development team' },
    visibility: 'public',
    problem:
      'Public services, complaint systems, village administration, and strategic data were scattered across different channels, making it difficult for citizens to access services and for leadership to evaluate performance.',
    why:
      'Designed as a modular superapp architecture where Flutter mobile clients connect to a centralized API Gateway orchestrating internal services (SAJAN Lapor, Village Letters) and external data feeds (BMKG maritime, hospital, social aid, Siskeudes). This supports the Innovative Government Award (IGA) evaluation.',
    contributions: [
      'Architected integrated superapp system connecting multiple public services in one platform (Android, iOS & Web)',
      'Designed SAJAN Lapor: complaint system with hierarchical disposition workflow to relevant SKPK and real-time status tracking',
      'Modeled digital village administration workflow from village to district level',
      'Designed real-time commodity price monitoring system (palm oil, patchouli, fisheries)',
      'Integrated strategic public data: BMKG maritime weather, RSUD bed availability, CCTV traffic, Dana Desa transparency (Siskeudes), social aid status',
    ],
    outcomes: [
      'Deployed to production supporting Innovative Government Award evaluation',
      'Available on Google Play Store and App Store',
      'Unified citizen access to multiple government services',
    ],
    technologies: ['Flutter', 'Laravel', 'REST API', 'OAuth2', 'MySQL', 'SQL Server (Siskeudes)'],
    color: '#1e40af',
    demo: 'https://play.google.com/store/apps/details?id=com.diskominsaajay.sajan&hl=id',
  },
  {
    title: 'SIGOE SSO - Single Sign-On Portal',
    slug: 'sigoe',
    summary:
      'Centralized Identity Provider and unified RBAC management system implementing OAuth2/OIDC standards to integrate all SKPK digital applications across Aceh Jaya Government.',
    year: '2024-2026',
    role: 'System Analyst & Identity Architect',
    team: { size: 1, label: 'Lead Architect' },
    visibility: 'public',
    problem:
      'Each SKPK application managed its own user tables and login mechanisms, creating security risks with credential duplication and hindering cross-system SPBE integration.',
    why:
      'Standardized authentication protocol (OAuth2/OIDC) allows ASN to use one verified identity to access the entire Aceh Jaya Government application ecosystem. Separates authentication (who is the user) from authorization (specific access rights per SKPK application/module).',
    contributions: [
      'Designed Centralized Identity Provider (IdP) with OAuth2/OIDC protocol standardization',
      'Architected granular RBAC matrix separating authentication and authorization',
      'Implemented security & audit logging: login activity tracking, token lifecycle management, centralized access revocation',
      'Eliminated credential duplication across SKPK applications',
    ],
    outcomes: [
      'Deployed at sigoe.acehjayakab.go.id as single authentication point',
      'Unified identity management for all government digital services',
      'Enhanced security compliance for SPBE interoperability',
    ],
    technologies: ['OAuth2', 'OIDC', 'Laravel', 'MySQL', 'RBAC', 'JWT'],
    color: '#0f172a',
    demo: 'https://sigoe.acehjayakab.go.id',
  },
  {
    title: 'TAJAGA - Performance Monitoring System',
    slug: 'tajaga',
    summary:
      'Regional performance monitoring and evaluation system with Key Performance Indicator (IKU) modeling, multi-level validation workflow, and executive analytics dashboard for Aceh Jaya Government.',
    year: '2024-2026',
    role: 'System Analyst & Database Architect',
    team: { size: 1, label: 'Lead Architect' },
    visibility: 'public',
    problem:
      'Manual performance reporting process made it difficult to compile performance reports and monitor KPIs periodically by regional leadership.',
    why:
      'Transformed manual compilation into structured indicator-based digital reporting workflow that can be monitored regularly by regional leadership. ERD design maps strategic goals, periodic targets, physical/budget realization, and supporting documents.',
    contributions: [
      'Designed IKU matrix modeling & performance cascading: measurable relationship structure of targets and realization across work units',
      'Architected multi-level verification workflow: mechanism for validating supporting evidence and hierarchical approval before publication',
      'Built executive dashboard: visualization of achievement levels per SKPK to accelerate performance evaluation decisions',
      'Modeled relational entities: strategic goals, periodic targets, physical/budget realization, supporting documents',
    ],
    outcomes: [
      'Deployed at tajaga.acehjayakab.go.id',
      'Streamlined performance reporting workflow',
      'Real-time performance monitoring for regional leadership',
    ],
    technologies: ['Laravel', 'MySQL', 'Chart.js', 'RESTful API'],
    color: '#0369a1',
    demo: 'https://tajaga.acehjayakab.go.id',
  },
  {
    title: 'MEUPAKAT & Village Data Ecosystem',
    slug: 'meupakat',
    summary:
      'Digital collaboration and deliberation platform with information architecture design and village financial data synchronization (Siskeudes & Siswaskeudes) using SQL Server Management Studio.',
    year: '2024-2026',
    role: 'System Analyst & Information Architect',
    team: { size: 1, label: 'Lead Architect' },
    visibility: 'public',
    problem:
      'Regional government needed structured digital collaboration platform and consolidated village financial data for transparency and audit.',
    contributions: [
      'Designed information architecture, user & system flow, and interface structure for MEUPAKAT digital deliberation platform',
      'Mapped participation flow, deliberation result documentation, and regional policy follow-up',
      'Managed Siskeudes & Siswaskeudes database: SQL Server (SSMS) schema consolidation for village financial transparency and audit',
      'Integrated village financial data into public service ecosystem',
    ],
    outcomes: [
      'Deployed MEUPAKAT platform for regional stakeholder collaboration',
      'Centralized village financial data management with SQL Server',
      'Enhanced Dana Desa transparency through data integration',
    ],
    technologies: ['Laravel', 'SQL Server', 'SSMS', 'MySQL', 'RESTful API'],
    color: '#475569',
  },
  {
    title: 'Mitasen.com - Micro-SaaS Platform',
    slug: 'mitasen',
    summary:
      'High-performance micro-SaaS platform providing daily document conversion utilities, vector logo brand asset catalog, and ready-to-use digital templates with modern web architecture.',
    year: '2026',
    role: 'Founder & Principal Product Architect',
    team: { size: 1, label: 'Solo project' },
    visibility: 'public',
    problem:
      'Need for fast, reliable document conversion tools and design assets accessible through high-performance web platform.',
    contributions: [
      'Architected micro-SaaS platform with modern web stack',
      'Developed document conversion utilities for daily use',
      'Built vector logo repository for brand assets',
      'Created digital template catalog ready for production',
    ],
    outcomes: [
      'Deployed at mitasen.com with high-performance architecture',
      'Serving users with fast document processing',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    color: '#0284c7',
    demo: 'https://mitasen.com',
  },
  {
    title: 'Ayobimbel.com - EdTech Platform',
    slug: 'ayobimbel',
    summary:
      'Digital tutoring and online learning evaluation platform to digitize material management and student exercises.',
    year: '2020-2022',
    role: 'Full-Stack Developer',
    team: { size: 1, label: 'Solo project' },
    visibility: 'public',
    problem:
      'Tutoring centers needed digital platform to manage learning materials and student evaluations efficiently.',
    contributions: [
      'Developed full-stack EdTech platform for tutoring management',
      'Built material management system for educators',
      'Created online evaluation and exercise tracking features',
    ],
    outcomes: [
      'Deployed at ayobimbel.com',
      'Digitized tutoring workflow for multiple centers',
    ],
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery'],
    color: '#059669',
    demo: 'https://ayobimbel.com',
  },
];

export function getPortfolioProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}
