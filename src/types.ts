export type PageType = 
  | 'home' 
  | 'about' 
  | 'company'
  | 'services' 
  | 'service-detail'
  | 'partnerships' 
  | 'impact' 
  | 'contact' 
  | 'careers' 
  | 'blog' 
  | 'case-studies' 
  | 'insights' 
  | 'faq' 
  | 'legal';

export interface HeroSlide {
  id: string;
  number: string;
  locationTag: string;
  headlineTitle: string;
  headlineHighlight: string;
  description: string;
  ctaText: string;
  bgImage: string;
  videoUrl?: string;
  category: string;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  category?: string;
  fullDetails?: {
    overview: string;
    keyDeliverables: string[];
    featuredClientCase: string;
    metrics: string;
    features?: string[];
    benefits?: string[];
    process?: string[];
    industriesServed?: string[];
    whyChooseUs?: string[];
    image?: string;
  };
}

export interface GlobalBureau {
  id: string;
  city: string;
  country: string;
  coords: { x: number; y: number };
  latLng: { lat: number; lng: number };
  isHQ?: boolean;
  activeCorrespondents: number;
  studioCapabilities: string;
  keyDesk: string;
}

export interface NewsHeadline {
  id: string;
  category: string;
  title: string;
  time: string;
  isHot?: boolean;
}

export interface ImpactStat {
  value: string;
  label: string;
  description: string;
}

export interface EditorialCaseStudy {
  id: string;
  client: string;
  title: string;
  category: string;
  metrics: string;
  image: string;
  challenge?: string;
  solution?: string;
  execution?: string;
  result?: string;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export interface InsightReport {
  id: string;
  title: string;
  category: 'Media' | 'Marketing' | 'Publishing' | 'Digital Media' | 'Branding' | 'Events' | 'Corporate Communication';
  date: string;
  author: string;
  image: string;
  abstract: string;
  keyTakeaways: string[];
  pdfSize?: string;
  readTime: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  department: 'Editorial' | 'Video Production' | 'Media Sales' | 'Technology' | 'Creative Direction' | 'Strategy';
  location: string;
  type: 'Full-time' | 'Hybrid' | 'Remote';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Editorial' | 'Partnerships' | 'Media Buying' | 'Careers' | 'Compliance';
}

export interface CampaignPackage {
  id: string;
  name: string;
  price: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  reachEstimate: string;
}

