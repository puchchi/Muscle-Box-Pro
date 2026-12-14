import { MACHINE_SPEC, dimensionsSpelled } from "../machine/spec";

export type OfficeSeoSection = {
  title: string;
  body: string;
  points?: readonly string[];
};

export type OfficeSeoPage = {
  slug: string;
  path: string;
  name: string;
  alias?: string;
  title: string;
  metaTitle?: string;
  description: string;
  intro: string;
  sections: readonly OfficeSeoSection[];
  faq: readonly { question: string; answer: string }[];
};

export const OFFICE_FACILITY_NOTES = [
  { title: "Ingredients", body: `${MACHINE_SPEC.canisters} canisters, each with its own motor` },
  { title: "Cups", body: `Automatic cup drop, ${MACHINE_SPEC.cupCapacity}-cup stack, ${MACHINE_SPEC.cupMl} ml servings` },
  { title: "Water", body: "20 L external bottle with a pump" },
  { title: "Cleaning and service", body: "Removable drip tray and a lockable door" },
  { title: "Airflow and lighting", body: "Ventilation fan and LED lighting" },
  { title: "Connectivity", body: MACHINE_SPEC.connectivity },
] as const;

export const OFFICE_FUNDING_OPTIONS = [
  { title: "Employer-sponsored", body: "Your organisation pays for the drinks." },
  { title: "Employer-subsidised", body: "Your organisation and employees share the cost." },
] as const;

export const OFFICE_SEO_CHANGED_ON = "2026-12-14";
export const OFFICE_SEO_HUB_PATH = "/protein-vending-machine-for-offices";
export const OFFICE_AVAILABILITY_NOTE = "Availability is confirmed for each workplace. An enquiry is not a booking.";

export const OFFICE_SEO_HUB: OfficeSeoPage = {
  slug: "offices",
  path: OFFICE_SEO_HUB_PATH,
  name: "Offices",
  title: "Protein vending machines for offices",
  description: "Explore protein shake vending machines for offices, coworking spaces and business parks. Compare workplace funding options and plan a site assessment.",
  intro: "An on-demand protein shake machine for your office, coworking space or business park. Here is what to know before you enquire.",
  sections: [
    {
      title: "How it works",
      body: "People pick a drink on the touchscreen. The machine makes it from sealed ingredients.",
      points: ["Choose a spot your team can reach easily", "Try the menu with your team first", "Payment is confirmed in your proposal"],
    },
    {
      title: "Who will use it",
      body: "Plan around who is on site, not total headcount.",
      points: ["Typical daily attendance", "One team, a building or a shared space", "Visitor access"],
    },
    {
      title: "For your facilities team",
      body: `The machine is ${dimensionsSpelled()}. We confirm clearances on site.`,
      points: ["Proposed spot, power and access route", "Site contact and building hours", "Who stocks, cleans and services it"],
    },
  ],
  faq: [
    { question: "Is this only for large offices?", answer: "No. Offices, coworking spaces and business parks can all enquire. We don't publish a minimum, so tell us your typical daily numbers." },
    { question: "Do the gym partnership terms apply?", answer: "No. Office pricing and arrangements are set out in your own proposal." },
    { question: "How do we start?", answer: "Fill in the office demo form with your location, daily attendance and funding preference." },
  ],
};

const INDIA_PAGE: OfficeSeoPage = {
  slug: "india",
  path: `${OFFICE_SEO_HUB_PATH}-india`,
  name: "India",
  title: "Protein vending machines for offices in India",
  metaTitle: "Office Protein Vending Machines in India",
  description: "Plan an office protein vending programme in India. Compare single-site and multi-office requirements and request a tailored proposal.",
  intro: "Planning for several offices? Start with each site, then build the programme.",
  sections: [
    {
      title: "One office or several?",
      body: "Each site can differ in attendance and access.",
      points: ["List each location with daily attendance", "Say who funds each one", "We check every site before agreeing a rollout"],
    },
    {
      title: "Who to involve",
      body: "Bring in HR, facilities and procurement.",
      points: ["Name one contact for the enquiry", "Share any approval steps", "Keep funding separate from final sign-off"],
    },
    {
      title: "Compare the whole offer",
      body: "Look beyond the drink price.",
      points: ["No deposit, and any machine charges", "What employees would pay", "Who stocks, cleans and services it"],
    },
    {
      title: "Make your first enquiry count",
      body: "The form takes one location. Add the rest in the note.",
      points: ["Use typical on-site attendance", "Pick sponsored, subsidised or Help us decide", "List other cities in the note"],
    },
  ],
  faq: [
    { question: "Are you available everywhere in India?", answer: "We confirm availability for each workplace. Share your city and site details." },
    { question: "Can one enquiry cover several cities?", answer: "Yes. Put the main location in the form and list the others in the note." },
    { question: "Can procurement review the proposal first?", answer: "Yes. Mention your approval steps when you enquire." },
  ],
};

type CityBrief = {
  slug: string;
  name: string;
  alias?: string;
  intro: string;
  sections: readonly OfficeSeoSection[];
  question: string;
  answer: string;
};

const CITY_BRIEFS: readonly CityBrief[] = [
  {
    slug: "delhi", name: "Delhi",
    intro: "Planning an office in Delhi? Start with your building and who will use the machine.",
    sections: [
      { title: "Delhi or the wider NCR?", body: "List any Gurgaon or Noida sites separately.", points: ["Full address and a contact for each building", "Daily attendance for each site"] },
      { title: "Building access", body: "Visitor and delivery rules matter as much as the area.", points: ["Who controls the proposed space", "Allowed delivery and service hours"] },
    ],
    question: "Does a Delhi enquiry cover Gurgaon or Noida?",
    answer: "No. Include each site and we assess them separately.",
  },
  {
    slug: "bangalore", name: "Bangalore", alias: "Bengaluru",
    intro: "Planning an office in Bangalore? Get hybrid attendance right first.",
    sections: [
      { title: "A weekly picture", body: "Share a typical day and your busiest day.", points: ["Typical daily attendance", "Office days for each team"] },
      { title: "Campus or coworking?", body: "Say who will be allowed to use the machine.", points: ["Employees, members or tenants", "Permission for shared areas"] },
    ],
    question: "Can we enquire with hybrid attendance?",
    answer: "Yes. Describe the weekly pattern in the note.",
  },
  {
    slug: "gurgaon", name: "Gurgaon", alias: "Gurugram",
    intro: "Planning an office in Gurgaon? Decide if it is an employer benefit or a shared building amenity.",
    sections: [
      { title: "Who controls the space?", body: "A lobby may need the property manager's approval.", points: ["The employer, tenant or building operator", "Who approves the placement"] },
      { title: "Who pays, who uses", body: "A company budget and a building amenity are different conversations.", points: ["Typical daily attendance", "A site contact for service access"] },
    ],
    question: "Can a building operator in Gurugram enquire?",
    answer: "Yes. Say which tenants it would serve and who funds it.",
  },
  {
    slug: "mumbai", name: "Mumbai",
    intro: "Planning an office in Mumbai? Space and building access usually decide everything.",
    sections: [
      { title: "Check the space", body: `The machine is ${dimensionsSpelled()}. We confirm clearances on site.`, points: ["Room around the machine", "The route through doors and lifts"] },
      { title: "Building rules", body: "Delivery and service windows can be tight.", points: ["A building manager contact", "Vendor approval steps"] },
    ],
    question: "Will it fit a smaller Mumbai office?",
    answer: "Share the proposed spot and we will check the fit.",
  },
  {
    slug: "chennai", name: "Chennai",
    intro: "Planning an office or campus in Chennai? Say which building and shifts it would serve.",
    sections: [
      { title: "Which building?", body: "A floor, an office or a campus can each need a different plan.", points: ["Daily attendance for the people who would use it", "A local facilities contact"] },
      { title: "Working hours", body: "Tell us if teams work in shifts.", points: ["Operating hours and shifts", "Vendor or procurement requirements"] },
    ],
    question: "Can we cover a campus with several buildings?",
    answer: "Yes. List the buildings and daily attendance in the note.",
  },
  {
    slug: "hyderabad", name: "Hyderabad",
    intro: "Planning an office in Hyderabad? Decide if it serves one employer or a shared park.",
    sections: [
      { title: "Shared or private space?", body: "Say who can approve the spot.", points: ["The employer or the building owner", "Who will use the machine"] },
      { title: "Funding and access", body: "The funder may not control the site.", points: ["The sponsor and the facilities team", "Typical daily attendance"] },
    ],
    question: "Can a business park serve several tenants?",
    answer: "You can enquire. Tell us who would use it and who would fund it.",
  },
  {
    slug: "noida", name: "Noida",
    intro: "Planning an office in Noida? Include the sector, building and who will use the machine.",
    sections: [
      { title: "Give the building", body: "A sector name alone is not enough.", points: ["Full address and a contact", "Greater Noida? List it separately"] },
      { title: "Tenants and approvals", body: "In a managed park, the property manager may need to approve.", points: ["The sponsor and a property contact", "Working hours and delivery rules"] },
    ],
    question: "Does a Noida enquiry cover Greater Noida or the NCR?",
    answer: "No. List each site so we can assess it.",
  },
  {
    slug: "pune", name: "Pune",
    intro: "Planning an office in Pune? Start with the people who attend that site.",
    sections: [
      { title: "Site, not company size", body: "Share daily attendance for the machine's location.", points: ["Hybrid pattern in the note", "Other sites listed separately"] },
      { title: "Start small", body: "Begin with one office and discuss more later.", points: ["A contact for each site", "Funding approval and vendor needs"] },
    ],
    question: "Can we start with one Pune office?",
    answer: "Yes. Mention the wider plan in the note. Each site is reviewed separately.",
  },
];

export const OFFICE_CITY_PAGES: readonly OfficeSeoPage[] = CITY_BRIEFS.map((city) => ({
  slug: city.slug,
  path: `${OFFICE_SEO_HUB_PATH}-${city.slug}`,
  name: city.name,
  alias: city.alias,
  title: `Protein vending machines for offices in ${city.name}`,
  metaTitle: `Office Protein Vending Machines in ${city.name}`,
  description: `Enquire about a protein shake vending machine for your office in ${city.name}${city.alias ? ` (${city.alias})` : ""}. Review funding, site requirements and a tailored proposal.`,
  intro: city.intro,
  sections: city.sections,
  faq: [
    { question: city.question, answer: city.answer },
    { question: `Is installation confirmed for our office in ${city.name}?`, answer: `${OFFICE_AVAILABILITY_NOTE} We assess each site first.` },
    { question: `What should we include in a ${city.name} enquiry?`, answer: "Your organisation, location, daily attendance and funding preference. Add building details in the note." },
  ],
}));

export const OFFICE_MARKET_PAGES: readonly OfficeSeoPage[] = [INDIA_PAGE, ...OFFICE_CITY_PAGES];
export const OFFICE_SEO_PAGES: readonly OfficeSeoPage[] = [OFFICE_SEO_HUB, ...OFFICE_MARKET_PAGES];

export function officeSeoPage(slug: string): OfficeSeoPage | undefined {
  return OFFICE_MARKET_PAGES.find((page) => page.slug === slug);
}
