import { ProductItem, ImpactStat, ValueItem, PhilosophyPillar } from '../types';

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'habit-app',
    name: 'Habit App',
    tagline: 'Build better habits with AI-powered accountability and insights.',
    description: 'A mindful daily discipline companion crafted with behavioural psychology, adaptive nudges, and intelligent streak-protection algorithms tailored to natural circadian rhythms.',
    iconType: 'leaf',
    badge: 'Trending',
    category: 'Productivity',
    status: 'Live',
    highlights: [
      'Adaptive AI Accountability Partner',
      'Cognitive Load Optimization',
      'Privacy-First Local Storage Sync',
      'Binaural Focus Soundscapes'
    ],
    metrics: { label: 'Active Streaks', value: '450k+' },
    demoType: 'habit'
  },
  {
    id: 'lms-platform',
    name: 'LMS Platform',
    tagline: 'Modern learning experience for students, educators & institutions.',
    description: 'An all-in-one education ecosystem facilitating interactive classrooms, regional language pedagogical tools, automated grading, and offline-first student synchronisation.',
    iconType: 'book',
    badge: '500+ Schools',
    category: 'EdTech',
    status: 'Scale',
    highlights: [
      'Multi-Lingual Regional Support',
      'Low-Bandwidth Offline Sync',
      'Interactive Live Canvas Classrooms',
      'Outcome-Based Analytics'
    ],
    metrics: { label: 'Active Students', value: '1.2M+' },
    demoType: 'lms'
  },
  {
    id: 'ai-frame',
    name: 'AI Frame',
    tagline: 'Your AI-powered workspace for focus, tasks, and productivity.',
    description: 'A high-velocity spatial canvas unifying contextual note-taking, semantic task orchestration, multi-modal knowledge graphs, and automated executive summarisation.',
    iconType: 'ai',
    badge: 'New 2.0',
    category: 'AI & Workspace',
    status: 'Beta',
    highlights: [
      'Multi-Model Semantic Orchestration',
      'Infinite Spatial Knowledge Graph',
      'Context-Aware Smart Automations',
      'Private Knowledge Vault'
    ],
    metrics: { label: 'Daily Workspaces', value: '85k+' },
    demoType: 'ai-frame'
  },
  {
    id: 'fishers-radio',
    name: 'Fishers Radio',
    tagline: 'Reliable long-range communication for fishermen & coastal communities.',
    description: 'Decentralized maritime mesh communication system providing real-time sea weather telemetry, SOS emergency distress locators, and long-range peer-to-peer walkie talkie connectivity without cellular towers.',
    iconType: 'radio',
    badge: 'Coastal Impact',
    category: 'Public & Maritime',
    status: 'Live',
    highlights: [
      'Zero-Cellular Mesh LoRa Tech',
      'Disaster Emergency Alert Broadcast',
      'INCOIS Ocean Weather Telemetry',
      'SOS GPS Geo-Beacon Protocol'
    ],
    metrics: { label: 'Lives Safeguarded', value: '38,000+' },
    demoType: 'radio'
  },
  {
    id: 'white-label',
    name: 'White Label',
    tagline: 'Scalable white label software solutions for your business.',
    description: 'Enterprise-grade, modular, fully customizable software architectures engineered for rapid deployment, multi-tenant compliance, and bespoke white-label scaling.',
    iconType: 'box',
    badge: 'Enterprise',
    category: 'Enterprise',
    status: 'Enterprise',
    highlights: [
      'Custom Theming & Brand Identity',
      'High-Throughput Microservice Architecture',
      'SOC-2 & GDPR Compliant Security',
      'One-Click Cloud Container Deploy'
    ],
    metrics: { label: 'Deployments', value: '120+' },
    demoType: 'white-label'
  }
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    title: "Inspired by Kerala's culture of harmony, resilience & wisdom.",
    description: "Deeply connected with nature, sustainable community living, and centuries of collective craftsmanship.",
    icon: 'mandala'
  },
  {
    title: "Driven by innovation and a global perspective.",
    description: "Engineering world-class architecture and resilient systems designed to run seamlessly from local villages to global enterprises.",
    icon: 'innovation'
  },
  {
    title: "Committed to creating products that truly matter.",
    description: "Technology that serves fundamental human needs: safety on open waters, accessible learning, and focused daily purpose.",
    icon: 'sprout'
  }
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'products',
    value: '15+',
    numericVal: 15,
    label: 'Products Built',
    icon: 'products'
  },
  {
    id: 'users',
    value: '1M+',
    numericVal: 1000000,
    label: 'Users Impacted',
    icon: 'users'
  },
  {
    id: 'institutions',
    value: '500+',
    numericVal: 500,
    label: 'Institutions',
    icon: 'institutions'
  },
  {
    id: 'countries',
    value: '10+',
    numericVal: 10,
    label: 'Countries',
    icon: 'countries'
  }
];

export const VALUES_DATA: ValueItem[] = [
  {
    id: 'rooted',
    title: 'Rooted',
    subtitle: 'Nattarivu (നാട്ടറിവ്)',
    description: 'We stay connected to our culture, people & purpose.',
    iconType: 'palm',
    malayalamContext: 'Rooted in timeless soil, sustained by collective heritage.'
  },
  {
    id: 'innovate',
    title: 'Innovate',
    subtitle: 'Navikaranam (നവീകരണം)',
    description: 'We embrace creativity to build the future.',
    iconType: 'matrix',
    malayalamContext: 'Bold technological imagination solving complex global challenges.'
  },
  {
    id: 'impact',
    title: 'Impact',
    subtitle: 'Swadheenam (സ്വാധീനം)',
    description: 'We build technology that improves lives.',
    iconType: 'lotus',
    malayalamContext: 'Measuring success through real tangible change in human lives.'
  }
];
