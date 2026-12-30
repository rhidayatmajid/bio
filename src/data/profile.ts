export interface OrganizationExperience {
  organization: string;
  role: string;
  period: string;
  active: boolean;
  responsibilities: string[];
  category?: string;
  badge?: string;
}

export const profile = {
  name: 'Rahmat Hidayat Majid',
  semester: 5,
  availability: 'Open to opportunities',
  location: 'Banda Aceh / Calang, Aceh Jaya, Indonesia',
  email: 'rahmat@mitasen.com',
  phone: '+62 xxx xxxx xxxx',
  website: 'https://mitasen.com',
  github: 'https://github.com/rhidayatmajid',
  linkedin: 'https://www.linkedin.com/in/rhidayatmajid/',
  saweria: 'https://saweria.co/rahmat',
} as const;

export const education = {
  degree: 'Principal System Analyst & E-Government Enterprise Architect',
  university: 'Universitas Malikussaleh',
  period: '2017 - 2020',
  expectedGraduation: '2020',
  gpa: 'N/A',
  focusAreas: ['Enterprise Architecture', 'System Analysis', 'E-Government', 'SPBE Interoperability', 'Business Process Re-engineering'],
} as const;

export const organizationExperience: OrganizationExperience[] = [
  {
    organization: 'Dinas Komunikasi, Informatika dan Persandian Kab. Aceh Jaya',
    role: 'Tenaga Ahli Teknologi (System Analyst & Lead Architect)',
    period: '2024 - 2026',
    active: true,
    category: 'E-Government & Enterprise Architecture',
    badge: 'Lead Architect',
    responsibilities: [
      'Led system analysis and enterprise architecture design for digital transformation ecosystem',
      'Designed SIGOE SSO (Single Sign-On) identity provider with OAuth2/OIDC implementation',
      'Architected SAJAN Superapp for integrated public services (Android, iOS & Web)',
      'Developed TAJAGA performance monitoring system and MEUPAKAT digital collaboration platform',
    ],
  },
  {
    organization: 'Mitasen.com',
    role: 'Founder & Principal Product Architect',
    period: '2026 - Present',
    active: true,
    category: 'Micro-SaaS & Digital Products',
    badge: 'Founder',
    responsibilities: [
      'Architected micro-SaaS platform for document conversion utilities',
      'Developed vector logo asset catalog and digital templates',
      'Designed high-performance web applications with modern architecture',
    ],
  },
  {
    organization: 'Lembaga Inovasi dan Inkubator Bisnis, Universitas Malikussaleh',
    role: 'Startup Incubator Manager',
    period: '2017 - 2020',
    active: false,
    category: 'Technology Innovation & Startup',
    badge: 'Manager',
    responsibilities: [
      'Managed technology-based business incubation programs',
      'Mentored startup founders on business model validation and product architecture',
      'Facilitated university research commercialization',
    ],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  score?: string;
  credentialId?: string;
  /**
   * True only when the issuer hosts a public lookup page where anyone can check
   * the ID themselves. Everything else is self-attested and must not claim otherwise.
   */
  isVerifiedTransaction?: boolean;
  /** Public lookup page, when the issuer provides one. */
  verificationUrl?: string;
}

export const certifications: readonly Certification[] = [
  {
    title: 'System Analyst & Enterprise Architecture',
    issuer: 'Professional Experience',
    year: '2024-2026',
  },
  {
    title: 'E-Government Digital Transformation',
    issuer: 'Pemkab Aceh Jaya',
    year: '2024-2026',
  },
  {
    title: 'Single Sign-On (SSO) Implementation',
    issuer: 'SIGOE Project',
    year: '2024',
  },
] as const;


export interface Skill {
  name: string;
  /** Simple Icons slug — https://simpleicons.org */
  icon: string | null;
  /** Hex color used when hovered (visible on dark bg) */
  color: string;
}

export interface SkillTier {
  label: string;
  skills: Skill[];
}

export const skillTiers: SkillTier[] = [
  {
    label: 'Languages',
    skills: [
      { name: 'PHP', icon: 'php', color: '#777BB4' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
      { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
      { name: 'Dart', icon: 'dart', color: '#0175C2' },
      { name: 'SQL', icon: 'mysql', color: '#4479A1' },
    ],
  },
  {
    label: 'System Analysis & Architecture',
    skills: [
      { name: 'UML', icon: null, color: '#3178C6' },
      { name: 'BPMN', icon: null, color: '#FF6B6B' },
      { name: 'ERD', icon: null, color: '#059669' },
      { name: 'BRD/SRS', icon: null, color: '#8B5CF6' },
      { name: 'Microservices', icon: null, color: '#06B6D4' },
    ],
  },
  {
    label: 'Frontend',
    skills: [
      { name: 'React', icon: 'react', color: '#61DAFB' },
      { name: 'Next.js', icon: 'nextdotjs', color: '#E2E8F0' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', color: '#06B6D4' },
      { name: 'Flutter', icon: 'flutter', color: '#02569B' },
    ],
  },
  {
    label: 'Backend & Identity',
    skills: [
      { name: 'Laravel', icon: 'laravel', color: '#FF2D20' },
      { name: 'CodeIgniter', icon: 'codeigniter', color: '#EF4223' },
      { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E' },
      { name: 'OAuth2/OIDC', icon: null, color: '#3ECF8E' },
      { name: 'RESTful API', icon: null, color: '#10B981' },
    ],
  },
  {
    label: 'Database & Data',
    skills: [
      { name: 'MySQL', icon: 'mysql', color: '#4479A1' },
      { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1' },
      { name: 'SQL Server', icon: 'microsoftsqlserver', color: '#CC2927' },
      { name: 'SSMS', icon: null, color: '#CC2927' },
    ],
  },
  {
    label: 'Workflow & DevOps',
    skills: [
      { name: 'Git', icon: 'git', color: '#F05032' },
      { name: 'GitHub', icon: 'github', color: '#E2E8F0' },
      { name: 'GitHub Actions', icon: 'githubactions', color: '#2088FF' },
      { name: 'cPanel', icon: 'cpanel', color: '#FF6C2C' },
    ],
  },
];
