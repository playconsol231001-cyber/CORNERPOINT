import { HeroSlide, ServiceItem, GlobalBureau, NewsHeadline, EditorialCaseStudy } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    number: '01',
    locationTag: 'FLORIDA BASED. GLOBALLY CONNECTED.',
    headlineTitle: 'Stories That Move',
    headlineHighlight: 'Industries.',
    description: 'Cornerpoint Media House Inc. delivers trusted journalism, executive insights, event coverage and strategic storytelling that connect industries and inspire progress.',
    ctaText: 'EXPLORE OUR WORLD →',
    bgImage: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=2000&q=80',
    category: 'EXECUTIVE JOURNALISM'
  },
  {
    id: 'slide-2',
    number: '02',
    locationTag: 'GLOBAL BROADCAST & DIGITAL EDITORIAL',
    headlineTitle: 'Insights That Shape',
    headlineHighlight: 'Leadership.',
    description: 'Engaging Fortune 500 CEOs, policy visionaries, and tech pioneers through unscripted, high-stakes multimedia broadcasts and executive publications.',
    ctaText: 'DISCOVER INSIGHTS →',
    bgImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=2000&q=80',
    category: 'LEADERSHIP SERIES'
  },
  {
    id: 'slide-3',
    number: '03',
    locationTag: 'REAL-TIME SUMMIT & EVENT COVERAGE',
    headlineTitle: 'Amplifying World-Stage',
    headlineHighlight: 'Moments.',
    description: 'From keynotes in Davos to technology summits in Dubai, our broadcast crews capture, produce, and syndicate real-time coverage globally.',
    ctaText: 'VIEW EVENT COVERAGE →',
    bgImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2000&q=80',
    category: 'GLOBAL SUMMITS'
  },
  {
    id: 'slide-4',
    number: '04',
    locationTag: 'STRATEGIC MEDIA PARTNERSHIPS',
    headlineTitle: 'Transforming Brand',
    headlineHighlight: 'Narratives.',
    description: 'We partner with enterprise decision-makers to transform complex industry innovations into compelling corporate documentaries and global press campaigns.',
    ctaText: 'PARTNER WITH US →',
    bgImage: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=2000&q=80',
    category: 'MEDIA STRATEGY'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'news-publishing',
    iconName: 'Newspaper',
    title: 'News Publishing',
    description: 'Industry-focused journalism that informs and influences.',
    fullDetails: {
      overview: 'Our editorial team delivers daily high-impact industry journalism across finance, energy, artificial intelligence, healthcare, and infrastructure.',
      keyDeliverables: ['Daily Executive Briefings', 'In-depth Sector Reports', 'Editorial Opinion Features', 'Global Market Analysis'],
      featuredClientCase: 'Syndicated over 1,400 investigative market releases read by 2.8M C-level leaders monthly.',
      metrics: '2.8M+ Monthly Executive Readers'
    }
  },
  {
    id: 'digital-magazines',
    iconName: 'BookOpen',
    title: 'Digital Magazines',
    description: 'In-depth features and editorial storytelling across platforms.',
    fullDetails: {
      overview: 'Interactive quarterly digital periodicals combining luxury typography, video interviews, and dynamic data visualizers for corporate archives.',
      keyDeliverables: ['Interactive Quarterly Editions', 'Custom Digital Covers', 'Multimedia Longform Feature Stories', 'Cross-Platform iPad & Web Reader'],
      featuredClientCase: 'Published 24 luxury digital editions with average reader engagement exceeding 8.4 minutes per article.',
      metrics: '8.4 Min Avg. Article Engagement'
    }
  },
  {
    id: 'event-coverage',
    iconName: 'Calendar',
    title: 'Event Coverage',
    description: 'Global events. Real-time coverage. Lasting impact.',
    fullDetails: {
      overview: 'On-site mobile production studios, multi-camera live streams, and instant social syndication for international summits and conventions.',
      keyDeliverables: ['4K On-site Mobile Production', 'Live Red Carpet & Stage Broadcasts', 'Same-Day Video Highlights Reels', 'Executive Media Lounge Operations'],
      featuredClientCase: 'Official digital media partner for World Tech Summit Dubai, streaming live to 140+ countries.',
      metrics: '140+ Countries Streamed Live'
    }
  },
  {
    id: 'executive-interviews',
    iconName: 'UserCheck',
    title: 'Executive Interviews',
    description: 'Conversations with industry leaders and visionaries.',
    fullDetails: {
      overview: 'Exclusive 1-on-1 interview series conducted by veteran financial journalists in studio or at executive headquarters.',
      keyDeliverables: ['4K Studio Video Interview', 'High-Res Editorial Photo Shoot', 'Transcribed Executive Q&A Feature', 'Syndicated Podcast Distribution'],
      featuredClientCase: 'Interviewed over 350 Fortune 500 CEOs and tech founders in 2025 alone.',
      metrics: '350+ Fortune 500 Interviews'
    }
  },
  {
    id: 'multimedia-production',
    iconName: 'Tv',
    title: 'Multimedia Production',
    description: 'Video, podcasts and digital content that engage and inspire.',
    fullDetails: {
      overview: 'End-to-end video documentarians, sound engineers, and 3D motion designers producing cinematic brand narratives and episodic podcast series.',
      keyDeliverables: ['Corporate Mini-Documentaries', 'Original Industry Podcasts', '3D Motion Visual Effects', 'Executive Thought Leadership Reels'],
      featuredClientCase: 'Produced "The Vanguard Series" documentary resulting in $42M in strategic investor interest.',
      metrics: '12M+ Organic Video Views'
    }
  },
  {
    id: 'press-announcements',
    iconName: 'Megaphone',
    title: 'Press & Announcements',
    description: 'Strategic communication that amplifies your message.',
    fullDetails: {
      overview: 'Targeted global wire distribution and direct pitch desks placing major enterprise announcements in top-tier tier-1 business publications.',
      keyDeliverables: ['Tier-1 Business Media Placement', 'Direct Editor Pitching', 'Press Release Drafting & SEO', 'Media Analytics & Sentiment Tracking'],
      featuredClientCase: 'Achieved 98% tier-1 pick-up rate for major renewable energy IPO announcement.',
      metrics: '98% Tier-1 Pickup Rate'
    }
  },
  {
    id: 'media-partnerships',
    iconName: 'Handshake',
    title: 'Media Partnerships',
    description: 'Collaborations that create value and expand reach.',
    fullDetails: {
      overview: 'Custom strategic alliances for brands seeking multi-year co-branded editorial hubs, event co-sponsorships, and global audience expansion.',
      keyDeliverables: ['Co-Branded Editorial Hubs', 'Annual Media Sponsorships', 'Exclusive Audience Retargeting', 'Custom Data Whitepapers'],
      featuredClientCase: 'Established multi-year partnership with Global Fintech Coalition across 6 continents.',
      metrics: '45+ Enterprise Alliances'
    }
  }
];

export const GLOBAL_BUREAUS: GlobalBureau[] = [
  {
    id: 'new-york',
    city: 'NEW YORK',
    country: 'USA',
    coords: { x: 28, y: 38 },
    latLng: { lat: 40.7128, lng: -74.0060 },
    isHQ: true,
    activeCorrespondents: 68,
    studioCapabilities: 'Main Broadcast Center & Executive Editorial Desk',
    keyDesk: 'Financial Markets & Global Tech Desk'
  },
  {
    id: 'toronto',
    city: 'TORONTO',
    country: 'CANADA',
    coords: { x: 26, y: 32 },
    latLng: { lat: 43.6532, lng: -79.3832 },
    activeCorrespondents: 24,
    studioCapabilities: 'Digital Media Lab & Mobile Production Unit',
    keyDesk: 'Energy & Natural Resources Desk'
  },
  {
    id: 'london',
    city: 'LONDON',
    country: 'UK',
    coords: { x: 48, y: 28 },
    latLng: { lat: 51.5074, lng: -0.1278 },
    activeCorrespondents: 52,
    studioCapabilities: 'European Broadcast Studio & Documentary Suite',
    keyDesk: 'European Economy & Policy Bureau'
  },
  {
    id: 'dubai',
    city: 'DUBAI',
    country: 'UAE',
    coords: { x: 62, y: 44 },
    latLng: { lat: 25.2048, lng: 55.2708 },
    activeCorrespondents: 38,
    studioCapabilities: 'MENA Regional Hub & Virtual Reality Stage',
    keyDesk: 'Sovereign Wealth & Tech Innovation Desk'
  },
  {
    id: 'mumbai',
    city: 'MUMBAI',
    country: 'INDIA',
    coords: { x: 72, y: 50 },
    latLng: { lat: 19.0760, lng: 72.8777 },
    activeCorrespondents: 30,
    studioCapabilities: 'South Asia Production Hub & Data Analytics Center',
    keyDesk: 'Emerging Markets & Tech Desk'
  },
  {
    id: 'singapore',
    city: 'SINGAPORE',
    country: 'SINGAPORE',
    coords: { x: 82, y: 60 },
    latLng: { lat: 1.3521, lng: 103.8198 },
    activeCorrespondents: 35,
    studioCapabilities: 'APAC Editorial Desk & High-Speed Media Wire',
    keyDesk: 'APAC Finance & Supply Chain Desk'
  },
  {
    id: 'florida',
    city: 'FLORIDA',
    country: 'USA',
    coords: { x: 27, y: 46 },
    latLng: { lat: 25.7617, lng: -80.1918 },
    activeCorrespondents: 28,
    studioCapabilities: 'Live Broadcasting Lounge & Event Mobile Hub',
    keyDesk: 'Latin America Trade & Aerospace Desk'
  }
];

export const BREAKING_HEADLINES: NewsHeadline[] = [
  {
    id: 'h1',
    category: 'BREAKING',
    title: 'Cornerpoint Media House Announces Expansion of APAC Broadcast Studios in Singapore & Tokyo',
    time: '12 MINS AGO',
    isHot: true
  },
  {
    id: 'h2',
    category: 'EXECUTIVE INTERVIEW',
    title: 'Global Energy Transition Summit: CEO Perspectives on Net-Zero Infrastructure',
    time: '42 MINS AGO'
  },
  {
    id: 'h3',
    category: 'EDITORIAL REPORT',
    title: 'How Artificial Intelligence is Redefining Sovereign Media Operations Across Europe',
    time: '1 HOUR AGO'
  },
  {
    id: 'h4',
    category: 'SUMMIT LIVESTREAM',
    title: 'Watch Live: World Economy Roundtable from Cornerpoint Financial Desk Florida',
    time: '2 HOURS AGO',
    isHot: true
  }
];

export const EDITORIAL_CASE_STUDIES: EditorialCaseStudy[] = [
  {
    id: 'cs1',
    client: 'GLOBAL AI SUMMIT',
    title: 'Broadcasting Live Intelligence to 2.4 Million Tech Leaders',
    category: 'Event Coverage',
    metrics: '+340% Engagement YoY',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'cs2',
    client: 'FORTUNE FINTECH ALLIANCE',
    title: '10-Part Documentary Series on Decentralized Financial Infrastructure',
    category: 'Multimedia Production',
    metrics: '14.2M Global Impressions',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'cs3',
    client: 'CORNERPOINT EXECUTIVE FORUM',
    title: 'Quarterly Luxury Digital Magazine Syndication for C-Suite Decision Makers',
    category: 'Digital Magazines',
    metrics: '94% Reader Retention Rate',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80'
  }
];
