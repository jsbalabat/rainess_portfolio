import type { ImageMetadata } from 'astro';

import portraitHero from '../assets/portrait-hero.webp';
import logoCplr from '../assets/logo-cplr.png';
import logoEfset from '../assets/logo-efset.png';
import logoClio from '../assets/logo-clio.png';
import logoMycase from '../assets/logo-mycase.png';
import logoUp from '../assets/logo-up.png';
import gradSablay from '../assets/grad-sablay.webp';
import gradToga from '../assets/grad-toga.webp';
import logoCuaresma from '../assets/logo-cuaresma.png';
import logoGoogleDocs from '../assets/logo-google-docs.png';
import logoGoogleSheets from '../assets/logo-google-sheets.png';
import logoGoogleCalendar from '../assets/logo-google-calendar.png';
import logoGoogleDrive from '../assets/logo-google-drive.png';
import logoGoogleSlides from '../assets/logo-google-slides.png';
import logoGoogleMeet from '../assets/logo-google-meet.png';
import logoMsWord from '../assets/logo-ms-word.png';
import logoMsExcel from '../assets/logo-ms-excel.png';
import logoMsPowerpoint from '../assets/logo-ms-powerpoint.png';
import logoMsTeams from '../assets/logo-ms-teams.png';
import logoAdobeAcrobat from '../assets/logo-adobe-acrobat.png';
import logoSlack from '../assets/logo-slack.png';
import avatarLinkedin from '../assets/avatar-linkedin.jpg';

export interface NavItem {
  href: string;
  sectionId: string;
  label: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  logo: ImageMetadata;
  logoAlt: string;
  logoPadding: string;
  certPath: string;
  modalTitle: string;
  verifyUrl?: string;
}

export interface ServiceColumn {
  title: string;
  icon: 'drafting' | 'research' | 'intake';
  items: string[];
}

export interface PracticeArea {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  logo: ImageMetadata;
  logoAlt: string;
  logoPadding: string;
  bullets: string[];
}

export type ToolItem =
  | {
      kind: 'image';
      name: string;
      logo: ImageMetadata;
      logoAlt: string;
      logoPadding: string;
    }
  | {
      kind: 'svg';
      name: string;
      svgKey: 'notion' | 'zoom';
      logoAlt: string;
    };

export interface ToolGroup {
  title: string;
  tools: ToolItem[];
}

export interface EquipmentRow {
  label: string;
  value: string;
}

export const siteMeta = {
  title: 'Rainess Katrina Alombro, CePL | Remote Paralegal',
  description:
    'Portfolio of Rainess Katrina R. Alombro, Certified Paralegal (CePL) in the Philippines offering remote legal drafting, case management, research, and intake support across time zones.',
  brand: 'R. K. Alombro, CePL',
  author: 'Rainess Katrina R. Alombro',
  email: 'alombrorainess@gmail.com',
  phoneDisplay: '+63 927 667 8533',
  phoneHref: 'tel:+639276678533',
  linkedinUrl: 'https://linkedin.com/in/rainess-alombro',
  linkedinDisplay: 'linkedin.com/in/rainess-alombro',
  footerText: '© 2026 Rainess Katrina R. Alombro. Cagayan de Oro City, Philippines.',
} as const;

export const navItems: NavItem[] = [
  { href: '#credentials', sectionId: 'credentials', label: 'Credentials' },
  { href: '#education', sectionId: 'education', label: 'Education' },
  { href: '#work', sectionId: 'work', label: 'What I Do' },
  { href: '#experience', sectionId: 'experience', label: 'Experience' },
  { href: '#software', sectionId: 'software', label: 'Software' },
  { href: '#remote', sectionId: 'remote', label: 'Remote Setup' },
  { href: '#contact', sectionId: 'contact', label: 'Contact' },
];

export const heroData = {
  name: 'Rainess Katrina R. Alombro',
  subtitle: 'Certified Paralegal (CePL)',
  lede: 'I draft pleadings, organize case files, run intake and keep matters moving, for legal teams that work across time zones. Based in Cagayan de Oro, Philippines (UTC+8), open to remote roles.',
  primaryCta: { label: 'Email me', href: `mailto:${siteMeta.email}` },
  secondaryCta: { label: 'View LinkedIn', href: siteMeta.linkedinUrl },
  portrait: portraitHero,
  portraitAlt: 'Portrait of Rainess Katrina Alombro in a black blazer, smiling',
} as const;

export const ribbonData = {
  trackA: [
    'Rainess Alombro, CePL',
    'Clio Certified Administrator',
    'MyCase Certified',
    'English • C2 Proficient',
    'Remote Paralegal',
    'Open to Remote Roles',
    'Philippine Time (UTC+8)',
    'Certified Paralegal (CePL)',
    'Legal Drafting',
    'Case Management',
  ],
  trackB: [
    'Drafting',
    'Research',
    'Intake',
    'E-Filing',
    'Case Management',
    'Civil Litigation',
    'Estate Planning',
    'Real Estate',
    'Contracts',
    'Mediation',
    'Family Law',
    'Client Coordination',
  ],
} as const;

export const credentialsSection = {
  heading: 'Credentials',
  subtitle:
    'Select a credential to view the certificate. Certified in the practice management software law firms use every day.',
  viewLabel: 'View certificate',
  items: [
    {
      id: 'cepl',
      title: 'Certified Paralegal (CePL), Batch 29',
      issuer: 'Certified Paralegals & Legal Researchers Training Center, Inc. (CPLR)',
      date: 'May 2026',
      logo: logoCplr,
      logoAlt: 'CPLR logo',
      logoPadding: '.45rem',
      certPath: 'certs/cepl.jpg',
      modalTitle: 'Certified Paralegal (CePL), Batch 29',
    },
    {
      id: 'ef',
      title: 'EF SET English, C2 Proficient',
      issuer: 'Education First',
      date: 'November 2026',
      logo: logoEfset,
      logoAlt: 'EF SET logo',
      logoPadding: '.5rem',
      certPath: 'certs/ef.jpg',
      modalTitle: 'EF SET English Certificate, C2 Proficient',
      verifyUrl: 'https://cert.efset.org/xg3KvQ',
    },
    {
      id: 'clio',
      title: 'Clio Certified Administrator',
      issuer: 'Clio Academy',
      date: 'December 2026',
      logo: logoClio,
      logoAlt: 'Clio logo',
      logoPadding: '.55rem',
      certPath: 'certs/clio.jpg',
      modalTitle: 'Clio Certified Administrator',
    },
    {
      id: 'mycase',
      title: 'MyCase Certified',
      issuer: '8am (MyCase)',
      date: 'December 2026',
      logo: logoMycase,
      logoAlt: 'MyCase by 8am logo',
      logoPadding: '.45rem',
      certPath: 'certs/mycase.jpg',
      modalTitle: 'MyCase Certification',
    },
  ] satisfies CredentialItem[],
};

export const educationSection = {
  heading: 'Education',
  subtitle: 'The writing foundation behind my legal drafting and editing.',
  degree: 'Bachelor of Arts in English (Creative Writing)',
  institution: 'University of the Philippines, Magna Cum Laude',
  date: 'July 2026',
  logo: logoUp,
  logoAlt: 'University of the Philippines seal',
  logoPadding: '.3rem',
  portraits: [
    {
      image: gradSablay,
      alt: 'Rainess in a Filipiniana barong with a University of the Philippines sablay, graduation portrait',
    },
    {
      image: gradToga,
      alt: 'Rainess in a black graduation toga with the University of the Philippines medallion, graduation portrait',
    },
  ],
} as const;

export const servicesSection = {
  heading: 'What I Do for a Legal Team',
  subtitle:
    'Attorney-ready work, delivered with consistent formatting and a clear record of where every task stands.',
  columns: [
    {
      title: 'Drafting',
      icon: 'drafting',
      items: [
        'Judicial and complaint-affidavits',
        'Motions, comments, oppositions, memoranda, petitions',
        'Demand letters and statements of account',
        'Settlement and compromise agreements',
        'Special powers of attorney',
      ],
    },
    {
      title: 'Research and Filing',
      icon: 'research',
      items: [
        'Jurisprudence and Supreme Court decisions',
        'Short research summaries for attorney review',
        'E-filing of pleadings and motions',
        'Hearing support',
        'Scanning, digitizing and organizing case files',
      ],
    },
    {
      title: 'Intake and Case Management',
      icon: 'intake',
      items: [
        'Client interviews and intake',
        'Scheduling hearings and signings',
        'Agency and prosecutor coordination',
        'A task tracker by attorney, status, deadline and file link',
        'Clio, MyCase and Google Workspace',
      ],
    },
  ] satisfies ServiceColumn[],
};

export const practiceAreasSection = {
  heading: 'Practice Areas',
  subtitle:
    'My experience is in Philippine law. I’m learning U.S. procedure and state-specific rules as each role requires.',
  areas: [
    {
      title: 'Litigation and Disputes',
      items: [
        'Civil litigation',
        'Criminal law',
        'Tort and personal injury',
        'Civil rights',
        'Mediation and arbitration',
      ],
    },
    {
      title: 'Property and Land',
      items: ['Real estate and property law', 'Land use and zoning'],
    },
    {
      title: 'Estates and Family',
      items: ['Estate planning and probate', 'Trusts and estates', 'Family law'],
    },
    {
      title: 'Contracts',
      items: ['Contract drafting and review support'],
    },
  ] satisfies PracticeArea[],
};

export const experienceSection = {
  heading: 'Experience',
  entries: [
    {
      company: 'Cuaresma Law',
      role: 'Paralegal',
      period: 'January 2026 – present',
      logo: logoCuaresma,
      logoAlt: 'Cuaresma Law logo',
      logoPadding: '.5rem',
      bullets: [
        'Full-cycle paralegal support to a litigation and property-law practice, working with the lead attorney and associates.',
        'Draft, edit and finalize pleadings and court documents for civil, criminal and property cases.',
        'Prepare land-title petitions with supporting affidavits, plus extrajudicial settlements and compromise agreements.',
        'E-file pleadings and support attorneys at hearings across multiple Hall of Justice branches.',
        'Built and maintain a task tracker that logs every assignment, status, deadline and file link, and follow up on pending signatures, filings and proofs of delivery.',
      ],
    },
  ] satisfies ExperienceItem[],
};

export const softwareSection = {
  heading: 'Software and Tools',
  subtitle:
    'The platforms I work in every day, from case management to documents and meetings.',
  groups: [
    {
      title: 'Legal Practice Management',
      tools: [
        { kind: 'image', name: 'Clio', logo: logoClio, logoAlt: 'Clio logo', logoPadding: '.4rem' },
        { kind: 'image', name: 'MyCase', logo: logoMycase, logoAlt: 'MyCase by 8am logo', logoPadding: '.3rem' },
      ],
    },
    {
      title: 'Google Workspace',
      tools: [
        { kind: 'image', name: 'Docs', logo: logoGoogleDocs, logoAlt: 'Google Docs logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Sheets', logo: logoGoogleSheets, logoAlt: 'Google Sheets logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Calendar', logo: logoGoogleCalendar, logoAlt: 'Google Calendar logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Drive', logo: logoGoogleDrive, logoAlt: 'Google Drive logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Slides', logo: logoGoogleSlides, logoAlt: 'Google Slides logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Meet', logo: logoGoogleMeet, logoAlt: 'Google Meet logo', logoPadding: '.55rem' },
      ],
    },
    {
      title: 'Microsoft 365',
      tools: [
        { kind: 'image', name: 'Word', logo: logoMsWord, logoAlt: 'Microsoft Word logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Excel', logo: logoMsExcel, logoAlt: 'Microsoft Excel logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'PowerPoint', logo: logoMsPowerpoint, logoAlt: 'Microsoft PowerPoint logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Teams', logo: logoMsTeams, logoAlt: 'Microsoft Teams logo', logoPadding: '.55rem' },
      ],
    },
    {
      title: 'Documents and Communication',
      tools: [
        { kind: 'image', name: 'Adobe Acrobat', logo: logoAdobeAcrobat, logoAlt: 'Adobe Acrobat logo', logoPadding: '.55rem' },
        { kind: 'image', name: 'Slack', logo: logoSlack, logoAlt: 'Slack logo', logoPadding: '.55rem' },
        { kind: 'svg', name: 'Notion', svgKey: 'notion', logoAlt: 'Notion logo' },
        { kind: 'svg', name: 'Zoom', svgKey: 'zoom', logoAlt: 'Zoom logo' },
      ],
    },
  ] satisfies ToolGroup[],
};

export const remoteSetupSection = {
  heading: 'Ready to Work Remotely',
  subtitle:
    'A dedicated home office, two laptops and two internet providers, so a power or connection problem doesn’t stop a deadline.',
  tzPanel: {
    heading: 'Check Your Time Zone',
    label: 'Where is your team based?',
    note: 'Cagayan de Oro time (Philippine Time, UTC+8). I’m flexible on hours for U.S., Australian and other time zones.',
    defaultZone: 'America/Los_Angeles',
    defaultZoneLabel: 'U.S. Pacific',
  },
  equipmentPanel: {
    heading: 'Equipment and Connection',
    rows: [
      {
        label: 'Main laptop',
        value: 'ASUS Vivobook 14, Windows 11, Intel Core 3 100U, 8 GB RAM',
      },
      {
        label: 'Backup laptop',
        value: 'Lenovo ThinkPad E460, Windows 10 Pro, Intel Core i5-6200U, 8 GB RAM',
      },
      {
        label: 'Internet',
        value:
          'Two separate providers (Parasat fiber and Globe), averaging 132.8 Mbps down / 24.5 Mbps up',
      },
    ] satisfies EquipmentRow[],
    note: 'Speeds are the average of my own speed tests on both connections.',
  },
};

export const contactSection = {
  heading: 'Get in Touch.',
  locationTitle: 'Location',
  locationLines: ['Cagayan de Oro City, Philippines', 'Philippine Time (UTC+8)'],
  phoneTitle: 'Phone',
  mailTitle: 'Mail',
  followTitle: 'Follow Me',
  linkedinAvatar: avatarLinkedin,
  conversationHeading: 'Start a Conversation.',
  conversationCopy:
    'I’m looking for a remote paralegal, legal assistant or legal researcher role. Send me a message and I’ll reply promptly.',
  primaryCta: { label: 'Email me', href: `mailto:${siteMeta.email}` },
  secondaryCta: { label: 'View LinkedIn', href: siteMeta.linkedinUrl },
} as const;
