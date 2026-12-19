export const contact = {
  company: "EISA Lifts Pvt. Ltd.",
  address: ["Plot 00, Industrial Area", "City, State 000000", "India"],
  phones: [
    { label: "+91 120 454 2470", href: "tel:+911204542470" },
    { label: "+91 120 454 2480", href: "tel:+911204542480" },
  ],
  fax: "+91 120 428 2822",
  email: "sales@eisalifts.com",
};

export type Floor = { id: string; floor: string; label: string };

/** Each landing-page section is a "floor" for the header's lift indicator. */
export const floors: Floor[] = [
  { id: "top", floor: "G", label: "Lobby" },
  { id: "about", floor: "1", label: "About" },
  { id: "lifts", floor: "2", label: "Our lifts" },
  { id: "why-eisa", floor: "3", label: "Why EISA" },
  { id: "technology", floor: "4", label: "Technology" },
  { id: "quality", floor: "5", label: "Quality" },
  { id: "services", floor: "6", label: "Services" },
  { id: "faq", floor: "7", label: "FAQ" },
  { id: "enquiry", floor: "8", label: "Enquiry" },
];

export const products = [
  {
    slug: "passenger",
    name: "Passenger lifts",
    text: "For offices, malls and apartment blocks that move people from floor to floor all day.",
    image: "/img/passenger.jpg",
    alt: "Lobby with two stainless steel lift doors and a reception desk",
  },
  {
    slug: "high-rise",
    name: "High-rise and high-speed lifts",
    text: "Fast, high-traffic lifts for tall buildings, with machine-room or gearless drives.",
    image: "/img/highrise.jpg",
    alt: "A tall tower lit up at night above a city",
  },
  {
    slug: "mrl",
    name: "Machine room less (MRL) lifts",
    text: "Gearless machines inside the shaft. No machine room to build, and lower energy use.",
    image: "/img/mrl.jpg",
    alt: "Stainless steel lift doors set into wood panelling",
  },
  {
    slug: "home",
    name: "Home lifts",
    text: "Economy to luxury home lifts in glass, steel or panel finishes, also available without a machine room.",
    image: "/img/home.jpg",
    alt: "A modern two-storey house at dusk",
  },
  {
    slug: "capsule",
    name: "Capsule and scenic lifts",
    text: "Glass-walled cars for atriums and facades, where the ride is part of the view.",
    image: "/img/capsule.jpg",
    alt: "Two gold capsule lifts on the face of an atrium",
  },
  {
    slug: "hospital",
    name: "Hospital bed lifts",
    text: "Frequency-converter control for a smooth stop, so patients reach their floor without a jolt.",
    image: "/img/hospital.jpg",
    alt: "Medical staff moving a patient on a trolley down a hospital corridor",
  },
  {
    slug: "goods",
    name: "Goods and industrial lifts",
    text: "Multi-ton capacity with wide automatic doors, up to service lifts inside nuclear reactor buildings.",
    image: "/img/goods.jpg",
    alt: "A large empty warehouse floor under rows of lights",
  },
  {
    slug: "dumbwaiter",
    name: "Dumbwaiters",
    text: "Compact kitchen and service lifts for hotels, restaurants and hospitals.",
    image: "/img/dumbwaiter.jpg",
    alt: "Two small service lift doors set in a white wall",
  },
];

export const advantages = [
  {
    title: "Safety parts made in-house",
    text: "We manufacture every safety-critical component ourselves, to IS specifications and, where asked, EN81. That is why RITES Limited and the Nuclear Power Corporation work with us.",
  },
  {
    title: "Raw material from named mills",
    text: "Mild steel from Tata, SAIL and Vizag only. Stainless steel direct from Jindal Stainless. Siemens switchgear. Ask your representative for the full material list.",
  },
  {
    title: "Built for Indian conditions",
    text: "Long-life lifts with a high mean time between failures, made for heat, dust and unsteady power. We do not build low-cost lifts that keep breaking down.",
  },
  {
    title: "Features at no extra cost",
    text: "Single-wire technology and our own production let us include floor displays, arrival chimes and status messages as standard.",
  },
  {
    title: "Trained service teams",
    text: "Our technicians are trained and equipped to reach any EISA breakdown quickly. Our R&D team then investigates each fault so it does not happen again.",
  },
  {
    title: "Customer first, start to finish",
    text: "From your first enquiry through order and installation to after-sales service, one team works to understand what your building needs.",
  },
];

export const technologies = [
  {
    title: "Single-wire serial technology",
    text: "Cuts the lift's wiring and connections by up to 80%, which means fewer faults and faster troubleshooting. We export this system worldwide.",
  },
  {
    title: "Standby mode",
    text: "When the lift is idle, car lighting, ventilation and indicators switch off, and the controller sleeps until the next call.",
  },
  {
    title: "VVVF control",
    text: "A dedicated variable-voltage, variable-frequency lift drive saves energy and runs with a power factor close to 1.",
  },
];

export const displayMessages = [
  "DOOR OPENING",
  "LIFT MOVING",
  "DOOR BLOCKED",
  "EMERGENCY STOP",
  "ARRIVED",
];

export const services = [
  {
    title: "New installation",
    text: "Survey, design, manufacture and installation for new buildings of any height.",
  },
  {
    title: "Lift modernisation",
    text: "Replace the controller, drive, doors or car of an existing lift, of any make.",
  },
  {
    title: "Maintenance and AMC",
    text: "Scheduled service visits under an annual maintenance contract.",
  },
  {
    title: "Breakdown repair",
    text: "Trained technicians with the parts they need, and fast response to calls.",
  },
];

export const faqs = [
  {
    q: "Which types of lift does EISA make?",
    a: "Passenger lifts, high-rise and high-speed lifts, machine room less (MRL) lifts, home lifts, capsule and scenic lifts, hospital bed lifts, goods and industrial lifts, and dumbwaiters.",
  },
  {
    q: "Can you modernise a lift that another company installed?",
    a: "Yes. We modernise existing lifts, including controllers, drives, doors and cars, so an older lift runs with our current technology.",
  },
  {
    q: "Which safety standards do your lifts follow?",
    a: "Every lift follows the relevant IS specifications. Where a project asks for it, we also build to the European EN81 safety standard.",
  },
  {
    q: "How do your lifts save energy?",
    a: "A VVVF drive matches motor power to the load, standby mode switches off car lighting and fans when the lift is idle, and single-wire serial technology removes most of the wiring.",
  },
  {
    q: "Do I need a machine room?",
    a: "Not with an MRL lift. The gearless machine sits inside the shaft, which saves building space. We also make conventional machine-room lifts.",
  },
  {
    q: "Where are you based?",
    a: "Our corporate office is at Plot 00, Industrial Area, City, State. Call +91 120 454 2470 or email sales@eisalifts.com to reach your nearest representative.",
  },
];

export const nav = {
  products: products.map((p) => ({ label: p.name, href: `#lift-${p.slug}` })),
  services: services.map((s) => ({ label: s.title, href: `#services` })),
};

/**
 * PLACEHOLDER CLIENT LOGOS. These are Max Goods Lift's published clients, used only so the
 * layout can be reviewed. They are NOT EISA's clients: replace them with EISA's real client
 * logos (and names) before this site goes live.
 */
export const clients = [
  { name: "Hyundai", logo: "/clients/hyundai.webp" },
  { name: "Nippo", logo: "/clients/nippo.webp" },
  { name: "Blinkit", logo: "/clients/blinkit.webp" },
  { name: "Sangam Suitings", logo: "/clients/sangam.webp" },
  { name: "Cobb", logo: "/clients/cobb.webp" },
  { name: "Camlin", logo: "/clients/camlin.webp" },
  { name: "Blue Dart", logo: "/clients/bluedart.webp" },
  { name: "DHL", logo: "/clients/dhl.webp" },
  { name: "Sapphire", logo: "/clients/sapphire.webp" },
  { name: "Akshardham Temple", logo: "/clients/akshardham.webp" },
  { name: "Cipla", logo: "/clients/cipla.webp" },
  { name: "Liberty", logo: "/clients/liberty.webp" },
  { name: "JBM Group", logo: "/clients/jbm.webp" },
  { name: "Crompton", logo: "/clients/crompton.webp" },
  { name: "Avon", logo: "/clients/avon.webp" },
  { name: "Dispo Van", logo: "/clients/dispovan.webp" },
  { name: "Tops", logo: "/clients/tops.webp" },
  { name: "Funfoods", logo: "/clients/funfoods.webp" },
];
