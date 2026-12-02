export const services = [
  {
    slug: "security-services",
    fit: "For facilities looking for security manpower, surveillance support and supervision planned around their site requirements.",
    name: "Security Services",
    tagline: "Keeping Your People and Property Safe.",
    eyebrow: "SAFETY & PROTECTION",
    short:
      "Trained male and female security guards with regular supervision for offices, hospitals and other workplaces.",
    detail:
      "SATYA presents security manpower as a core part of its facility services. The brochure highlights male and female guards, 24×7 strict surveillance, reliable deployment and supervision tailored to site requirements.",
    icon: "shield",
    points: [
      "Trained male and female security guards",
      "24/7 security monitoring",
      "Security staff based on your site requirements",
      "Verified and responsible security personnel",
      "Regular staff checks and duty monitoring",
    ],
  },
  {
    slug: "housekeeping-services",
    fit: "For workplaces and facilities that need regular housekeeping support from trained, verified and uniformed staff.",
    name: "Housekeeping & Cleaning Services",
    tagline: "Clean Workplaces Make a Better Impression.",
    eyebrow: "CLEAN, EVERY DAY",
    short:
      "Housekeeping and commercial cleaning for neat workplaces, including floors, glass and everyday cleaning.",
    detail:
      "SATYA’s housekeeping offering focuses on clean, organised and hygienic environments, supported by trained staff, quality service assurance and professional presentation.",
    icon: "sparkles",
    points: [
      "Office Cleaning",
      "Washroom Cleaning",
      "Floor and Common Area Cleaning",
      "Glass and Surface Cleaning",
    ],
  },
  {
    slug: "gardening-landscaping",
    fit: "For sites with gardens or outdoor green spaces that need regular upkeep and plant care.",
    name: "Gardening & Landscaping Services",
    tagline: "Green Spaces Need Regular Care.",
    eyebrow: "GREENER ENVIRONMENTS",
    short: "Lawn care and regular garden maintenance to keep outdoor spaces green and beautiful.",
    detail: "Our team provides lawn care and regular garden maintenance to keep outdoor areas green and beautiful.",
    icon: "sprout",
    points: [
      "Garden Maintenance",
      "Plant Care",
      "Outdoor Area Cleaning",
      "Regular Garden Support",
    ],
  },
  {
    slug: "driver-services",
    fit: "For offices, businesses and organisations that need dependable drivers for everyday travel.",
    name: "Driver Services",
    tagline: "Safe Rides. Skilled Drivers.",
    eyebrow: "RELIABLE TRAVEL SUPPORT",
    short: "Trained drivers for daily travel, pick-ups and drop-offs at offices and businesses.",
    detail: "Trained drivers support daily travel, pick-ups, drop-offs and other driving needs for offices, businesses and organisations.",
    icon: "users",
    points: [
      "Office Drivers",
      "Staff Pick-Up and Drop",
      "Regular Transportation",
      "On-Demand Drivers",
    ],
  },
  {
    slug: "pantry-services",
    fit: "For offices that need a clean, organised pantry and daily refreshment support.",
    name: "Pantry Services",
    tagline: "A Clean and Well-Managed Pantry.",
    eyebrow: "OFFICE PANTRY SUPPORT",
    short: "Pantry staff prepare refreshments, organise supplies and keep office pantries clean.",
    detail: "Pantry staff handle daily pantry work, prepare tea and coffee, serve refreshments, organise pantry items and maintain a clean space.",
    icon: "sparkles",
    points: ["Tea and coffee preparation", "Refreshment service", "Pantry item organisation", "Pantry cleanliness"],
  },
  {
    slug: "gda-services",
    fit: "For hospitals and healthcare centres that need support with basic patient care and daily activities.",
    name: "General Duty Assistant (GDA) Services",
    tagline: "Helping Hands for Everyday Care.",
    eyebrow: "HEALTHCARE SUPPORT",
    short: "GDAs support basic patient care, mobility and personal hygiene in healthcare settings.",
    detail: "General Duty Assistants support basic patient care and daily activities, including patient movement and personal hygiene, in hospitals and healthcare centres.",
    icon: "heart",
    points: ["Basic patient care", "Assistance with patient movement", "Personal hygiene support", "Hospital and healthcare centre support"],
  },
  {
    slug: "patient-care-services",
    fit: "For hospitals and home care settings seeking compassionate help with personal care and daily activities.",
    name: "Patient Care Services",
    tagline: "Care and Support When It Matters Most.",
    eyebrow: "CARE WITH COMPASSION",
    short: "Patient care staff provide attentive support with daily needs, personal care and routine activities.",
    detail: "Patient care staff support patients with daily needs, personal care and routine activities to help them feel comfortable and cared for.",
    icon: "heart",
    points: [
      "Personal care",
      "Help with daily activities",
      "Medicine reminders",
      "Company and support",
      "Support for elderly and recovering patients",
    ],
  },
];
export const serviceImages: Record<(typeof services)[number]["slug"], string> = {
  "security-services": "/images/security.webp",
  "housekeeping-services": "/images/housekeeping-services.webp",
  "gardening-landscaping": "/images/Gardening&Landscaping.webp",
  "driver-services": "/images/uniforms-manpower.webp",
  "pantry-services": "/images/hospitality-staff.webp",
  "gda-services": "/images/patientcare.webp",
  "patient-care-services": "/images/patientcare.webp",
};
const removedGalleryImages = new Set([
  "002", "050", "049", "048", "047", "046", "040", "034", "032", "030",
  "029", "026", "023", "022", "021", "020", "018", "012", "007", "006",
]);
export const gallery = Array.from({ length: 50 }, (_, index) => index + 1)
  .filter((number) => !removedGalleryImages.has(String(number).padStart(3, "0")))
  .map((number) => `/gallery/${String(number).padStart(3, "0")}.webp`);
export const contact = {
  phone1: "8699475996",
  phone2: "9815088606",
  landline: "1724343826",
  email: "satyafacility19@gmail.com",
  address: "Plot No. 775, JLPL, Sector 82, Mohali, Punjab, India",
};
