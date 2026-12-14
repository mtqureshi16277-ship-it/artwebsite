export type GalleryCategory = 'all' | 'workshop' | 'diagnostics' | 'servicing';

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  description: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
}

export const BUSINESS_INFO = {
  name: "Art's Automotive",
  wordmark: "Art's Automotive",
  streetAddress: '675 Clark Drive',
  cityPostalRegion: 'Vancouver, BC V5L 3H9, Canada',
  fullAddress: '675 Clark Drive, Vancouver, BC V5L 3H9, Canada',
  phoneDisplay: '604-879-8555',
  phoneHref: 'tel:6048798555',
  email: 'art@artsauto.ca',
  emailHref: 'mailto:art@artsauto.ca',
  websiteUrl: 'https://artsauto.ca/',
  yearsOperating: 'Over 28 years',
  certification: 'Government Certified Red Seal Technicians',
  hours: [
    {days: 'Monday – Friday', time: '8:30 AM – 5:30 PM'},
    {days: 'Saturday – Sunday', time: 'Closed'},
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=675+Clark+Drive+Vancouver+BC+V5L+3H9+Canada',
  conceptDisclaimer:
    "Unofficial Website Redesign Concept — Created by Tariq. Not affiliated with or approved by Art's Automotive.",
} as const;

export const IMAGES = {
  heroBay: '/src/assets/images/hero_workshop_bay_1797251105025.jpg',
  aboutTech: '/src/assets/images/about_diagnostic_tech_1797251105960.jpg',
  workshopExterior: '/src/assets/images/about_workshop_exterior_1797251505396.jpg',
  shopFloor: '/src/assets/images/gallery_shop_floor_1797251109430.jpg',
  brakeService: '/src/assets/images/gallery_brake_service_1797251108681.jpg',
  coolingSystem: '/src/assets/images/service_cooling_system_1797251504100.jpg',
  electricalDiag: '/src/assets/images/gallery_electrical_diag_1797251109685.jpg',
  engineMaintenance: '/src/assets/images/gallery_engine_maintenance_1797251105885.jpg',
  tuneupIgnition: '/src/assets/images/service_tuneup_ignition_1797251506581.jpg',
  checkEngineObd: '/src/assets/images/service_check_engine_obd_1797251506077.jpg',
} as const;

export const SERVICES: ServiceDetail[] = [
  {
    id: 'general-automotive-repair',
    number: '01',
    title: 'General Automotive Repair',
    shortLabel: 'Repair & Servicing',
    featuredOnHome: true,
    summary:
      'Complete mechanical repair and routine servicing for domestic and import vehicles across Vancouver.',
    description:
      'From unusual noises and drivability issues to major mechanical components, our shop handles complete automotive repair and maintenance for North American domestic and imported makes. Every visit begins with a careful inspection so you know what needs attention now and what can wait.',
    benefits: [
      'Thorough mechanical inspection before repair work begins',
      'Servicing tailored for both domestic and import vehicle platforms',
      'Helps catch minor wear before it escalates into costly breakdowns',
      'Performed by Government Certified Red Seal Technicians',
    ],
    image: IMAGES.heroBay,
    imageAlt: 'Sedan positioned on a hydraulic lift inside a clean automotive repair bay',
  },
  {
    id: 'brake-and-exhaust-repair',
    number: '02',
    title: 'Brake and Exhaust Repair',
    shortLabel: 'Brakes & Exhaust',
    featuredOnHome: true,
    summary:
      'Brake pad, rotor, caliper, and exhaust system inspections and repairs for reliable stopping and quiet driving.',
    description:
      'Wet Vancouver streets place constant demand on your braking components and underbody exhaust hardware. We inspect brake pads, rotors, calipers, brake lines, mufflers, and exhaust piping to keep your stopping response predictable and your exhaust sealed.',
    benefits: [
      'Maintains responsive, predictable braking in rain and heavy traffic',
      'Identifies uneven rotor wear, sticking calipers, and fluid leaks early',
      'Reduces exhaust noise and prevents corrosive fumes from entering the cabin',
      'Supports safer everyday commuting and highway travel',
    ],
    image: IMAGES.brakeService,
    imageAlt: 'Technician inspecting a vehicle brake rotor and caliper assembly with a torque wrench',
  },
  {
    id: 'cooling-system-repair',
    number: '03',
    title: 'Cooling System Repair',
    shortLabel: 'Cooling Systems',
    featuredOnHome: true,
    summary:
      'Radiator, thermostat, water pump, hose, and coolant service to protect your engine from overheating.',
    description:
      'Stop-and-go city traffic relies heavily on a healthy cooling circuit. We pressure-test cooling systems, locate slow leaks, replace worn hoses, thermostats, and radiators, and service coolant fluid so your engine stays within its proper operating temperature.',
    benefits: [
      'Helps prevent engine overheating during traffic delays and summer travel',
      'Detects hairline hose cracks, radiator seepage, and weak pressure caps',
      'Protects internal aluminum and cast components against corrosion',
      'Supports steady cabin heating and defroster performance in colder months',
    ],
    image: IMAGES.coolingSystem,
    imageAlt: 'Cooling system pressure gauge connected to an engine radiator and thermostat housing',
  },
  {
    id: 'computer-diagnostics',
    number: '04',
    title: 'Computer Diagnostics',
    shortLabel: 'OBD & Electronics',
    featuredOnHome: true,
    summary:
      'Modern electronic system testing and OBD diagnostics to trace intermittent faults accurately.',
    description:
      'Today’s vehicles depend on interconnected sensors, control modules, and wiring harnesses. Using modern computer and OBD diagnostic equipment alongside hands-on circuit testing, we isolate root causes rather than guessing at parts.',
    benefits: [
      'Reads live sensor data alongside stored OBD fault codes',
      'Reduces guesswork when troubleshooting intermittent electrical symptoms',
      'Identifies module, sensor, fuel trim, and ignition anomalies accurately',
      'Helps restore smooth idle, fuel efficiency, and cold-start reliability',
    ],
    image: IMAGES.aboutTech,
    imageAlt: 'Automotive technician analyzing live engine data on a handheld diagnostic tablet',
  },
  {
    id: 'battery-starter-and-alternator',
    number: '05',
    title: 'Battery, Starter and Alternator',
    shortLabel: 'Charging & Starting',
    featuredOnHome: true,
    summary:
      'Load testing, charging output checks, starter replacement, and alternator service for dependable starts.',
    description:
      'Slow cranking, dim headlights, or a battery warning indicator point to trouble in your starting or charging circuit. We load-test the battery, measure alternator output under load, inspect starter draw, and clean corroded terminals.',
    benefits: [
      'Confirms whether the issue lies in the battery, alternator, or starter motor',
      'Prevents unexpected no-start situations on cold or rainy mornings',
      'Protects onboard vehicle electronics from unstable charging voltage',
      'Includes cable and terminal inspection for clean current flow',
    ],
    image: IMAGES.electricalDiag,
    imageAlt: 'Technician testing battery and alternator charging output with a digital multimeter',
  },
  {
    id: 'oil-changes-and-maintenance',
    number: '06',
    title: 'Oil Changes and Maintenance',
    shortLabel: 'Preventative Care',
    featuredOnHome: true,
    summary:
      'Routine engine oil and filter changes paired with multi-point fluid and belt inspections.',
    description:
      'Consistent oil service is one of the most effective ways to extend engine life. Along with draining old oil and installing a fresh filter, we check essential fluids, belts, hoses, and visible wear items to keep scheduled maintenance straightforward.',
    benefits: [
      'Reduces internal engine friction and sludge buildup over time',
      'Provides routine visual checks of belts, hoses, fluids, and leaks',
      'Supports long-term engine reliability for city stop-and-go driving',
      'Helps keep maintenance intervals organized and predictable',
    ],
    image: IMAGES.engineMaintenance,
    imageAlt: 'Technician performing engine oil and fluid maintenance in a clean service bay',
  },
  {
    id: 'tune-ups',
    number: '07',
    title: 'Tune-Ups',
    shortLabel: 'Ignition & Filters',
    summary:
      'Spark plug, ignition component, filter, and drivability servicing to keep engines running cleanly.',
    description:
      'Hesitation on acceleration, rough idling, or declining fuel economy often signals overdue ignition or air-intake service. Our tune-up service inspects spark plugs, ignition coils, air and fuel filters, and throttle components according to your vehicle’s needs.',
    benefits: [
      'Restores crisp throttle response and smoother engine idle',
      'Supports proper combustion efficiency and fuel economy',
      'Helps prevent misfires that can strain catalytic converters',
      'Keeps air intake and ignition components operating cleanly',
    ],
    image: IMAGES.tuneupIgnition,
    imageAlt: 'Fresh spark plugs, ignition coils, and air filter prepared beside an open engine bay',
  },
  {
    id: 'check-engine-light-diagnostics',
    number: '08',
    title: 'Check Engine Light Diagnostics',
    shortLabel: 'OBD Fault Analysis',
    summary:
      'Dedicated check engine light and OBD code investigation to pinpoint why your warning indicator came on.',
    description:
      'A check engine light can be triggered by anything from a loose fuel cap or failing oxygen sensor to an ignition misfire. We retrieve OBD diagnostic codes, inspect live operating parameters, and verify mechanical conditions before recommending repairs.',
    benefits: [
      'Clarifies whether a warning requires immediate attention or routine service',
      'Goes beyond basic code reading with hands-on verification',
      'Helps prevent minor sensor faults from affecting drivability or emissions',
      'Provides clear explanations of diagnostic findings before repair',
    ],
    image: IMAGES.checkEngineObd,
    imageAlt: 'OBD-II diagnostic scanner plugged beneath a vehicle steering column showing live waveforms',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Over 28 Years of Local Experience',
    description:
      'Serving Vancouver motorists from Clark Drive for more than 28 years with steady, practical automotive care.',
  },
  {
    number: '02',
    title: 'Government Certified Red Seal Technicians',
    description:
      'Trained and certified tradespeople equipped to inspect, diagnose, and repair mechanical and electrical systems accurately.',
  },
  {
    number: '03',
    title: 'Domestic & Import Expertise',
    description:
      'Comprehensive maintenance and repair for North American, Asian, and European passenger vehicles in one shop.',
  },
  {
    number: '04',
    title: 'Honest, Transparent Diagnostics',
    description:
      'Clear inspection results and straightforward recommendations before repair work begins—no guesswork or pressure.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'shop-floor',
    src: IMAGES.shopFloor,
    alt: 'Multi-bay automotive service floor with two-post hydraulic lifts and clean dark epoxy flooring',
    caption: 'Organized multi-bay service floor with two-post hydraulic lifts',
    category: 'workshop',
  },
  {
    id: 'workshop-exterior',
    src: IMAGES.workshopExterior,
    alt: 'Automotive service garage exterior at dusk with illuminated service bays',
    caption: 'Independent service bays serving East Vancouver drivers',
    category: 'workshop',
  },
  {
    id: 'hero-bay',
    src: IMAGES.heroBay,
    alt: 'Sedan raised on a central hydraulic lift inside a clean automotive workshop',
    caption: 'Full underbody and suspension lift inspection bay',
    category: 'workshop',
  },
  {
    id: 'diagnostic-tech',
    src: IMAGES.aboutTech,
    alt: 'Technician inspecting an engine bay using a digital diagnostic tablet',
    caption: 'Red Seal computer diagnostics and live engine inspection',
    category: 'diagnostics',
  },
  {
    id: 'check-engine-obd',
    src: IMAGES.checkEngineObd,
    alt: 'OBD-II diagnostic scanner connected beneath a vehicle dashboard showing live waveforms',
    caption: 'OBD-II scanning and check engine light waveform analysis',
    category: 'diagnostics',
  },
  {
    id: 'electrical-diag',
    src: IMAGES.electricalDiag,
    alt: 'Technician testing battery and alternator voltage output with a multimeter',
    caption: 'Battery, starter, and alternator electrical circuit testing',
    category: 'diagnostics',
  },
  {
    id: 'brake-service',
    src: IMAGES.brakeService,
    alt: 'Mechanic inspecting a drilled brake rotor and caliper with a precision torque wrench',
    caption: 'Brake rotor, pad, and caliper torque inspection',
    category: 'servicing',
  },
  {
    id: 'cooling-system',
    src: IMAGES.coolingSystem,
    alt: 'Cooling system pressure tester attached to an automotive radiator and thermostat housing',
    caption: 'Cooling system pressure testing and radiator inspection',
    category: 'servicing',
  },
  {
    id: 'engine-maintenance',
    src: IMAGES.engineMaintenance,
    alt: 'Technician performing scheduled oil and coolant fluid maintenance',
    caption: 'Routine oil changes and preventative fluid service',
    category: 'servicing',
  },
  {
    id: 'tuneup-ignition',
    src: IMAGES.tuneupIgnition,
    alt: 'New spark plugs, ignition coils, and air filter staged beside an open engine bay',
    caption: 'Tune-up components staged for scheduled ignition service',
    category: 'servicing',
  },
];
