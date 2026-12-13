export interface Protagonist {
  id: 'lucia' | 'jason';
  codeName: string;
  name: string;
  alias: string;
  origin: string;
  quote: string;
  bio: string;
  specialty: string;
  status: string;
  accentColor: string;
  stats: {
    label: string;
    value: number;
  }[];
  highlights: string[];
}

export interface District {
  id: string;
  name: string;
  regionTag: string;
  coordinates: string;
  threatLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME';
  climate: string;
  summary: string;
  landmarks: string[];
  activityScore: number;
}

export type ShowcaseCategory = 'all' | 'vehicles' | 'marine-air' | 'engine';

export interface ShowcaseItem {
  id: string;
  category: Exclude<ShowcaseCategory, 'all'>;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface EditionTier {
  id: string;
  name: string;
  price: string;
  badge?: string;
  subtitle: string;
  features: string[];
  featured?: boolean;
}

export const PROTAGONISTS: Protagonist[] = [
  {
    id: 'lucia',
    codeName: 'DOSSIER // L-01',
    name: 'Lucia Caminos',
    alias: 'Vice’s Relentless Tactician',
    origin: 'Leonida Penitentiary → Vice City',
    quote: '“Bad luck, I guess. But around here, you make your own odds.”',
    bio: 'Fresh out of Leonida State Penitentiary with nothing to lose and everything to reclaim. Sharp under pressure, Lucia orchestrates high-stakes scores across Vice City’s neon underworld—turning survival instincts into empire-building precision.',
    specialty: 'Heist Planning & Close-Quarters Combat',
    status: 'ACTIVE // PAROLE VIOLATION',
    accentColor: '#ff2e7e',
    stats: [
      { label: 'Tactical Command', value: 94 },
      { label: 'Close Combat', value: 89 },
      { label: 'Stealth & Infiltration', value: 86 },
      { label: 'Wheelman Precision', value: 82 },
    ],
    highlights: [
      'Dynamic dual-protagonist command switching',
      'Adaptive dialogue & negotiation leverage',
      'Custom modular loadouts & safehouse stash',
    ],
  },
  {
    id: 'jason',
    codeName: 'DOSSIER // J-02',
    name: 'Jason Duval',
    alias: 'The Leonida Ghost',
    origin: 'Port Gellhorn / Grassrivers',
    quote: '“Trust is the only currency that matters when the sirens start.”',
    bio: 'Raised on the backroads between Port Gellhorn and the Grassrivers, Jason knows every smuggling channel, strip-mall backdoor, and highway blind spot in the state. Cool-headed behind the wheel and lethal at range.',
    specialty: 'High-Speed Pursuit & Recon Marksman',
    status: 'ACTIVE // AT LARGE',
    accentColor: '#00e5ff',
    stats: [
      { label: 'Precision Driving', value: 96 },
      { label: 'Long-Range Marksman', value: 91 },
      { label: 'Recon & Awareness', value: 88 },
      { label: 'Mechanical Bypass', value: 85 },
    ],
    highlights: [
      'Tactical Eagle-Eye target & threat tagging',
      'Expert hotwiring & off-road pursuit control',
      'Seamless synchronized co-op heist execution',
    ],
  },
];

export const LEONIDA_DISTRICTS: District[] = [
  {
    id: 'vice-city',
    name: 'Vice City',
    regionTag: 'METROPOLITAN CORE',
    coordinates: '25.7617° N, 80.1918° W',
    threatLevel: 'HIGH',
    climate: '86°F // Neon Humid Dusk',
    summary:
      'Sun-bleached Art Deco boulevards, rooftop nightclubs, and mega-yacht marinas collide with ruthless cartel logistics and corrupt nightlife syndicates.',
    landmarks: ['Ocean Beach Strip', 'Starfish Island', 'Vice International', 'Little Cuba'],
    activityScore: 98,
  },
  {
    id: 'leonida-keys',
    name: 'Leonida Keys',
    regionTag: 'ARCHIPELAGO CORRIDOR',
    coordinates: '24.5551° N, 81.7800° W',
    threatLevel: 'MODERATE',
    climate: '84°F // Tropical Squall',
    summary:
      'A sprawling chain of sun-drenched islands linked by endless ocean bridges. Paradise for tourists—prime smuggling territory for seaplanes and speedboats.',
    landmarks: ['Seven-Mile Overpass', 'Coral Key Marina', 'Sunset Reef', 'Coast Guard Outpost'],
    activityScore: 84,
  },
  {
    id: 'grassrivers',
    name: 'Grassrivers',
    regionTag: 'UNTAMED WETLANDS',
    coordinates: '25.9200° N, 80.7500° W',
    threatLevel: 'EXTREME',
    climate: '91°F // Dense Marsh Fog',
    summary:
      'Sawgrass expanses, airboat channels, and sunken secrets. Where bodies vanish, gators rule the shallows, and off-grid militias guard illicit labs.',
    landmarks: ['Alligator Alley', 'Sawgrass Outpost', 'Airboat Docks', 'Sunken Radar Station'],
    activityScore: 79,
  },
  {
    id: 'port-gellhorn',
    name: 'Port Gellhorn',
    regionTag: 'INDUSTRIAL COAST',
    coordinates: '26.6406° N, 81.8723° W',
    threatLevel: 'HIGH',
    climate: '88°F // Saltwind Haze',
    summary:
      'Sun-faded motels, pawn shops, and heavy cargo terminals. Once a booming port town, now a gritty battleground for street crews and highway interceptors.',
    landmarks: ['Gellhorn Container Yard', 'Uncle Jack’s Liquor', 'Motel 64', 'Route 27 Overpass'],
    activityScore: 88,
  },
  {
    id: 'ambrosia',
    name: 'Ambrosia',
    regionTag: 'HEARTLAND & SUGAR BELT',
    coordinates: '26.7500° N, 80.9300° W',
    threatLevel: 'MODERATE',
    climate: '90°F // Golden Hour Heat',
    summary:
      'Industrial refineries, outlaw biker compounds, and sprawling inland highways surrounding Lake Leonida—built for heavy muscle and high-stakes convoys.',
    landmarks: ['Allied Crystal Refinery', 'Lake Leonida Shore', 'Ironclad Compound', 'Freight Rail'],
    activityScore: 76,
  },
  {
    id: 'mount-kalaga',
    name: 'Mount Kalaga',
    regionTag: 'NORTHERN HIGHLANDS',
    coordinates: '27.4500° N, 81.4200° W',
    threatLevel: 'MODERATE',
    climate: '75°F // Pine Ridge Mist',
    summary:
      'Dense pine canopies, winding canyon trails, and secluded hunting lodges along Leonida’s northern border—ideal for off-grid safehouses and aerial drops.',
    landmarks: ['Kalaga Fire Tower', 'Whispering Pines', 'Canyon Switchbacks', 'Ranger Station'],
    activityScore: 71,
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'cheetah-classic',
    category: 'vehicles',
    tag: 'SUPERCAR // VICE ICON',
    title: 'Grotti Cheetah Classic GT',
    subtitle: 'Twin-Turbo V12 • Active Aero',
    description:
      'Re-engineered for Ocean Drive’s midnight sprints with carbon-ceramic braking, reactive exhaust acoustics, and customizable neon underglow.',
    specs: [
      { label: '0–60 MPH', value: '2.4s' },
      { label: 'TOP SPEED', value: '218 MPH' },
      { label: 'DRIVETRAIN', value: 'RWD' },
    ],
  },
  {
    id: 'gauntlet-hellfire',
    category: 'vehicles',
    tag: 'MUSCLE // OUTLAW SPEC',
    title: 'Bravado Gauntlet Interceptor',
    subtitle: 'Supercharged V8 • Armored Chassis',
    description:
      'Built for Port Gellhorn highway chases and armored convoy takedowns. Reinforced ramming bumper with tuned suspension for dirt and tarmac.',
    specs: [
      { label: '0–60 MPH', value: '3.1s' },
      { label: 'TORQUE', value: '790 LB-FT' },
      { label: 'CHASSIS', value: 'REINFORCED' },
    ],
  },
  {
    id: 'sea-sparrow',
    category: 'marine-air',
    tag: 'AVIATION // SMUGGLER',
    title: 'Dodo Amphibious Seaplane',
    subtitle: 'Pontoon Landing • Low-Radar Cruise',
    description:
      'Touch down seamlessly on turquoise Keys waters or Grassrivers channels. Engineered for low-altitude coastal runs under patrol radar.',
    specs: [
      { label: 'RANGE', value: '620 NM' },
      { label: 'STALL SPEED', value: '48 KTS' },
      { label: 'CARGO BAY', value: 'MODULAR' },
    ],
  },
  {
    id: 'marquis-46',
    category: 'marine-air',
    tag: 'MARINE // OFFSHORE',
    title: 'Pegassi Speeder Offshore 46',
    subtitle: 'Triple Outboard • Wave Physics',
    description:
      'Slices through dynamic whitecap swells and tropical storms powered by RAGE 9’s real-time fluid simulation and wake physics.',
    specs: [
      { label: 'TOP SPEED', value: '84 KTS' },
      { label: 'ENGINES', value: '3× 450HP' },
      { label: 'HULL', value: 'KEVLAR' },
    ],
  },
  {
    id: 'rage-9-lighting',
    category: 'engine',
    tag: 'RAGE ENGINE 9 // RENDER',
    title: 'Ray-Traced Global Illumination',
    subtitle: 'Real-Time Reflections & Volumetric Fog',
    description:
      'Every neon storefront, rain-slicked boulevard, and chrome fender reflects Vice City in real time—transforming day-to-night transitions.',
    specs: [
      { label: 'GI BOUNCES', value: 'MULTI-RT' },
      { label: 'RESOLUTION', value: '4K DYNAMIC' },
      { label: 'ATMOSPHERE', value: 'VOLUMETRIC' },
    ],
  },
  {
    id: 'rage-9-ai',
    category: 'engine',
    tag: 'RAGE ENGINE 9 // SIMULATION',
    title: 'Living Leonida Ecosystem',
    subtitle: 'Hyper-Dense Crowds & Law AI',
    description:
      'Witness viral street moments, reactive police perimeter tactics, and wildlife ecosystems interacting organically across every square mile.',
    specs: [
      { label: 'NPC MEMORY', value: 'PERSISTENT' },
      { label: 'DISPATCH AI', value: 'ADAPTIVE' },
      { label: 'WORLD SCALE', value: '2.5× LS' },
    ],
  },
];

export const EDITIONS: EditionTier[] = [
  {
    id: 'standard',
    name: 'Standard Edition',
    price: '$69.99',
    subtitle: 'Full Leonida Story & Online Access',
    features: [
      'Complete Grand Theft Auto VI Story Campaign',
      'Access to GTA Online: Leonida Evolution',
      'Pre-Order Bonus: $500,000 Story & Online',
      '4K HDR & DualSense Adaptive Trigger Support',
    ],
  },
  {
    id: 'deluxe',
    name: 'Vice Deluxe Edition',
    price: '$89.99',
    badge: 'MOST POPULAR',
    featured: true,
    subtitle: 'Expanded Heist Arsenal & Early Access',
    features: [
      '72-Hour Early Access to Vice City',
      'Caminos & Duval Executive Safehouse Pack',
      'Grotti Cheetah Classic GT (Custom Neon Spec)',
      'Digital Vice City Soundtrack & Artbook',
      '$1,500,000 In-Game Criminal Enterprise Boost',
    ],
  },
  {
    id: 'collectors',
    name: 'Leonida Collector’s Box',
    price: '$199.99',
    subtitle: 'Physical Archive & Limited Edition Gear',
    features: [
      'Everything in Vice Deluxe Edition',
      'Embossed Steelbook & Leonida Blueprint Map',
      'Lucia & Jason 1:12 Scale Resin Diorama',
      'Vice City Police Department Evidence Case',
      'Numbered Certificate of Authenticity',
    ],
  },
];
