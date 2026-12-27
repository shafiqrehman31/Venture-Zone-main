export type PageId =
  | 'home'
  | 'freezone-mainland'
  | 'services'
  | 'tax'
  | 'banking'
  | 'guides'
  | 'about'
  | 'contact';

export type ConsultationTopic =
  | 'Company formation advice'
  | 'Free Zone vs Mainland'
  | 'Business planning'
  | 'Tax advisory'
  | 'Banking guidance'
  | 'Other';

export const ALL_CONSULTATION_TOPICS: ConsultationTopic[] = [
  'Company formation advice',
  'Free Zone vs Mainland',
  'Business planning',
  'Tax advisory',
  'Banking guidance',
  'Other',
];

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  'freezone-mainland': '/free-zone-vs-mainland',
  services: '/business-consultancy-services',
  tax: '/tax-advisory',
  banking: '/banking-guidance',
  guides: '/guides',
  about: '/about',
  contact: '/contact',
};

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Venture Zone — Independent Business Consultants in Dubai',
    description:
      'Independent business consultancy in Dubai advising founders and SMEs on Free Zone vs Mainland structures, business planning, corporate tax readiness, and banking guidance.',
  },
  'freezone-mainland': {
    title: 'Free Zone vs Mainland in Dubai | Structure Advisory | Venture Zone',
    description:
      'Compare Dubai Mainland and UAE Free Zone structures by ownership, market access, office requirements, and corporate tax considerations.',
  },
  services: {
    title: 'Business Consultancy Services in Dubai | Company Formation Advice | Venture Zone',
    description:
      'Business consulting services in Dubai: company formation advice, licence selection guidance, setup cost assessment, business plans, tax and banking advice. Book a free consultation.',
  },
  tax: {
    title: 'Corporate Tax and VAT Advisory in the UAE | Venture Zone',
    description:
      'Independent corporate tax and VAT guidance for UAE businesses. Understand thresholds, qualifying income rules, and record-keeping requirements.',
  },
  banking: {
    title: 'Business Banking Guidance in the UAE | Venture Zone',
    description:
      'Compare digital and traditional business banking profiles in the UAE and prepare the documentation banks typically request.',
  },
  guides: {
    title: 'UAE Business Guides | Venture Zone',
    description:
      'Clear, independent guides on business structures, corporate tax readiness, and banking preparation in the UAE.',
  },
  about: {
    title: 'About Venture Zone | Independent Business Consultants in Dubai',
    description:
      'Meet the independent advisory team at Venture Zone, providing unbiased business consultancy in Dubai.',
  },
  contact: {
    title: 'Contact Venture Zone | Book a Free Consultation',
    description:
      'Book a free 30-minute business consultation with Venture Zone advisors in Dubai.',
  },
};

export const CONTACT_INFO = {
  phoneDisplay: '+971 52 732 9994',
  phoneHref: 'tel:+971527329994',
  whatsappUrl:
    'https://wa.me/971527329994?text=Hello%20Venture%20Zone%2C%20I%20would%20like%20to%20book%20a%20business%20consultation.',
  email: 'hello@venturezoneuae.com',
  emailHref: 'mailto:hello@venturezoneuae.com',
  location: 'Dubai, United Arab Emirates',
  legalEntity: 'Feelix Consulting Ltd, trading as VentureZone UAE',
  licenseNo: 'License No. 2201174.01',
  hours: 'Mon–Sat, 9 AM – 8 PM GST',
  disclaimer:
    'Venture Zone is a private business consultancy. We are not a government office and do not issue licenses, visas or official documents.',
} as const;

export const ASSETS = {
  difcArch: '/assets/aistudio/difc_spatial_arch_1794581930099-0TAHzHCw_5199abfe.jpg',
  bankingSuite: '/assets/aistudio/dubai_banking_suite_1794581931541-E-o_wifN_ed3ec378.jpg',
  portraitTariq: '/src/assets/images/portrait_tariq_1798230670606.jpg',
  portraitNadia: '/src/assets/images/portrait_nadia_1798230672008.jpg',
  portraitOmar: '/src/assets/images/portrait_omar_1798230671504.jpg',
  guideStrategy: '/src/assets/images/guide_dubai_strategy_1798230672317.jpg',
  guideTax: '/src/assets/images/guide_corporate_tax_1798230673013.jpg',
  guideBanking: '/src/assets/images/guide_banking_dubai_1798230670492.jpg',
} as const;

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'freezone-mainland', label: 'Free Zone vs Mainland' },
  { id: 'services', label: 'Consultancy Services' },
  { id: 'tax', label: 'Tax Advisory' },
  { id: 'banking', label: 'Banking Guidance' },
  { id: 'guides', label: 'Guides' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const PAGE_DEFAULT_TOPICS: Record<PageId, ConsultationTopic> = {
  home: 'Other',
  'freezone-mainland': 'Free Zone vs Mainland',
  services: 'Company formation advice',
  tax: 'Tax advisory',
  banking: 'Banking guidance',
  guides: 'Other',
  about: 'Other',
  contact: 'Other',
};

export const TIME_SLOTS = [
  'Tomorrow · 10:00 AM',
  'Tomorrow · 2:00 PM',
  'In 2 Days · 11:30 AM',
  'In 2 Days · 4:00 PM',
];

export const HERO_TOPICS: {
  topic: ConsultationTopic;
  label: string;
  subtitle: string;
  icon: 'building' | 'scale' | 'chart' | 'tax' | 'bank';
  featured?: boolean;
}[] = [
  {
    topic: 'Company formation advice',
    label: 'Company Formation Advice',
    subtitle: 'Licence & cost guidance',
    icon: 'building',
    featured: true,
  },
  {
    topic: 'Free Zone vs Mainland',
    label: 'Free Zone vs Mainland',
    subtitle: 'Structure comparison',
    icon: 'scale',
  },
  {
    topic: 'Business planning',
    label: 'Business planning',
    subtitle: 'Feasibility & market entry',
    icon: 'chart',
  },
  {
    topic: 'Tax advisory',
    label: 'Tax advisory',
    subtitle: 'Corporate tax & VAT',
    icon: 'tax',
  },
  {
    topic: 'Banking guidance',
    label: 'Banking guidance',
    subtitle: 'Document preparation',
    icon: 'bank',
  },
];

export const REVIEWS = [
  {
    quote:
      'Their clarity during the Free Zone vs Mainland comparison saved us months of second-guessing.',
    name: 'Daniel Mercer',
    role: 'Founder, Northbridge Digital',
  },
  {
    quote:
      'Honest, independent advice with no pressure. The written summary helped our board plan.',
    name: 'Ayesha Tariq',
    role: 'Director, Crescent Advisory',
  },
  {
    quote:
      'The corporate tax readiness session gave us total peace of mind and clear record-keeping steps.',
    name: 'Rohan Deshmukh',
    role: 'Managing Partner, FinEdge Labs',
  },
  {
    quote:
      'Practical guidance on preparing our business plan and banking documentation before approaching banks.',
    name: 'Faisal Al-Harbi',
    role: 'CEO, Horizon Supply Co.',
  },
  {
    quote:
      'Very responsive advisors who explained VAT thresholds and client-region notes in plain English.',
    name: 'Clara Lindholm',
    role: 'Co-Founder, Nordik Commerce',
  },
];

export const FAQS = [
  {
    q: 'What does a business consultant in Dubai do?',
    a: 'We advise on structure, planning, tax and banking so you make informed decisions before committing to any path.',
  },
  {
    q: 'Is the first consultation free?',
    a: 'Yes, the first 30 minutes are free and include a clear written summary of recommended next steps.',
  },
  {
    q: 'Do you issue official business licenses or government documents?',
    a: 'No. Official licenses and government documents are issued solely by UAE authorities. We provide independent consultancy and advice.',
  },
  {
    q: 'Can you help me choose a bank?',
    a: 'Yes, we explain the banking options suited to your business model and the documents banks typically ask for. Final decisions rest solely with each bank.',
  },
];

export const COMPARISON_ROWS = [
  {
    criteria: 'Foreign ownership',
    mainland: '100% for most commercial and service activities',
    freezone: '100% for all activities',
  },
  {
    criteria: 'Trading in the UAE local market',
    mainland: 'Unrestricted, including government tenders',
    freezone: 'Mainly B2B and international; local sales usually through a distributor',
  },
  {
    criteria: 'Office requirements',
    mainland: 'Physical office or flexible workspace options',
    freezone: 'Flexi-desk options available',
  },
  {
    criteria: 'Corporate tax',
    mainland: '0% up to AED 375,000 profit; 9% above',
    freezone: '0% on qualifying income; 9% on non-qualifying',
  },
];

export const FREE_ZONE_OPTIONS = ['Meydan', 'IFZA', 'RAKEZ', 'SHAMS', 'DMCC'];

export const SERVICES_LIST: {
  title: string;
  description: string;
  topic: ConsultationTopic;
}[] = [
  {
    title: 'Company Formation Advice',
    description:
      'A clear explanation of your formation options and what each involves, before you commit.',
    topic: 'Company formation advice',
  },
  {
    title: 'Licence Selection Guidance',
    description: 'Advice on the licence type and business activities that fit your plans.',
    topic: 'Company formation advice',
  },
  {
    title: 'Setup Cost Assessment',
    description:
      'An estimate of the costs to plan for in your first year, based on your structure.',
    topic: 'Company formation advice',
  },
  {
    title: 'Jurisdiction Advisory',
    description: 'A written recommendation on Free Zone or Mainland and suitable activities.',
    topic: 'Free Zone vs Mainland',
  },
  {
    title: 'Business Plan Review',
    description: 'Feedback on your business plan and financial assumptions.',
    topic: 'Business planning',
  },
  {
    title: 'Feasibility Review',
    description: 'An assessment of demand, competition and costs to plan for.',
    topic: 'Business planning',
  },
  {
    title: 'Market Entry Advice',
    description: 'Guidance on entering the UAE market and finding first customers.',
    topic: 'Business planning',
  },
  {
    title: 'Tax Advisory Session',
    description: 'Corporate tax and VAT advice tailored to your business model.',
    topic: 'Tax advisory',
  },
  {
    title: 'Banking Readiness Review',
    description: 'A thorough review of the documents banks typically request.',
    topic: 'Banking guidance',
  },
];

export const BANKS_LIST = [
  {
    name: 'Wio Business',
    type: 'Digital' as const,
    summary:
      'Often suited for startups, freelancers, and digital-first SMEs seeking streamlined onboarding.',
    timeline: 'Typical review timeframe varies by compliance profile.',
  },
  {
    name: 'Mashreq NeoBiz',
    type: 'Digital' as const,
    summary:
      'Digital business banking platform designed for growing SMEs and service businesses.',
    timeline: 'Typical review timeframe varies by compliance profile.',
  },
  {
    name: 'RAKBANK',
    type: 'Traditional' as const,
    summary:
      'Established UAE bank offering relationship-managed accounts and broad commercial services.',
    timeline: 'Typical review timeframe is longer due to enhanced due diligence.',
  },
  {
    name: 'Emirates NBD',
    type: 'Traditional' as const,
    summary:
      'Major regional bank commonly used by trading firms and higher-turnover enterprises.',
    timeline: 'Typical review timeframe is longer due to enhanced due diligence.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Tariq Al Mansoori',
    role: 'Business Strategist',
    bio: 'Advises founders on UAE market entry, structure comparisons, and feasibility planning.',
    portrait: ASSETS.portraitTariq,
    accent: 'text-brand',
  },
  {
    name: 'Nadia Farooq',
    role: 'Tax Advisor',
    bio: 'Guides SMEs on UAE corporate tax planning, qualifying income rules, and VAT readiness.',
    portrait: ASSETS.portraitNadia,
    accent: 'text-teal',
  },
  {
    name: 'Omar Siddiqui',
    role: 'Banking Advisor',
    bio: 'Helps clients compare digital and traditional banks and prepare clean documentation packs.',
    portrait: ASSETS.portraitOmar,
    accent: 'text-brand',
  },
];

export interface GuideArticle {
  id: number;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  topic: ConsultationTopic;
  actionLabel: string;
  body: {
    heading?: string;
    paragraph: string;
  }[];
  takeaways: string[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 0,
    category: 'Structure & Planning',
    readTime: '5 min read',
    title: 'Questions to Answer Before Starting a Business in Dubai',
    excerpt:
      'Clarify your target market, workspace requirements, and activity scope before committing to a structure.',
    image: ASSETS.guideStrategy,
    imageAlt: 'Business consultants reviewing strategy notes in a sunlit Dubai office',
    topic: 'Business planning',
    actionLabel: 'Read Guide',
    body: [
      {
        paragraph:
          'Before deciding on any UAE structure, founders benefit from answering four foundational questions: where customers are located, whether a physical office is needed, which activities are planned, and expected headcount over the first two years.',
      },
      {
        heading: '1. Where will your revenue originate?',
        paragraph:
          'Businesses serving UAE consumers directly, retail storefronts, or government tenders generally require broader local market access than B2B consultancies invoicing overseas clients. Mapping customer geography early prevents restructuring later.',
      },
      {
        heading: '2. What workspace does your model actually need?',
        paragraph:
          'Remote founders and lean advisory teams often start with flexible desk arrangements, whereas client-facing firms, clinics, or retail operations need physical premises suited to their activity scope and staffing roadmap.',
      },
      {
        heading: '3. How do tax and banking expectations align?',
        paragraph:
          'Your chosen jurisdiction and activity description directly influence how banks assess your risk profile and how corporate tax qualifying income rules apply. Planning all three together saves significant time in year one.',
      },
    ],
    takeaways: [
      'Define local vs international customer split before picking a jurisdiction.',
      'Estimate realistic two-year workspace and staffing requirements.',
      'Align business plan activities with expected banking transactions.',
    ],
  },
  {
    id: 1,
    category: 'Tax Advisory',
    readTime: '6 min read',
    title: 'Corporate Tax in the UAE: What New Businesses Should Know',
    excerpt:
      'A plain-language overview of 0% vs 9% corporate tax rules, qualifying income considerations, and record-keeping.',
    image: ASSETS.guideTax,
    imageAlt: 'Executive desk with financial notebook and laptop in a modern Dubai consultancy',
    topic: 'Tax advisory',
    actionLabel: 'Read Guide',
    body: [
      {
        paragraph:
          'UAE corporate tax rules distinguish between mainland profit thresholds and free zone qualifying income conditions. Understanding how these rules interact with your revenue streams from day one helps avoid surprises at year-end.',
      },
      {
        heading: 'Mainland profit bands vs Free Zone qualifying income',
        paragraph:
          'For mainland businesses, taxable profit up to AED 375,000 generally falls within the 0% band, with profits above that threshold subject to 9%. Free zone entities may access 0% on qualifying income provided specific substance and transaction criteria are met; non-qualifying income is taxed at 9%.',
      },
      {
        heading: 'VAT readiness and pricing impact',
        paragraph:
          'Founders approaching statutory VAT turnover thresholds should plan invoice formatting, cash-flow timing, and pricing strategy well ahead of crossing the threshold—especially for B2C models where VAT affects end pricing.',
      },
      {
        heading: 'Build monthly bookkeeping habits early',
        paragraph:
          'Maintaining clean monthly bookkeeping, separate business records, and clear documentation for related-party transactions makes annual reviews straightforward and keeps advisors equipped to give accurate guidance.',
      },
    ],
    takeaways: [
      'Corporate tax rates and thresholds are subject to UAE Federal Tax Authority guidelines.',
      'Review qualifying vs non-qualifying income streams annually.',
      'Establish disciplined monthly bookkeeping from the first invoice.',
    ],
  },
  {
    id: 2,
    category: 'Banking Guidance',
    readTime: '5 min read',
    title: 'Choosing the Best Business Bank Account in the UAE',
    excerpt:
      'Compare digital vs traditional banking profiles and prepare the standard documents banks typically review.',
    image: ASSETS.guideBanking,
    imageAlt: 'Dubai financial district skyline and sunlit plaza promenade',
    topic: 'Banking guidance',
    actionLabel: 'Read Guide',
    body: [
      {
        paragraph:
          'Digital business accounts and traditional UAE banks each serve different operating models, client geographies, and documentation profiles. Selecting the right fit starts with matching your transaction profile to a bank’s appetite.',
      },
      {
        heading: 'Digital banks for agile service founders',
        paragraph:
          'Platforms such as Wio Business and Mashreq NeoBiz are frequently considered by freelancers, digital consultancies, and lean SMEs seeking modern mobile workflows and streamlined digital onboarding.',
      },
      {
        heading: 'Traditional banks for complex or high-volume trade',
        paragraph:
          'Established institutions such as RAKBANK and Emirates NBD often suit trading companies, multi-currency enterprises, and businesses that value dedicated relationship management and broader commercial credit facilities.',
      },
      {
        heading: 'Always verify current bank terms directly',
        paragraph:
          'Onboarding timelines and minimum balance requirements vary by bank; verify current terms directly with each bank. Final decisions rest solely with the bank after its internal compliance review.',
      },
    ],
    takeaways: [
      'Match bank type to your client geographies and monthly turnover.',
      'Prepare a crisp business summary and source-of-funds explanation.',
      'Account approval is decided solely by each bank’s compliance team.',
    ],
  },
  {
    id: 3,
    category: 'Comparison',
    readTime: '4 min read',
    title: 'Free Zone vs Mainland: Practical Decision Guide',
    excerpt:
      'Understand local market access, office requirements, and tax considerations side by side.',
    image: ASSETS.difcArch,
    imageAlt: 'DIFC modern glass tower viewed through architectural limestone arches in Dubai',
    topic: 'Free Zone vs Mainland',
    actionLabel: 'Read Guide',
    body: [
      {
        paragraph:
          'Choosing between a Dubai Mainland structure and a Free Zone comes down to three practical dimensions: where your customers sit, how flexible your workspace needs to be, and how you expect your team and revenue to scale.',
      },
      {
        heading: 'When Mainland tends to fit better',
        paragraph:
          'Mainland structures suit businesses selling directly into the UAE local market, bidding on government tenders, opening physical storefronts, or planning larger local teams across Dubai.',
      },
      {
        heading: 'When a Free Zone tends to fit better',
        paragraph:
          'Free zones often suit B2B consultancies, software firms, holding structures, and international trading models that primarily serve overseas clients or other free zone businesses and prefer flexible initial office commitments.',
      },
      {
        heading: 'Shortlisting specific zones',
        paragraph:
          'Options such as Meydan, IFZA, RAKEZ, SHAMS, and DMCC each emphasize different activity scopes, community environments, and cost profiles. An independent advisor helps compare them objectively against your actual business plan.',
      },
    ],
    takeaways: [
      'Prioritize customer location over headline promotional pricing.',
      'Compare office flexibility alongside your two-year hiring outlook.',
      'Request a written comparison across at least two realistic options.',
    ],
  },
  {
    id: 4,
    category: 'Banking Readiness',
    readTime: '4 min read',
    title: 'Preparing Your Documents for a UAE Business Bank Account',
    excerpt:
      'How to structure your business overview, source-of-funds notes, and client profile before applying.',
    image: ASSETS.bankingSuite,
    imageAlt: 'Executive boardroom overlooking the Dubai financial skyline',
    topic: 'Banking guidance',
    actionLabel: 'Read Guide',
    body: [
      {
        paragraph:
          'Most banking delays happen not because a business model is unsuitable, but because submitted packs are incomplete, inconsistent, or lack clear context about expected counterparties.',
      },
      {
        heading: 'Core documentation checklist',
        paragraph:
          'Banks typically request a valid passport, entity records, recent proof of residential address, six months of personal bank statements, and a concise business plan outlining products or services and expected transaction volumes.',
      },
      {
        heading: 'Clarity on client regions and source of funds',
        paragraph:
          'Include a straightforward summary of top expected client countries, supplier jurisdictions, typical invoice sizes, and verifiable source-of-funds background. Consistent details across your website, deck, and application speed up review.',
      },
    ],
    takeaways: [
      'Gather six months of clean personal bank statements in advance.',
      'Keep activity descriptions consistent across your website and summary.',
      'List expected client and supplier countries clearly with realistic volumes.',
    ],
  },
];
