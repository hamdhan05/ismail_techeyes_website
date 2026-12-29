export const COMPANY = {
  name: "TECH EYES",
  fullName: "TECH EYES – Security Solutions",
  owner: "Mohamed Ismail Kamaludeen",
  phoneDisplay: "99443 70705",
  phoneHref: "tel:+919944370705",
  whatsappNumber: "919944370705",
  email: null as string | null,
  address: {
    line1: "No. 7A, Kalyanapuram Main Road,",
    line2: "Mohamed Bunder, Thiruvaiyaru,",
    cityPin: "Thanjavur – 613201, Tamil Nadu.",
    short: "No. 7A, Kalyanapuram Main Road, Thiruvaiyaru, Thanjavur – 613201",
    mapQuery: "Thiruvaiyaru, Thanjavur, Tamil Nadu 613201",
  },
  workingHours: "All Time (24/7 Support)",
  tagline: "Our Security Eyes Always Watching.",
  coverage: "Thanjavur and surrounding areas",
  coverageAreas: [
    "Thiruvaiyaru",
    "Thanjavur City",
    "Kumbakonam",
    "Papanasam",
    "Vallam",
    "Orathanadu",
    "Budalur",
    "Pattukkottai",
    "Gandarvakottai",
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  badge?: string;
  comingSoon?: boolean;
  iconKey: "cctv" | "doorphone" | "access" | "alarm" | "network" | "maintenance" | "solar";
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "cctv",
    title: "CCTV Camera Installation",
    subtitle: "HD, IP, PTZ & 4K Color Night Vision",
    description:
      "End-to-end surveillance design with zero blind spots, neat PVC/metal conduit cabling, and instant smartphone live view from anywhere.",
    features: [
      "Indoor Dome, Weatherproof Bullet & 360° PTZ",
      "Smart AI Human & Vehicle Detection",
      "Mobile App Viewing (Android / iOS / PC)",
    ],
    badge: "Most Popular",
    iconKey: "cctv",
    featured: true,
  },
  {
    id: "video-door-phone",
    title: "Video Door Phone",
    subtitle: "Two-Way Intercom & Remote Unlock",
    description:
      "Verify every visitor in crisp HD before opening your door, with indoor touch monitors and mobile call-forwarding alerts.",
    features: [
      "Night-Vision Doorbell Camera",
      "Two-Way Clear Audio & Snapshot Log",
      "Electric Rim / Maglock Gate Integration",
    ],
    iconKey: "doorphone",
  },
  {
    id: "access-control",
    title: "Access Control Systems",
    subtitle: "Biometric, RFID & Smart Door Locks",
    description:
      "Secure restricted rooms, offices, and apartments with fingerprint terminals, RFID proximity cards, and attendance logging.",
    features: [
      "Fingerprint, Face & RFID Card Access",
      "Time-Attendance Software Sync",
      "Fail-Safe Electromagnetic Door Locks",
    ],
    iconKey: "access",
  },
  {
    id: "door-sensor-alarms",
    title: "Door Sensor Alarm Systems",
    subtitle: "Intrusion Detection & Instant Sirens",
    description:
      "24/7 perimeter protection for shutters, glass doors, and windows with high-decibel sirens and instant phone alerts.",
    features: [
      "Magnetic Shutter & Door Contact Sensors",
      "PIR Motion Detectors & Tamper Siren",
      "GSM / Wi-Fi Instant Call & App Alerts",
    ],
    iconKey: "alarm",
  },
  {
    id: "networking",
    title: "Networking Solutions",
    subtitle: "Structured LAN, PoE & Enterprise Wi-Fi",
    description:
      "Rock-solid wired and wireless infrastructure engineered for uninterrupted IP camera feeds, offices, and multi-floor buildings.",
    features: [
      "Cat6 / Fiber Optic Structured Cabling",
      "Managed PoE Switches & Patch Racks",
      "Seamless High-Speed Wi-Fi Mesh Coverage",
    ],
    iconKey: "network",
  },
  {
    id: "maintenance",
    title: "Camera Maintenance & Support",
    subtitle: "All-Time Rapid Service & AMC",
    description:
      "Fast troubleshooting for blurry feeds, hard-disk errors, cable faults, and NVR/DVR configuration—available round the clock.",
    features: [
      "All-Time Emergency Breakdown Support",
      "HDD Health, Power Supply & Connector Checks",
      "Firmware Updates & Mobile App Re-Setup",
    ],
    badge: "All Time 24/7",
    iconKey: "maintenance",
  },
  {
    id: "solar",
    title: "Solar Security Solutions",
    subtitle: "Off-Grid 4G Solar CCTV Systems",
    description:
      "Upcoming solar-powered camera & lighting solutions built for farms, open plots, construction sites, and highways with zero power lines.",
    features: [
      "4G SIM Solar PTZ Cameras (No Wi-Fi Needed)",
      "High-Capacity LiFePO4 Battery Backup",
      "Early Pre-Registration & Site Assessment",
    ],
    badge: "Coming Soon",
    comingSoon: true,
    iconKey: "solar",
  },
];

export interface BrandPartner {
  name: string;
  category: "Security & CCTV" | "Networking";
  specialty: string;
  tier: string;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  { name: "HIKVISION", category: "Security & CCTV", specialty: "AI ColorVu & AcuSense NVR", tier: "Global #1 Surveillance" },
  { name: "CP PLUS", category: "Security & CCTV", specialty: "HD, IP & Guard+ Series", tier: "India's Trusted Brand" },
  { name: "DAHUA", category: "Security & CCTV", specialty: "Full-Color WizSense", tier: "Pro AI Optics" },
  { name: "TIANDY", category: "Security & CCTV", specialty: "Super Starlight Low-Light", tier: "Ultra Night Clarity" },
  { name: "HI-FOCUS", category: "Security & CCTV", specialty: "Cost-Effective HD/IP", tier: "Value Reliability" },
  { name: "PRAMA", category: "Security & CCTV", specialty: "Made-in-India Security", tier: "Enterprise & Govt Ready" },
  { name: "TP-LINK", category: "Networking", specialty: "Omada PoE & Deco Mesh", tier: "High-Speed Routing" },
  { name: "D-LINK", category: "Networking", specialty: "Cat6 Cabling & Switches", tier: "Structured Backbone" },
  { name: "TENDA", category: "Networking", specialty: "PoE Switches & Wireless", tier: "Smart Office Wi-Fi" },
  { name: "UNV", category: "Networking", specialty: "IP Video & PoE Gear", tier: "Uniview Precision" },
  { name: "TVT", category: "Networking", specialty: "Enterprise NVR & Switching", tier: "Long-Range Transmission" },
];

export interface IndustrySector {
  id: string;
  name: string;
  headline: string;
  summary: string;
  recommendedSetup: string[];
  typicalCameras: string;
}

export const TARGET_CUSTOMERS: IndustrySector[] = [
  {
    id: "residential",
    name: "Residential Buildings & Houses",
    headline: "Complete Peace of Mind for Your Family & Gate",
    summary:
      "Monitor main gates, parking areas, terraces, and perimeter walls with color night vision and a smart Video Door Phone linked to your smartphone.",
    recommendedSetup: [
      "4–8 Color Night Vision Bullet & Dome Cameras",
      "HD Video Door Phone with Gate Unlock",
      "Door & Window Intrusion Alarm Sensors",
      "Whole-Home Wi-Fi Mesh for Zero Dead Zones",
    ],
    typicalCameras: "4 to 8 Cameras",
  },
  {
    id: "commercial",
    name: "Commercial Buildings",
    headline: "Centralized Multi-Floor Surveillance & Access",
    summary:
      "Unified monitoring across lobbies, corridors, elevators, parking basements, and rooftops with structured fiber/Cat6 networking.",
    recommendedSetup: [
      "16–32+ IP Cameras on High-Capacity NVR",
      "Managed Gigabit PoE Rack Infrastructure",
      "Biometric / RFID Lobby Access Control",
      "Dedicated Security Desk Multi-Screen Display",
    ],
    typicalCameras: "16 to 32+ Cameras",
  },
  {
    id: "shops",
    name: "Shops & Retail Stores",
    headline: "Protect Cash Counters, Stock & Storefront 24/7",
    summary:
      "Crystal-clear audio-enabled cameras over billing desks, wide-angle aisle coverage, and magnetic shutter alarms for after-hours protection.",
    recommendedSetup: [
      "4K / 4MP Billing Counter Audio Camera",
      "Wide-Angle Indoor Domes for Aisles & Stockroom",
      "Rolling Shutter Sensor with Instant Phone Alert",
      "Live Mobile Playback from Anywhere",
    ],
    typicalCameras: "4 to 12 Cameras",
  },
  {
    id: "factories",
    name: "Factories & Industries",
    headline: "Rugged Perimeter, Loading Bay & Floor Monitoring",
    summary:
      "Long-range weatherproof IR/PTZ cameras, vehicle gate tracking, worker biometric attendance, and industrial-grade networking.",
    recommendedSetup: [
      "Long-Range 50m–100m Bullet & 360° PTZ Cameras",
      "IP67 Weatherproof & Surge-Protected Conduit Wiring",
      "Biometric Gate Attendance & Access Control",
      "Fiber-Optic Backbone Across Warehouses",
    ],
    typicalCameras: "16 to 64+ Cameras",
  },
  {
    id: "apartments",
    name: "Apartments",
    headline: "Smart Gated Community & Intercom Ecosystems",
    summary:
      "Keep every block, lift lobby, children's play area, and vehicle entry gate recorded with multi-flat Video Door Phone intercoms.",
    recommendedSetup: [
      "Entry/Exit Vehicle & Visitor Gate Cameras",
      "Multi-Apartment Video Door Phone System",
      "Basement Parking & Lift Lobby Domes",
      "Comprehensive Annual Maintenance (AMC)",
    ],
    typicalCameras: "12 to 32 Cameras",
  },
  {
    id: "offices",
    name: "Offices",
    headline: "Seamless Access Control, Wi-Fi & Workspace Security",
    summary:
      "Combine discreet ceiling domes with biometric employee attendance, server-room access locks, and high-speed structured LAN.",
    recommendedSetup: [
      "Sleek Indoor IP Domes with Two-Way Audio",
      "Biometric / RFID Attendance & Door Locks",
      "Cat6 Patch Panel & Enterprise Wi-Fi Access Points",
      "30-Day Encrypted NVR Recording Retention",
    ],
    typicalCameras: "4 to 16 Cameras",
  },
  {
    id: "education",
    name: "Educational Institutions",
    headline: "Safer Campuses, Classrooms, Corridors & Gates",
    summary:
      "Reliable campus-wide surveillance for schools, colleges, coaching centers, and hostels with centralized monitoring and reliable uptime.",
    recommendedSetup: [
      "Campus Perimeter, Gate & Bus Bay Cameras",
      "Corridor, Lab & Classroom Wide-Dynamic Domes",
      "Staff Biometric Access & Visitor Desk Checks",
      "Priority All-Time Support & Quarterly AMC",
    ],
    typicalCameras: "16 to 64+ Cameras",
  },
];

export const AMC_PLANS = [
  {
    name: "Preventive Care (Non-Comprehensive)",
    badge: "Labour & Tuning",
    priceHint: "Ideal for under-warranty systems",
    description:
      "Scheduled inspections and unlimited breakdown service calls to keep your cameras sharp, aligned, and recording reliably.",
    features: [
      "Quarterly Preventive Health Checkups",
      "Camera Lens Cleaning & Angle Re-Alignment",
      "DVR / NVR Storage & Recording Verification",
      "Mobile App Configuration & Firmware Updates",
      "All-Time Priority Callout Support",
    ],
    note: "Replacement parts (HDD, SMPS, cables, cameras) billed transparently as needed.",
    highlighted: false,
  },
  {
    name: "Zero-Downtime Shield (Comprehensive)",
    badge: "Labour + Parts + Standby",
    priceHint: "Best for Businesses, Factories & Apartments",
    description:
      "Complete end-to-end peace of mind with spare-part coverage, rapid technician dispatch, and standby hardware replacement.",
    features: [
      "Everything in Preventive Care AMC",
      "Free Repair / Replacement of Faulty SMPS, BNC & Cables",
      "Standby Camera / Recorder During Workshop Repairs",
      "Rapid Emergency Response Across Thanjavur",
      "Annual Full-System Network & Cable Audit",
    ],
    note: "Custom multi-device bundles available for CCTV + Biometric + Video Door Phones.",
    highlighted: true,
  },
];

export const FAQS = [
  {
    q: "Do you provide a free site survey before giving a quote?",
    a: "Yes! TECH EYES provides a 100% free site inspection across Thiruvaiyaru, Thanjavur, and surrounding areas. We check lighting, cable routes, and blind spots before recommending the right camera count and brand.",
  },
  {
    q: "Can I watch my CCTV cameras live on my mobile phone from anywhere?",
    a: "Absolutely. Every DVR/NVR system we install is configured on your Android or iPhone using official secure apps (Hik-Connect, gCMOB, DMSS, etc.)—no static IP required for standard mobile viewing.",
  },
  {
    q: "Which camera brands do you install and support?",
    a: "We supply and install genuine hardware from Hikvision, CP Plus, Dahua, Tiandy, Hi-Focus, and Prama, paired with TP-Link, D-Link, Tenda, UNV, TVT, and Prama networking equipment.",
  },
  {
    q: "What happens if there is a power cut or camera issue at night?",
    a: "We offer UPS/inverter power integration so your cameras keep recording during outages. Plus, our support line (99443 70705) operates All Time (24/7) for urgent troubleshooting.",
  },
  {
    q: "How many days of recording storage can I get?",
    a: "Depending on your camera count and hard disk size (1TB, 2TB, 4TB, 6TB+), we configure 7, 15, 30, or 60+ days of continuous or motion-triggered loop recording.",
  },
  {
    q: "Are Solar CCTV cameras available right now?",
    a: "Solar-related security services are currently marked as Coming Soon while we finalize field-tested packages. You can pre-register via WhatsApp on 99443 70705 for priority updates.",
  },
];
