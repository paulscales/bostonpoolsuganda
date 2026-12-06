export type PageId = 'home' | 'services' | 'portfolio' | 'about' | 'quote';

export type PortfolioCategory =
  | 'All'
  | 'Swimming Pools'
  | 'Spas & Fountains'
  | 'Decks & Waterfalls';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  scope: string;
  locationContext: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ClientReview {
  id: string;
  author: string;
  reviewerMeta: string;
  dateLabel: string;
  rating: number;
  quote: string;
  ownerReply: string;
  ownerReplyDate: string;
}

export const COMPANY_INFO = {
  name: 'Boston Pools',
  category: 'Construction Company',
  phoneDisplay: '0701 380964',
  phoneTel: 'tel:+256701380964',
  whatsappNumber: '256701380964',
  rating: '5.0',
  reviewCount: 2,
  hoursSummary: 'Opens 9:00 AM',
  hoursDetail: 'Monday – Saturday · Opens 9:00 AM',
  statusNote: 'Closed · Opens 9 am',
  serviceArea: 'Residential Apartments, Private Homes & Commercial Estates',
};

export const HERO_IMAGES: Record<PageId, { src: string; alt: string }> = {
  home: {
    src: '/assets/aistudio/image_b89ae195.png',
    alt: 'Contemporary stone-tiled swimming pool with recessed illuminated steps and feature waterfall wall',
  },
  services: {
    src: '/assets/aistudio/image_e5fe73dc.png',
    alt: 'Architectural courtyard pool with floating concrete stepping pads and four water spouts',
  },
  portfolio: {
    src: '/assets/aistudio/image_3062773e.png',
    alt: 'Aerial architectural view of curved swimming pool with integrated circular spa and stone sun terrace',
  },
  about: {
    src: '/assets/aistudio/image_dc6436e2.png',
    alt: 'Travertine feature wall with stainless steel sheer-descent waterfall pouring into a tiled pool',
  },
  quote: {
    src: '/assets/aistudio/image_0be37eda.png',
    alt: 'Overhead view of freeform beach-entry swimming pool framed by weathered timber decking',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-pools',
    number: '01',
    title: 'Custom Swimming Pool Construction',
    shortDesc:
      'Reinforced concrete and tiled swimming pools engineered for apartments, private residences, and hospitality courtyards.',
    longDesc:
      'From compact apartment courtyard plunge pools to sweeping geometric and freeform residential pools, we manage structural excavation, steel reinforcement, waterproof shelling, natural stone coping, and underwater LED illumination.',
    deliverables: [
      'Structural concrete shell & rebar engineering',
      'Mosaic, natural stone, or ceramic tiling',
      'Integrated steps, sun ledges & perimeter coping',
    ],
    image: '/assets/aistudio/image_b89ae195.png',
    imageAlt: 'Stone-tiled swimming pool with warm underwater step lighting and garden cascade',
  },
  {
    id: 'spas-and-fountains',
    number: '02',
    title: 'Spas and Fountains',
    shortDesc:
      'Integrated hydrotherapy spas, multi-tiered stone fountains, and illuminated architectural water curtains.',
    longDesc:
      'We design and build focal water features ranging from multi-tier classical estate fountains to sleek bronze rainfall curtains and raised circular spas connected seamlessly to main pool circulation.',
    deliverables: [
      'Tiered stone & bronze architectural fountains',
      'Integrated circular hydrotherapy spas',
      'Submersible warm-white & RGBW lighting rigs',
    ],
    image: '/assets/aistudio/image_ac6a1585.png',
    imageAlt: 'Multi-tiered circular illuminated architectural fountain at dusk',
  },
  {
    id: 'deck-construction',
    number: '03',
    title: 'Deck construction',
    shortDesc:
      'Slip-resistant natural stone paving, weathered timber decking, and floating concrete stepping pads.',
    longDesc:
      'Poolside living depends on cool, durable, well-drained surfaces. We construct timber decks, crazy-paving stone surrounds, large-format porcelain terraces, and cantilevered stepping pads.',
    deliverables: [
      'Hardwood & composite poolside timber decks',
      'Natural travertine & crazy-paving stone surrounds',
      'Integrated drainage channels & safety balustrades',
    ],
    image: '/assets/aistudio/image_0be37eda.png',
    imageAlt: 'Freeform pool surrounded by custom radial timber decking',
  },
  {
    id: 'basement-waterproofing',
    number: '04',
    title: 'Basement waterproofing',
    shortDesc:
      'Positive and negative-side waterproofing membranes, crystalline admixtures, and structural moisture barriers.',
    longDesc:
      'Using pool-grade hydraulic sealing expertise, we protect basements, retaining walls, lift pits, and subterranean slabs against hydrostatic groundwater pressure and damp intrusion.',
    deliverables: [
      'Crystalline & elastomeric tanking systems',
      'Retaining wall & below-grade joint sealing',
      'French drain & sump drainage integration',
    ],
    image: '/assets/aistudio/image_dc6436e2.png',
    imageAlt: 'Watertight limestone retaining wall and waterfall basin built with structural sealing',
  },
  {
    id: 'civil-engineering-consulting',
    number: '05',
    title: 'Civil engineering consulting',
    shortDesc:
      'Site feasibility, structural load calculations, hydraulic schematics, and construction supervision.',
    longDesc:
      'Our technical team advises homeowners, apartment developers, and architects on soil conditions, reinforced concrete detailing, water-retaining structures, and project quality assurance.',
    deliverables: [
      'Soil & site elevation feasibility reviews',
      'Water-retaining structural & hydraulic planning',
      'On-site technical supervision & QA inspections',
    ],
    image: '/assets/aistudio/image_3062773e.png',
    imageAlt: 'Precision geometric pool and terrace engineered to clean architectural tolerances',
  },
  {
    id: 'custom-home-building',
    number: '06',
    title: 'Custom home building',
    shortDesc:
      'Complete residential construction, structural masonry, outdoor pavilions, and architectural finishing.',
    longDesc:
      'Beyond aquatic structures, Boston Pools delivers ground-up custom residences, pool houses, boundary walls, and stone-clad outdoor entertainment kitchens built to enduring structural standards.',
    deliverables: [
      'Turnkey residential structural construction',
      'Outdoor kitchens, pergolas & pool pavilions',
      'Architectural stone masonry & exterior finishes',
    ],
    image: '/assets/aistudio/image_7bda3d14.png',
    imageAlt: 'Custom stone residence entrance paired with an illuminated circular dome fountain',
  },
  {
    id: 'plumbing-fixture-installation',
    number: '07',
    title: 'Plumbing fixture installation',
    shortDesc:
      'High-flow hydraulic piping, sheer-descent waterfall manifolds, deck spouts, and architectural fixtures.',
    longDesc:
      'We install precision pressure-tested pipework, concealed return manifolds, bronze water-curtain headers, wall scuppers, and residential plumbing fixtures engineered for silent, leak-free flow.',
    deliverables: [
      'Pressure-tested PVC & copper hydraulic runs',
      'Sheer-descent blades & stainless wall spouts',
      'Residential & outdoor shower plumbing fixtures',
    ],
    image: '/assets/aistudio/image_20a3495b.png',
    imageAlt: 'Modern bronze rainfall curtain fountain with concealed hydraulic manifold and uplighting',
  },
  {
    id: 'pool-equipment-chemical-supply',
    number: '08',
    title: 'Pool equipment and chemical supply',
    shortDesc:
      'Variable-speed pumps, sand and cartridge filtration, chlorinators, and balanced water care chemicals.',
    longDesc:
      'Keep your water crystal clear year-round with reliable filtration equipment, UV and salt-chlorine systems, testing kits, and properly dosed sanitation and pH balancing chemicals.',
    deliverables: [
      'Circulation pumps, sand filters & multiport valves',
      'Chlorine, pH balancers, algaecides & clarifiers',
      'Pump-room installation & water balance guidance',
    ],
    image: '/assets/aistudio/image_e5fe73dc.png',
    imageAlt: 'Crystal-clear architectural plunge pool circulating through four stainless wall spouts',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'stepping-pad-courtyard-pool',
    title: 'Stepping-Pad Courtyard Pool & Water Jets',
    category: 'Swimming Pools',
    scope: 'Pool Construction · Wall Spouts · Filtration',
    locationContext: 'Residential Courtyard',
    description:
      'Linear plunge pool featuring cantilevered white stone stepping pads, four stainless steel laminar wall spouts, and a vertical living wall edge.',
    image: '/assets/aistudio/image_e5fe73dc.png',
    imageAlt: 'Architectural pool with floating stone stepping pads and four water jets',
    featured: true,
  },
  {
    id: 'stone-terrace-waterfall-pool',
    title: 'Stone-Tiled Terrace Pool & Waterfall Wall',
    category: 'Swimming Pools',
    scope: 'Custom Pool · Underwater Lighting · Stone Deck',
    locationContext: 'Private Residence',
    description:
      'Deep natural-stone tiled swimming pool with recessed illuminated entry steps, sheer waterfall feature wall, and adjoining outdoor kitchen terrace.',
    image: '/assets/aistudio/image_b89ae195.png',
    imageAlt: 'Contemporary stone-tiled pool with underwater LED steps and stone waterfall wall',
    featured: true,
  },
  {
    id: 'geometric-spa-deck-pool',
    title: 'Curved Geometric Pool & Raised Spa',
    category: 'Swimming Pools',
    scope: 'Civil Engineering · Integrated Spa · Stone Deck',
    locationContext: 'Modern Estate',
    description:
      'Overhead view of a radiused lap pool intersecting a raised circular spa, finished with large-format stone paving and safety perimeter fencing.',
    image: '/assets/aistudio/image_3062773e.png',
    imageAlt: 'Overhead view of curved swimming pool with integrated circular spa and lounge deck',
    featured: true,
  },
  {
    id: 'travertine-sheer-descent-pool',
    title: 'Travertine Sheer-Descent Waterfall Pool',
    category: 'Decks & Waterfalls',
    scope: 'Plumbing Hydraulics · Masonry · Waterproofing',
    locationContext: 'Garden Courtyard',
    description:
      'Flush stainless steel waterfall blade recessed into a hand-clad travertine feature wall, feeding an aerated deep-blue tiled swimming basin.',
    image: '/assets/aistudio/image_dc6436e2.png',
    imageAlt: 'Travertine feature wall with smooth sheer-descent waterfall pouring into blue pool',
    featured: true,
  },
  {
    id: 'freeform-timber-deck-pool',
    title: 'Freeform Beach-Entry Pool & Timber Deck',
    category: 'Decks & Waterfalls',
    scope: 'Deck Construction · Custom Pool · Sun Shelf',
    locationContext: 'Coastal-Style Residence',
    description:
      'Organic kidney-shaped pool with a shallow sun-lounging shelf, contoured underwater steps, and radial weathered timber decking.',
    image: '/assets/aistudio/image_0be37eda.png',
    imageAlt: 'Aerial view of freeform kidney pool with curved steps and radial timber deck',
    featured: true,
  },
  {
    id: 'crazy-paving-round-pool-spa',
    title: 'Circular Mosaic Pool & Crazy-Paving Surround',
    category: 'Spas & Fountains',
    scope: 'Spa Integration · Stone Paving · Pool Finishes',
    locationContext: 'Private Villa',
    description:
      'Compact circular pool paired with an elevated spillover spa, submerged curved seating steps, and hand-laid natural limestone crazy paving.',
    image: '/assets/aistudio/image_6f49ee35.png',
    imageAlt: 'Overhead view of circular pool and raised spa with natural stone crazy paving',
  },
  {
    id: 'bronze-rain-curtain-fountain',
    title: 'Architectural Bronze Rain-Curtain Feature',
    category: 'Spas & Fountains',
    scope: 'Fountain Engineering · Plumbing · Uplighting',
    locationContext: 'Poolside Pavilion',
    description:
      'Cantilevered bronze frame housing a precision linear rainfall manifold, warm recessed LED uplighting, and a pebble-bordered catch basin.',
    image: '/assets/aistudio/image_20a3495b.png',
    imageAlt: 'Modern bronze architectural water curtain fountain lit warmly at twilight',
    featured: true,
  },
  {
    id: 'four-tier-illuminated-fountain',
    title: 'Four-Tier Illuminated Courtyard Fountain',
    category: 'Spas & Fountains',
    scope: 'Fountain Hydraulics · Custom Lighting · Basin',
    locationContext: 'Estate Forecourt',
    description:
      'Four-level circular ring fountain engineered for uniform 360-degree water curtains with integrated perimeter illumination at dusk.',
    image: '/assets/aistudio/image_ac6a1585.png',
    imageAlt: 'Four-tier illuminated circular water fountain in a landscaped forecourt',
  },
  {
    id: 'estate-dome-forecourt-fountain',
    title: 'Grand Estate Dome Spray Fountain',
    category: 'Spas & Fountains',
    scope: 'Civil Masonry · High-Volume Jets · Custom Build',
    locationContext: 'Commercial / Estate Entry',
    description:
      'Circular stone-curbed basin framed by manicured hedges, featuring an arched dome spray ring and central vertical plume before a stone facade.',
    image: '/assets/aistudio/image_7bda3d14.png',
    imageAlt: 'Circular estate dome fountain illuminated at dusk in front of stone architecture',
  },
  {
    id: 'classical-tiered-twilight-fountain',
    title: 'Classical Tiered Stone Fountain',
    category: 'Spas & Fountains',
    scope: 'Water Feature · Submersible Pump · Uplights',
    locationContext: 'Garden Centerpiece',
    description:
      'Traditional multi-basin sculpted fountain calibrated for balanced overflow sheets and crisp uplighting against evening skies.',
    image: '/assets/aistudio/image_b790ff4a.png',
    imageAlt: 'Classical multi-tiered fountain illuminated against a twilight sky',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-nubu',
    author: 'Nubu Nabajjuko',
    reviewerMeta: '1 review',
    dateLabel: '10 months ago',
    rating: 5,
    quote: 'Perfect pool they made at my apartment.',
    ownerReply: 'We were humbled to serve you.',
    ownerReplyDate: '9 months ago',
  },
  {
    id: 'review-daniel',
    author: 'Daniel. K',
    reviewerMeta: '5 reviews',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'Excellent team with great technical know how.',
    ownerReply: 'Thank you. We are more than ready to serve',
    ownerReplyDate: '11 months ago',
  },
];

export const QUOTE_SERVICE_OPTIONS: string[] = [
  'Custom Swimming Pool Construction',
  'Spas and Fountains',
  'Deck construction',
  'Basement waterproofing',
  'Civil engineering consulting',
  'Custom home building',
  'Plumbing fixture installation',
  'Pool equipment and chemical supply',
];
