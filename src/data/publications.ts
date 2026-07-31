export interface PublicationDispatch {
  title: string;
  readTime: string;
  date: string;
  byline: string;
  excerpt: string;
}

export interface PublicationItem {
  id: string;
  eyebrow: string;
  title: string;
  headline: string;
  category: string;
  tag: string;
  coverImage: string;
  bannerImage: string;
  summary: string;
  editorialRemit: string;
  audience: string[];
  coverageAreas: string[];
  issueLabel: string;
  issueDescription: string;
  metadata: {
    issn: string;
    circulation: string;
    frequency: string;
    audit: string;
  };
  dispatches: PublicationDispatch[];
}

export const publications: PublicationItem[] = [
  {
    id: 'globperty-wire',
    eyebrow: 'REAL ESTATE · A CORNERPOINT TITLE',
    title: 'GlobPerty Wire',
    headline: 'News. Markets. Properties.',
    category: 'Real Estate & Capital Markets',
    tag: 'Institutional Property Intelligence',
    coverImage: '/images/GlobPerty Magazine Cover.png.png',
    bannerImage: '/images/globperty banner.png',
    summary: 'GlobPerty Wire reports on institutional real estate investment, luxury commercial developments, global REIT capital flows, and urban infrastructure policy.',
    editorialRemit: 'GlobPerty Wire reports on institutional real estate investment, luxury commercial developments, global REIT capital flows, and urban infrastructure policy. Read by real estate fund managers, developers, family offices, and city planning commissioners worldwide.',
    audience: ['REIT Executives', 'Institutional Developers', 'Real Estate Private Equity', 'Sovereign Wealth Fund Officers'],
    coverageAreas: [
      'Global Commercial & High-Value Residential Real Estate',
      'Institutional Capital Allocation & Private Equity REITs',
      'Emerging Metro Hubs & Waterfront Mega-Projects',
      'PropTech, Smart Buildings & Net-Zero Decarbonization',
      'Urban Infrastructure, Land Entitlements & Trade Policy'
    ],
    issueLabel: 'June 2026 | Issue 01',
    issueDescription: 'Featuring in-depth investigative reports, executive Q&As, proprietary market indices, and macroeconomic forecasts curated exclusively for Cornerpoint Media House subscribers.',
    metadata: {
      issn: 'ISSN 3049-2890',
      circulation: '1.4M+ Executive Readers',
      frequency: 'Quarterly Print & Digital',
      audit: 'Verified Market Data'
    },
    dispatches: [
      {
        title: 'The Future of Global Real Estate: Trends Today, Opportunities Tomorrow',
        readTime: '14 min read',
        date: 'June 2026',
        byline: 'By Julian Sterling',
        excerpt: 'Comprehensive survey of institutional capital flows across 25 gateway cities, detailing cap rate shifts, luxury residential resilience, and green building premiums.'
      },
      {
        title: '10 Global Property Markets to Watch in 2026',
        readTime: '11 min read',
        date: 'May 2026',
        byline: 'By Amira Al-Mansoor',
        excerpt: 'In-depth rating index evaluating tax incentives, yield forecasts, and infrastructure momentum across top growth markets.'
      },
      {
        title: 'Institutional REIT Strategy: Private Equity & Trophy Assets',
        readTime: '9 min read',
        date: 'May 2026',
        byline: 'By Robert Sterling',
        excerpt: 'How multi-billion dollar private equity funds are restructuring office portfolios into prime experiential lifestyle hubs.'
      },
      {
        title: 'Net-Zero Skylines: The Economics of ESG-Compliant Architecture',
        readTime: '13 min read',
        date: 'April 2026',
        byline: 'By Claire Montrose',
        excerpt: 'Calculating the asset valuation multiplier for LEED Platinum and BREEAM Outstanding commercial towers.'
      }
    ]
  },
  {
    id: 'globtech-wire',
    eyebrow: 'TECHNOLOGY · A CORNERPOINT TITLE',
    title: 'GlobTech Wire',
    headline: 'Technology. Strategy. Influence.',
    category: 'Technology & Innovation',
    tag: 'Executive Technology Media',
    coverImage: '/images/GlobTech Magazine Cover.png.png',
    bannerImage: '/images/Globtech Banner Image.png',
    summary: 'GlobTech Wire explores AI deployment, enterprise cyber resilience, cloud modernization, and boardroom technology governance for senior executive audiences.',
    editorialRemit: 'GlobTech Wire profiles the strategic shifts shaping global technology ecosystems, from AI deployment and cybersecurity resilience to data infrastructure and boardroom technology governance. The platform is designed for technology leaders who turn innovation into durable commercial outcomes.',
    audience: ['Chief Technology Officers', 'VPs of Digital Transformation', 'Technology Investors', 'Innovation Directors'],
    coverageAreas: [
      'Artificial Intelligence & Enterprise Automation',
      'Cybersecurity, Data Privacy & Resilience',
      'Cloud Modernization & Digital Infrastructure',
      'Product Strategy, M&A & Innovation Governance',
      'Technology Policy, Regulation & Global Expansion'
    ],
    issueLabel: 'July 2026 | Issue 02',
    issueDescription: 'An executive briefing on AI operating models, market readiness, and the governance frameworks defining the next era of enterprise technology leadership.',
    metadata: {
      issn: 'ISSN 3049-2904',
      circulation: '1.1M+ Technology Decision Makers',
      frequency: 'Quarterly Print & Digital',
      audit: 'Board-Level Market Validation'
    },
    dispatches: [
      {
        title: 'The New AI Operating Model for Global Enterprises',
        readTime: '12 min read',
        date: 'July 2026',
        byline: 'By Daniel Cross',
        excerpt: 'Assessing how executive teams are moving from experimentation to scaled AI deployment with measurable commercial impact.'
      },
      {
        title: 'Cyber Resilience as a Growth Strategy',
        readTime: '10 min read',
        date: 'June 2026',
        byline: 'By Priya Nair',
        excerpt: 'Examining board-level priorities around trust, infrastructure hardening, and regulatory response planning.'
      },
      {
        title: 'Cloud Modernization in the Age of Platform Consolidation',
        readTime: '8 min read',
        date: 'May 2026',
        byline: 'By Marcus Vale',
        excerpt: 'How operating leaders are simplifying their stack while protecting performance, compliance, and speed.'
      }
    ]
  },
  {
    id: 'globdrive-wire',
    eyebrow: 'MOBILITY · A CORNERPOINT TITLE',
    title: 'GlobDrive Wire',
    headline: 'Mobility. Logistics. Infrastructure.',
    category: 'Mobility & Infrastructure',
    tag: 'Fleet, Logistics & Mobility',
    coverImage: '/images/GlobDrive Magazine Cover.png',
    bannerImage: '/images/globdrive banner.png',
    summary: 'GlobDrive Wire examines transport transformation, fleet intelligence, infrastructure acceleration, and the commercial forces reshaping mobility ecosystems.',
    editorialRemit: 'GlobDrive Wire examines the forces redefining transport systems, from electrification and fleet intelligence to new mobility ecosystems and public-private infrastructure planning. The publication serves operators and investors navigating the next era of connected mobility.',
    audience: ['Transportation Leaders', 'Fleet Operators', 'Infrastructure Investors', 'Supply Chain Executives'],
    coverageAreas: [
      'Electrification & Fleet Modernisation',
      'Logistics Intelligence & Supply Chain Resilience',
      'Regional Mobility Infrastructure',
      'Urban Transport Strategy & Public Policy',
      'Sustainable Operations & Commercial Growth'
    ],
    issueLabel: 'August 2026 | Issue 03',
    issueDescription: 'A strategic review of mobility economics, route optimization, infrastructure investment models, and the role of advanced transport systems in future-ready growth.',
    metadata: {
      issn: 'ISSN 3049-2920',
      circulation: '980K+ Mobility & Logistics Leaders',
      frequency: 'Quarterly Print & Digital',
      audit: 'Operational Market Intelligence'
    },
    dispatches: [
      {
        title: 'The Economics of Electrified Fleet Transition',
        readTime: '11 min read',
        date: 'August 2026',
        byline: 'By Elena Ortiz',
        excerpt: 'How commercial operators are balancing acquisition cost, vendor partnerships, and long-term sustainability returns.'
      },
      {
        title: 'Connected Mobility and the New Logistics Stack',
        readTime: '10 min read',
        date: 'July 2026',
        byline: 'By Thomas Reed',
        excerpt: 'Reviewing the platform tools and operating models unlocking greater resilience across regional supply networks.'
      },
      {
        title: 'Infrastructure Investment in the Next Growth Corridor',
        readTime: '9 min read',
        date: 'June 2026',
        byline: 'By Sofia Chen',
        excerpt: 'Explaining why public-private partnerships are becoming central to future transportation planning.'
      }
    ]
  }
];

export const getPublicationById = (id: string | null | undefined) => publications.find((publication) => publication.id === id) ?? null;
