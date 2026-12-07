export interface AdvantageItem {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  detail: string;
  icon: 'lifebuoy' | 'clock' | 'chart' | 'clipboard';
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  responseTime: string;
  icon: 'pollution' | 'medical' | 'stowaway' | 'survey';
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
  avatar: string;
  rating: number;
  featured?: boolean;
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
  aboutAerialTug: '/src/assets/images/about_aerial_tug.jpg',
  aboutVerticalDeck: '/src/assets/images/about_vertical_deck.jpg',
  projPortStarboard: '/src/assets/images/proj_port_starboard.jpg',
  projSunsetDeck: '/src/assets/images/proj_sunset_deck_clean.jpg',
  projStormBow: '/src/assets/images/proj_storm_bow.jpg',
  faqPortGolden: '/src/assets/images/faq_port_golden.jpg',
  heroVessel: '/src/assets/images/hero_container_vessel_1796504916488.jpg',
  shipBow: '/src/assets/images/ship_bow_containers_1796504916611.jpg',
  portSunset: '/src/assets/images/port_terminal_sunset_1796504916974.jpg',
  teamAli: '/src/assets/images/team_surveyor_ali_1796504917561.jpg',
  teamSami: '/src/assets/images/team_founder_sami_1796504917712.jpg',
  teamMolka: '/src/assets/images/team_consultant_molka_1796504918910.jpg',
  avatarPorter: '/src/assets/images/avatar_porter.jpg',
  avatarSmith: '/src/assets/images/avatar_smith.jpg',
  avatarMarchand: '/src/assets/images/avatar_marchand.jpg',
  newsBowSunset: '/src/assets/images/news_bow_sunset.jpg',
  newsAerialQuay: '/src/assets/images/news_aerial_quay.jpg',
  newsBlueContainers: '/src/assets/images/news_blue_containers.jpg',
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
    id: 'maritime-safety',
    title: 'Maritime Safety',
    subtitle: 'Protecting ships and crews across Tunisia.',
    metric: 'All 8 Tunisian commercial and oil terminals covered',
    detail:
      'Immediate operational coordination with harbour masters, OMMP officials, and maritime safety inspectors across Rades, La Goulette, Bizerte, Sousse, Sfax, Gabes, Skhira, and Zarzis.',
    icon: 'lifebuoy',
  },
  {
    id: 'assistance-24-7',
    title: '24/7 Assistance',
    subtitle: 'Rapid response in all ports.',
    metric: 'Under 45 min boarding mobilization in Rades & La Goulette',
    detail:
      'Our duty officers and marine surveyors operate around the clock, ensuring immediate attendance on board before critical evidence or operational windows are lost.',
    icon: 'clock',
  },
  {
    id: 'trusted-expertise',
    title: 'Trusted Expertise',
    subtitle: 'Precise solutions for every maritime emergency.',
    metric: 'Full evidentiary reporting within 24 hours of survey',
    detail:
      'End-to-end management of cargo, hull, crew, and third-party liability matters: witness interviews, joint surveys, LOU negotiations, and amicable settlement drafting.',
    icon: 'chart',
  },
  {
    id: 'prevent-and-act',
    title: 'Prevent & Act',
    subtitle: 'Support before and during crises.',
    metric: 'Bilingual French, English & Arabic admiralty reporting',
    detail:
      'Our integrated legal and technical desk protects shipowners and P&I Clubs against vessel arrest, excessive port fines, and disputed cargo shortages.',
    icon: 'clipboard',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'pollution',
    title: 'Pollution Response',
    shortDesc: 'Rapid intervention in case of marine pollution.',
    fullDesc:
      'Immediate mobilization during bunker spills, bilge discharge allegations, or grounding casualties to protect the marine environment, manage MARPOL compliance, and limit shipowner liability.',
    deliverables: [
      'Anti-pollution contractor & containment boom mobilization',
      'Joint sampling & accredited laboratory chain-of-custody',
      'Towage, salvage & wreck removal local liaison',
      'Direct coordination with ANPE & Coast Guard authorities',
    ],
    responseTime: 'Priority emergency mobilization · 24/7',
    icon: 'pollution',
  },
  {
    id: 'medical',
    title: 'Medical Assistance',
    shortDesc: 'Emergency evacuation and medical care.',
    fullDesc:
      'Dedicated port medical liaison ensuring rapid shore-side clinic admission, offshore medevac coordination, specialist care in Tunis or coastal cities, and seamless crew repatriation.',
    deliverables: [
      'Emergency medevac & shore clinic admission',
      'Hospitalization monitoring & medical billing audit',
      'Crew immigration clearance & consular coordination',
      'Fit-to-travel clearance & urgent flight repatriation',
    ],
    responseTime: 'Ambulance & port pass cleared in < 1 hour',
    icon: 'medical',
  },
  {
    id: 'stowaways',
    title: 'Stowaway Management',
    shortDesc: 'Comprehensive handling of stowaway cases.',
    fullDesc:
      'End-to-end representation for shipowners and P&I Clubs covering stowaway interviewing, biometric verification, port guarding, immigration clearance, and lawful repatriation.',
    deliverables: [
      'Immediate on-board interview & identity investigation',
      '24/7 shore-side and gangway security coordination',
      'Consular emergency travel documents & exit visas',
      'Statutory customs & carrier fine mitigation defense',
    ],
    responseTime: 'Immediate duty officer attendance · 24/7',
    icon: 'stowaway',
  },
  {
    id: 'surveys',
    title: 'Surveys & Inspections',
    shortDesc: 'Technical inspections and expert reports.',
    fullDesc:
      'Independent master mariners and chief engineers conduct joint and unilateral condition, cargo, bunker, draft, and hull damage surveys with court-ready evidentiary reporting.',
    deliverables: [
      'On-hire / off-hire condition & bunker quantity surveys',
      'Cargo pre-loading, outturn & hatch-cover tightness tests',
      'Hull, machinery & FFO damage assessments',
      'Draft surveys and bulk cargo tonnage verification',
    ],
    responseTime: 'On-site attendance within 45–90 mins',
    icon: 'survey',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'Port Operations',
    title: 'Cargo Outturn & Seal Audit',
    port: 'Port of Rades',
    year: '2026',
    image: IMAGES.projPortStarboard,
    imagePosition: 'center center',
    summary:
      'Coordinated an urgent joint outturn survey for 140 refrigerated and dry cargo units following heavy Mediterranean swell encountered en route to Rades.',
    outcome:
      'Delivered comprehensive evidentiary dossier within 18 hours, preventing vessel detention and reducing claimed exposure by 68%.',
  },
  {
    id: 'proj-2',
    category: 'Marine Surveys',
    title: 'Inspection & Reporting',
    port: 'Port of La Goulette',
    year: '2026',
    image: IMAGES.projSunsetDeck,
    imagePosition: 'center center',
    summary:
      'Independent master mariners conducted an expedited hatch-cover, cargo stowage, and bunker condition survey for a Mediterranean container feeder.',
    outcome:
      'Issued complete court-ready photographic documentation within 12 hours, shielding the shipowner from disputed outturn claims.',
  },
  {
    id: 'proj-3',
    category: 'Casualty & Hull',
    title: 'Berth Contact & FFO Defense',
    port: 'Port of Sfax',
    year: '2025',
    image: IMAGES.projStormBow,
    imagePosition: 'center center',
    summary:
      'Represented an international P&I Club after a container vessel experienced tug-line parting during strong crosswinds at berth.',
    outcome:
      'Secured immediate Club LOU acceptance by port authorities, enabling the vessel to sail on schedule with zero off-hire delay.',
  },
  {
    id: 'proj-4',
    category: 'Pollution Response',
    title: 'Bunker Hose Containment & Sampling',
    port: 'Port of Bizerte',
    year: '2025',
    image: IMAGES.projSunsetDeck,
    imagePosition: 'center top',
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
    image: IMAGES.projPortStarboard,
    imagePosition: 'right center',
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
    image: IMAGES.projStormBow,
    imagePosition: 'center 35%',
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
      'Yes. Our team operates day and night to respond quickly in all Tunisian ports, whatever the emergency.',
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
    author: 'Victor Porter',
    role: 'Senior Claims Director',
    organization: 'EuroMed P&I Mutual',
    initials: 'VP',
    avatar: IMAGES.avatarPorter,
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
    avatar: IMAGES.avatarSmith,
    rating: 5,
    featured: true,
  },
  {
    id: 'test-3',
    quote:
      'We have relied on TIPIC for over a decade across Rades, Sfax, and Bizerte, and they have never failed our underwriters. Reliable, responsive, and available whenever a vessel needs support.',
    author: 'Hélène Marchand',
    role: 'Head of Hull & P&I Claims',
    organization: 'Atlantic Marine Assurance',
    initials: 'HM',
    avatar: IMAGES.avatarMarchand,
    rating: 4,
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
    image: IMAGES.newsBowSunset,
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
    image: IMAGES.newsAerialQuay,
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
    image: IMAGES.newsBlueContainers,
    imagePosition: 'center center',
  },
];
