export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  focus: string;
  current?: boolean;
}

export type SkillCategory = 'core' | 'spoken' | 'leadership';

export interface SkillItem {
  name: string;
  levelLabel: string;
  percent: number;
  detail: string;
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterKey: 'web' | 'engineering' | 'leadership';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  techStack: string[];
  visualType: 'web' | 'cad' | 'community';
}

export interface InterestItem {
  id: string;
  label: string;
  caption: string;
  iconName: 'running' | 'swimming' | 'cycling' | 'leadership' | 'multilingual';
}

export const PROFILE = {
  fullName: 'Mohammad Mehedi Hasan Modhu',
  brandMark: 'M. Modhu · CSE',
  role: 'Computer Science & Engineering Student | Community Leader',
  heroSubtext:
    'Turning ideas into real solutions through code, community action, and active living.',
  portraitPath: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.31.25_AM_c3fa26c1.jpeg',
  bio: "A Computer Science and Engineering student at Northern University of Bangladesh who loves turning ideas into real solutions. I lead a non-profit organization, working to make a positive impact in my community. When I'm not studying or organizing, you'll find me out running, swimming, or cycling. Fluent in English and Chinese, and always up for connecting with people across languages and cultures.",
  email: 'mohammadmodhu07@gmail.com',
  phone: '01794737428',
  location: 'Dhaka, Bangladesh',
  facebookUrl: 'https://www.facebook.com/share/18ZZJtxKjW/',
  quickStats: [
    { label: 'Academic Track', value: 'CSE at NUB · Fall 2029' },
    { label: 'Community Impact', value: 'Non-Profit Organization Leader' },
    { label: 'Global Fluency', value: 'English, Chinese & Bengali' },
  ],
};

export const INTERESTS: InterestItem[] = [
  {
    id: 'running',
    label: 'Running',
    caption: 'Endurance & discipline',
    iconName: 'running',
  },
  {
    id: 'swimming',
    label: 'Swimming',
    caption: 'Focus & resilience',
    iconName: 'swimming',
  },
  {
    id: 'cycling',
    label: 'Cycling',
    caption: 'Exploration & stamina',
    iconName: 'cycling',
  },
  {
    id: 'leadership',
    label: 'Non-Profit Leadership',
    caption: 'Youth & civic outreach',
    iconName: 'leadership',
  },
  {
    id: 'multilingual',
    label: 'Multilingual',
    caption: 'Cross-cultural exchange',
    iconName: 'multilingual',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'nub',
    institution: 'Northern University of Bangladesh',
    degree: 'B.Sc. in Computer Science & Engineering (CSE)',
    period: 'Fall 2029 Expected',
    location: 'Dhaka, Bangladesh',
    focus:
      'Core coursework in structured programming (C/C++), computer-aided design, digital logic, and collaborative software engineering.',
    current: true,
  },
  {
    id: 'ngvc',
    institution: 'Narail Government Victoria College',
    degree: 'Higher Secondary Certificate (HSC)',
    period: 'Higher Secondary',
    location: 'Narail, Bangladesh',
    focus:
      'Science concentration with foundational mathematics, physics, and analytical problem solving.',
  },
  {
    id: 'nghs',
    institution: 'Narail Government High School',
    degree: 'Secondary School Certificate (SSC)',
    period: 'Secondary',
    location: 'Narail, Bangladesh',
    focus:
      'Early academic foundation in sciences, student leadership, and community athletics.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core',
    title: 'Languages & Core Engineering',
    subtitle: 'Technical foundations across systems, design, and the web',
    items: [
      {
        name: 'C / C++',
        levelLabel: 'Expertise',
        percent: 92,
        detail: 'Data structures, algorithmic problem solving, and structured CLI systems.',
      },
      {
        name: 'CAD (Computer-Aided Design)',
        levelLabel: 'Proficient',
        percent: 84,
        detail: '2D/3D technical drafting, hardware layout schematics, and lab prototyping.',
      },
      {
        name: 'Web Development (HTML / CSS / JS)',
        levelLabel: 'Proficient',
        percent: 86,
        detail: 'Responsive interfaces, semantic markup, and interactive community platforms.',
      },
    ],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    subtitle: 'Bridging technical collaboration across cultures',
    items: [
      {
        name: 'Bengali',
        levelLabel: 'Native',
        percent: 100,
        detail: 'Native fluency for local leadership, outreach, and public speaking.',
      },
      {
        name: 'English',
        levelLabel: 'Fluent',
        percent: 94,
        detail: 'Professional and academic fluency in technical writing and collaboration.',
      },
      {
        name: 'Chinese / 中文',
        levelLabel: 'Fluent',
        percent: 90,
        detail: 'Fluent spoken and conversational command across international teams.',
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Leadership & Soft Skills',
    subtitle: 'Turning ideas into coordinated real-world action',
    items: [
      {
        name: 'Non-Profit Management',
        levelLabel: 'Lead Organizer',
        percent: 92,
        detail: 'Directing outreach initiatives, volunteer teams, and resource logistics.',
      },
      {
        name: 'Community Organizing',
        levelLabel: 'Advanced',
        percent: 90,
        detail: 'Mobilizing campaigns for social awareness and grassroots participation.',
      },
      {
        name: 'Problem Solving',
        levelLabel: 'Core Strength',
        percent: 93,
        detail: 'Translating ambiguous real-world needs into practical systems.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'social-security-platform',
    title: 'Social Security Awareness Web Platform',
    category: 'Web App / Social Impact',
    filterKey: 'web',
    year: '2025',
    summary:
      'Developed an interactive website focused on promoting public awareness and educational resources for social security issues.',
    challenge:
      'Community members often lacked clear, accessible guidance on public safety nets, citizen rights, and support pathways in a mobile-friendly format.',
    solution:
      'Designed and built a responsive, fast-loading web platform with structured informational modules, interactive checklists, and plain-language educational guides.',
    outcomes: [
      'Streamlined access to social security awareness materials on mobile and desktop devices.',
      'Organized multi-topic educational resources into intuitive, searchable sections.',
      'Supported community outreach campaigns with shareable digital resources.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Community Outreach'],
    visualType: 'web',
  },
  {
    id: 'electrical-lab-cad',
    title: 'Electrical Lab Experiments & Hardware Systems',
    category: 'Engineering / CAD',
    filterKey: 'engineering',
    year: '2025',
    summary:
      'Laboratory projects combining computer-aided design (CAD) with electrical circuits and data logging setups.',
    challenge:
      'Bridging theoretical circuit diagrams with repeatable physical lab builds requires precise spatial planning and structured measurement validation.',
    solution:
      'Created accurate CAD enclosure and schematic layouts paired with circuit testing rigs and systematic lab data logging workflows.',
    outcomes: [
      'Produced clean CAD technical drawings to guide repeatable lab bench assembly.',
      'Verified circuit behavior across controlled test loads and measurement logs.',
      'Documented embedded logic parameters for rapid troubleshooting.',
    ],
    techStack: ['CAD', 'Circuit Analysis', 'Lab Testing', 'Embedded Logic'],
    visualType: 'cad',
  },
  {
    id: 'nonprofit-management',
    title: 'Non-Profit Community Management System',
    category: 'Leadership / Impact',
    filterKey: 'leadership',
    year: '2026',
    summary:
      'Centralized platform facilitating volunteer coordination, event planning, and outreach campaigns.',
    challenge:
      'Coordinating dozens of student and community volunteers across concurrent outreach drives caused scheduling overlaps and fragmented communication.',
    solution:
      'Built a structured C++ management workflow and database model to track volunteer availability, event checklists, and outreach milestones.',
    outcomes: [
      'Centralized volunteer rosters, role assignments, and campaign timelines.',
      'Reduced coordination friction during multi-team community events.',
      'Established structured record-keeping for recurring non-profit initiatives.',
    ],
    techStack: ['C++', 'Event Logistics', 'Database Basics', 'Community Management'],
    visualType: 'community',
  },
];

export function generatePlainTextCv(): string {
  return [
    'MOHAMMAD MEHEDI HASAN MODHU',
    'Computer Science & Engineering Student | Community Leader',
    `Location: ${PROFILE.location} | Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
    `Facebook: ${PROFILE.facebookUrl}`,
    '',
    'PROFILE',
    PROFILE.bio,
    '',
    'EDUCATION',
    ...EDUCATION.map(
      (edu) => `- ${edu.institution} — ${edu.degree} (${edu.period}, ${edu.location})`
    ),
    '',
    'SKILLS & LANGUAGES',
    ...SKILL_GROUPS.flatMap((group) => [
      `${group.title}:`,
      ...group.items.map((item) => `  • ${item.name} (${item.levelLabel}) — ${item.detail}`),
    ]),
    '',
    'SELECTED PROJECTS',
    ...PROJECTS.map(
      (proj) =>
        `- ${proj.title} [${proj.category}]\n  ${proj.summary}\n  Stack: ${proj.techStack.join(', ')}`
    ),
    '',
    'INTERESTS',
    INTERESTS.map((i) => i.label).join(' · '),
  ].join('\n');
}
