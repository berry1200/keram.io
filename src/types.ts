export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconType: 'leaf' | 'book' | 'ai' | 'radio' | 'box';
  badge?: string;
  category: 'Productivity' | 'EdTech' | 'AI & Workspace' | 'Public & Maritime' | 'Enterprise';
  status: 'Live' | 'Beta' | 'Scale' | 'Enterprise';
  highlights: string[];
  metrics?: { label: string; value: string };
  demoType: 'habit' | 'lms' | 'ai-frame' | 'radio' | 'white-label';
}

export interface ImpactStat {
  id: string;
  value: string;
  numericVal: number;
  label: string;
  icon: 'products' | 'users' | 'institutions' | 'countries';
}

export interface ValueItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: 'palm' | 'matrix' | 'lotus';
  malayalamContext?: string;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  icon: 'mandala' | 'innovation' | 'sprout';
}

export interface ContactFormData {
  name: string;
  email: string;
  organization: string;
  projectType: string;
  budgetRange: string;
  message: string;
}
