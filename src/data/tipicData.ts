export interface AdvantageItem {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  detail: string;
  icon: 'clock' | 'anchor' | 'shield' | 'scale';
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  responseTime: string;
  icon: 'claims' | 'survey' | 'medical' | 'pollution';
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  port: string;
  year: string;
  image: string;
  imagePosition?: string;
  summary: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  portFocus: string;
  image: string;
  email: string;
  phone: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  initials: string;
  rating: number;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  imagePosition?: string;
}

export const IMAGES = {
  heroOriginalVessel: '/src/assets/images/hero_original_vessel.jpg',
  heroVessel: '/src/assets/images/hero_container_vessel_1796504916488.jpg',
  shipBow: '/src/assets/images/ship_bow_containers_1796504916611.jpg',
  portSunset: '/src/assets/images/port_terminal_sunset_1796504916974.jpg',
  teamAli: '/src/assets/images/team_surveyor_ali_1796504917561.jpg',
  teamSami: '/src/assets/images/team_founder_sami_1796504917712.jpg',
  teamMolka: '/src/assets/images/team_consultant_molka_1796504918910.jpg',
} as const;

export const TUNISIAN_PORTS = [
  'Rades',
  'La Goulette',
  'Bizerte',
  'Sousse',
  'Sfax',
  'Gabes',
  'Skhira',
  'Zarzis',
] as const;

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'rapid-response',
    title: '24/7 Rapid Response',
    subtitle: 'Immediate dispatch day and night across all Tunisian commercial ports.',
    metric: 'Under 45 min boarding mobilization in Rades & La Goulette',
    detail:
      'Our duty officers and marine surveyors operate around the clock, ensuring immediate attendance on board before critical evidence or operational windows are lost.',
    icon: 'clock',
  },
  {
    id: 'local-expertise',
    title: 'Local Port Expertise',
    subtitle: 'Deep operational familiarity with port authorities, customs, and maritime courts.',
    metric: 'All 8 Tunisian commercial and oil terminals covered',
    detail:
      'From Rades container berths to Skhira hydrocarbon jetties, TIPIC coordinates directly with harbour masters, OMMP officials, and local maritime counsel.',
    icon: 'anchor',
  },
  {
    id: 'claims-handling',
    title: 'Comprehensive Claims Handling',
    subtitle: 'End-to-end management of cargo, hull, crew, and third-party liability matters.',
    metric: 'Full evidentiary reporting within 24 hours of survey',
    detail:
      'We handle every stage of P&I claims: witness interviews, joint surveys, letter of undertaking (LOU) negotiations, and amicable settlement drafting.',
    icon: 'shield',
  },
  {
    id: 'legal-support',
    title: 'Legal & Technical Support',
    subtitle: 'Preventive risk mitigation and rapid crisis containment with specialist lawyers.',
    metric: 'Bilingual French, English & Arabic admiralty reporting',
    detail:
      'Our integrated legal and technical desk protects shipowners and P&I Clubs against vessel arrest, excessive port fines, and disputed cargo shortages.',
    icon: 'scale',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'claims',
    title: 'P&I Claims Handling',
    shortDesc: 'Swift investigation, LOU coordination, and defense of shipowner liabilities.',
    fullDesc:
      'Comprehensive representation for International Group P&I Clubs and fixed-premium insurers covering cargo damage, berth collisions, stevedore injuries, and customs penalties.',
    deliverables: [
      'Letter of Undertaking (LOU) & security negotiation',
      'Cargo shortage & contamination claim defense',
      'Port authority & customs fine mitigation',
      'Vessel arrest prevention and release coordination',
    ],
    responseTime: 'Immediate duty assignment · 24/7',
    icon: 'claims',
  },
  {
    id: 'surveys',
    title: 'Marine Surveys & Inspections',
    shortDesc: 'Technical hatch, draft, bunker, and damage surveys with court-ready reports.',
    fullDesc:
      'Independent master mariners and chief engineers conduct joint and unilateral surveys using calibrated instrumentation and structured photographic evidence.',
    deliverables: [
      'On-hire / off-hire condition & bunker surveys',
      'Cargo pre-loading, outturn & hatch-cover tightness tests',
      'Hull, machinery & FFO (fixed/floating object) damage assessments',
      'Draft surveys and bulk cargo weight verification',
    ],
    responseTime: 'On-site attendance within 45–90 mins',
    icon: 'survey',
  },
  {
    id: 'medical',
    title: 'Crew & Medical Assistance',
    shortDesc: 'Emergency crew disembarkation, hospitalization, repatriation, and stowaway care.',
    fullDesc:
      'Dedicated port medical liaison ensuring rapid shore-side clinic admission, specialist care in Tunis or coastal cities, and seamless crew repatriation formalities.',
    deliverables: [
      'Emergency medevac & shore clinic coordination',
      'Stowaway investigation, guarding & repatriation',
      'Crew immigration clearance & consular support',
      '24/7 welfare monitoring and hospital billing audit',
    ],
    responseTime: 'Ambulance & port pass cleared in < 1 hour',
    icon: 'medical',
  },
  {
    id: 'pollution',
    title: 'Pollution & Salvage Support',
    shortDesc: 'Rapid containment liaison, MARPOL compliance, and casualty response coordination.',
    fullDesc:
      'Immediate mobilization during bunker spills, bilge discharge allegations, or grounding casualties to protect the marine environment and limit owner exposure.',
    deliverables: [
      'Anti-pollution contractor & boom mobilization',
      'Joint sampling & accredited laboratory chain-of-custody',
      'Towage, salvage & wreck removal local liaison',
      'Direct coordination with ANPE & Coast Guard authorities',
    ],
    responseTime: 'Priority emergency mobilization 24/7',
    icon: 'pollution',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'Marine Surveys',
    title: 'Inspection & Reporting',
    port: 'Port of Rades',
    year: '2026',
    image: IMAGES.heroVessel,
    imagePosition: 'center center',
    summary:
      'Coordinated an urgent joint outturn survey for 140 refrigerated and dry cargo units following heavy Mediterranean swell encountered en route to Rades.',
    outcome:
      'Delivered comprehensive evidentiary dossier within 18 hours, preventing vessel detention and reducing claimed exposure by 68%.',
  },
  {
    id: 'proj-2',
    category: 'Casualty & Hull',
    title: 'Berth Contact & FFO Defense',
    port: 'Port of La Goulette',
    year: '2026',
    image: IMAGES.shipBow,
    imagePosition: 'center 35%',
    summary:
      'Represented an international P&I Club after a container feeder experienced tug-line parting during strong crosswinds at berth.',
    outcome:
      'Secured immediate Club LOU acceptance by port authorities, enabling the vessel to sail on schedule with zero off-hire delay.',
  },
  {
    id: 'proj-3',
    category: 'Port Operations',
    title: 'Bulk Terminal Draft & Hold Survey',
    port: 'Port of Sfax',
    year: '2025',
    image: IMAGES.portSunset,
    imagePosition: 'center 60%',
    summary:
      'Executed continuous 72-hour grain discharge monitoring, independent draft checks, and moisture sampling at Sfax bulk terminal.',
    outcome:
      'Verified bill-of-lading tonnage within 0.15% tolerance and resolved stevedore shortage allegations amicably on site.',
  },
  {
    id: 'proj-4',
    category: 'Pollution Response',
    title: 'Bunker Hose Containment & Sampling',
    port: 'Port of Bizerte',
    year: '2025',
    image: IMAGES.shipBow,
    imagePosition: 'center bottom',
    summary:
      'Mobilized containment booms and independent laboratory chemists within 40 minutes of a minor manifold weep during bunkering operations.',
    outcome:
      'Cleared vessel after negative trace verification and avoided prolonged administrative detention by environmental authorities.',
  },
  {
    id: 'proj-5',
    category: 'Crew Assistance',
    title: 'Urgent Medevac & Repatriation',
    port: 'Port of Sousse',
    year: '2026',
    image: IMAGES.portSunset,
    imagePosition: 'center 25%',
    summary:
      'Arranged offshore launch transfer, private cardiac clinic admission, and diplomatic repatriation for a senior deck officer.',
    outcome:
      'Full medical stabilization and seamless crew sign-off completed in 36 hours without disrupting liner schedule.',
  },
  {
    id: 'proj-6',
    category: 'Stowaway Matters',
    title: 'Multi-Jurisdiction Stowaway Resolution',
    port: 'Port of Zarzis',
    year: '2025',
    image: IMAGES.heroVessel,
    imagePosition: 'left center',
    summary:
      'Managed shore-side security, biometric verification, and embassy travel documentation for two undocumented stowaways.',
    outcome:
      'Completed lawful disembarkation and air repatriation while shielding the shipowner from statutory carrier fines.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What services does TIPIC offer?',
    answer:
      'TIPIC provides full-spectrum P&I correspondent services across Tunisia: P&I and H&M claims handling, technical marine surveys (on/off-hire, cargo, draft, FFO), emergency pollution and salvage liaison, crew medical evacuations, stowaway management, and maritime legal defense.',
  },
  {
    id: 'faq-2',
    question: 'Are you available 24/7?',
    answer:
      'Yes. Our emergency duty desk operates day and night, 365 days a year. A senior correspondent and local surveyor are always on standby to mobilize immediately to any Tunisian port or anchorage.',
  },
  {
    id: 'faq-3',
    question: 'Do you cover all ports in Tunisia?',
    answer:
      'Yes. We maintain active field representatives and rapid-response surveyors serving Rades, La Goulette, Bizerte, Sousse, Sfax, Gabes, Skhira, and Zarzis, as well as offshore tanker terminals.',
  },
  {
    id: 'faq-4',
    question: 'Do you work exclusively with P&I Clubs?',
    answer:
      'While our core mandate serves International Group and fixed-premium P&I Clubs, we also assist shipowners, charterers, hull & machinery underwriters, and maritime law firms requiring trusted local representation in Tunisia.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-ali',
    name: 'Med Ali Ben Salah',
    role: 'Senior Marine Surveyor',
    portFocus: 'Rades & La Goulette',
    image: IMAGES.teamAli,
    email: 'survey@tipic.com.tn',
    phone: '+216 71 950 741',
  },
  {
    id: 'team-sami',
    name: 'Sami Trabelsi',
    role: 'Co-Founder & Managing Correspondent',
    portFocus: 'All Tunisian Ports',
    image: IMAGES.teamSami,
    email: 's.trabelsi@tipic.com.tn',
    phone: '+216 71 950 599',
    featured: true,
  },
  {
    id: 'team-molka',
    name: 'Molka El Beji',
    role: 'Maritime Legal & Claims Consultant',
    portFocus: 'Admiralty & P&I Defense',
    image: IMAGES.teamMolka,
    email: 'claims@tipic.com.tn',
    phone: '+216 71 950 741',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Rapid intervention and exemplary coordination. TIPIC managed the berth incident at Rades with complete professionalism, transparent reporting, and swift authority liaison.',
    author: 'Victoria Porter',
    role: 'Senior Claims Director',
    organization: 'EuroMed P&I Mutual',
    initials: 'VP',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Working with TIPIC has been decisive for our Mediterranean fleet operations. Their mastery of complex maritime claims and local Tunisian port procedures is unmatched in the region.',
    author: 'Capt. Richard Smith',
    role: 'Fleet Marine Superintendent',
    organization: 'NorthStar Maritime Lines',
    initials: 'RS',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'We have relied on TIPIC for over a decade across Rades, Sfax, and Bizerte, and they have never failed our underwriters. Reliable, responsive, and available whenever a vessel needs support.',
    author: 'Hélène Marchand',
    role: 'Head of Hull & P&I Claims',
    organization: 'Atlantic Marine Assurance',
    initials: 'HM',
    rating: 5,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    category: 'Port Operations',
    date: 'November 18, 2026',
    readTime: '4 min read',
    title: 'TIPIC coordinates rapid pollution prevention response in La Goulette',
    excerpt:
      'How our 24/7 duty team mobilized containment specialists and joint laboratory testing within 40 minutes to safeguard port waters.',
    body: [
      'Early Monday morning, a general cargo vessel berthed at La Goulette reported sheen near the starboard bunkering manifold during routine fuel transfer. TIPIC duty officers were alerted by the P&I Club within minutes and immediately dispatched a senior marine surveyor alongside an accredited environmental team.',
      'Working closely with the Harbour Master and Tunisian Coast Guard, our team ensured preventive absorbent booms were deployed without halting adjacent berth traffic. Independent oil-fingerprinting samples confirmed zero bunker leakage from the insured vessel.',
      'Thanks to transparent chain-of-custody documentation delivered the same afternoon, port authorities cleared the vessel for departure on schedule, sparing the owner costly off-hire exposure.',
    ],
    image: IMAGES.shipBow,
    imagePosition: 'center center',
  },
  {
    id: 'news-2',
    category: 'Maritime Regulations',
    date: 'October 29, 2026',
    readTime: '5 min read',
    title: 'Updated customs & cargo manifest directives across Tunisian ports',
    excerpt:
      'Key compliance reminders for masters, agents, and P&I underwriters regarding electronic manifest filings and shortage tolerances.',
    body: [
      'Tunisian port and customs authorities have introduced tightened pre-arrival electronic manifest verification windows across Rades, Sousse, and Sfax container and Ro-Ro terminals.',
      'Masters and ship agents must ensure container seal numbers, gross verified mass (VGM), and dangerous goods declarations match the electronic bill of lading at least 24 hours prior to pilot boarding.',
      'TIPIC recommends immediate surveyor attendance whenever broken seals or weight discrepancies are observed at discharge, allowing joint protocols to be signed prior to customs inspection.',
    ],
    image: IMAGES.heroVessel,
    imagePosition: 'center center',
  },
  {
    id: 'news-3',
    category: 'Port Infrastructure',
    date: 'October 11, 2026',
    readTime: '3 min read',
    title: 'TIPIC expands dedicated cruise & passenger vessel attendance at La Goulette',
    excerpt:
      'New shore-side medical liaison and passenger liability response protocols tailored for Mediterranean cruise seasons.',
    body: [
      'With passenger vessel calls surging at La Goulette Cruise Terminal, TIPIC has expanded its dedicated passenger-claim and emergency medical coordination desk.',
      'Our multilingual coordinators maintain direct priority agreements with accredited private clinics in Tunis and Carthage, guaranteeing rapid ambulance transfer, hospital admission, and consular assistance for passengers and crew alike.',
      'P&I Clubs covering passenger lines now benefit from a single 24/7 point of contact covering medical logistics, shore-excursion incident investigation, and local legal representation.',
    ],
    image: IMAGES.portSunset,
    imagePosition: 'center 35%',
  },
];
