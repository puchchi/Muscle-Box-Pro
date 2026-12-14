import { MACHINE_SPEC, dimensionsCm, dimensionsSpelled } from "../machine/spec";
import { OFFICE_PAGES_CHANGED_ON } from "./pages";

export type OfficeSeoSection = {
  title: string;
  body: string;
  points?: readonly string[];
};

export type OfficeLocalGuide = {
  title: string;
  setup: string;
  areas: readonly { name: string; note: string }[];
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
  answer: { question: string; text: string };
  local?: OfficeLocalGuide;
  sections: readonly OfficeSeoSection[];
  faq: readonly { question: string; answer: string }[];
};

export const OFFICE_FACILITY_NOTES = [
  { title: "Water", body: "20 L external bottle with a pump" },
  { title: "Cleaning and service", body: "Removable drip tray and a lockable door" },
  { title: "Airflow and lighting", body: "Ventilation fan and LED lighting" },
  { title: "Connectivity", body: MACHINE_SPEC.connectivity },
] as const;

export const OFFICE_SPEC_ROWS: readonly (readonly [label: string, value: string])[] = [
  ["Model", MACHINE_SPEC.model],
  ["Size (W x D x H)", `${dimensionsCm()} cm`],
  ["Touchscreen", `${MACHINE_SPEC.displayInches}-inch`],
  ["Ingredient canisters", String(MACHINE_SPEC.canisters)],
  ["Serving size", `${MACHINE_SPEC.cupMl} ml`],
  ["Cups in the stack", String(MACHINE_SPEC.cupCapacity)],
  ...OFFICE_FACILITY_NOTES.map((note) => [note.title, note.body] as const),
];

export const OFFICE_FUNDING_OPTIONS = [
  { title: "Employer-sponsored", body: "Your organisation pays for the drinks." },
  { title: "Employer-subsidised", body: "Your organisation and employees share the cost." },
] as const;

export const OFFICE_SEO_CHANGED_ON = OFFICE_PAGES_CHANGED_ON;
export const OFFICE_SEO_HUB_PATH = "/protein-vending-machine-for-offices";
export const OFFICE_AVAILABILITY_NOTE = "Availability is confirmed for each workplace. An enquiry is not a booking.";
export const OFFICE_AREAS_NOTE = "Well-known office areas, not a list of where we operate. We confirm availability for each site.";

const ANSWER_WHAT = "a machine in a workplace where people pick a protein drink on a touchscreen and the machine makes it from sealed ingredients.";
const ANSWER_MACHINE = `The ${MACHINE_SPEC.model} measures ${dimensionsSpelled()}. It has a ${MACHINE_SPEC.displayInches}-inch touchscreen, ${MACHINE_SPEC.canisters} ingredient canisters and ${MACHINE_SPEC.cupMl} ml cups.`;
const ANSWER_CLOSE = `${OFFICE_AVAILABILITY_NOTE} Pricing and arrangements are agreed in your proposal.`;

export const OFFICE_SEO_HUB: OfficeSeoPage = {
  slug: "offices",
  path: OFFICE_SEO_HUB_PATH,
  name: "Offices",
  title: "Protein vending machines for offices",
  description: "Explore protein shake vending machines for offices, coworking spaces and business parks. Compare workplace funding options and plan a site assessment.",
  intro: "A protein vending machine for offices, coworking spaces and business parks: an on-demand protein break for your team. Here is what to know before you enquire.",
  answer: {
    question: "What is an office protein vending machine?",
    text: `An office protein vending machine is ${ANSWER_WHAT} ${ANSWER_MACHINE} Offices, coworking spaces and business parks can enquire. Your organisation can sponsor the drinks or share the cost with employees, and who stocks, cleans and services the machine is agreed in your proposal before installation. Plan around daily attendance, the spot for the machine and where the 20 L water bottle will sit. ${ANSWER_CLOSE} Share your location, daily attendance and funding preference in the office demo form to start.`,
  },
  sections: [
    {
      title: "How it works",
      body: "People pick a drink on the touchscreen. The machine makes it from sealed ingredients.",
      points: ["Choose a spot your team can reach easily", "Try the menu with your team first", "Plan where the 20 L water bottle will sit", "Payment is confirmed in your proposal"],
    },
    {
      title: "Who will use it",
      body: "Plan around who is on site, not total headcount.",
      points: ["Typical daily attendance", "One team, a building or a shared space", "Shifts or hybrid days that change the numbers", "Visitor access"],
    },
    {
      title: "For your facilities team",
      body: `The machine is ${dimensionsSpelled()}. We confirm clearances on site.`,
      points: ["Proposed spot, power and access route", "Site contact and building hours", "Building rules for deliveries and lifts", "Who stocks, cleans and services it"],
    },
  ],
  faq: [
    { question: "Can an office have a protein shake vending machine?", answer: "Yes. Offices, coworking spaces and business parks can enquire. Availability is confirmed for each workplace." },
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
  intro: "Planning an office protein vending machine rollout across several offices? Start with each site, then build the programme.",
  answer: {
    question: "What is an office protein vending machine in India?",
    text: `A protein vending machine for offices in India is ${ANSWER_WHAT} ${ANSWER_MACHINE} Companies with several offices can enquire about each location. Each site is assessed on its own for daily attendance, building access and funding, so list every site with its city and a contact. Your organisation can sponsor the drinks or share the cost with employees. ${ANSWER_CLOSE} Use the office demo form for the first location and list the others in the note.`,
  },
  sections: [
    {
      title: "One office or several?",
      body: "Each site can differ in attendance and access.",
      points: ["List each location with daily attendance", "Group sites by city before you enquire", "Say who funds each one", "We check every site before agreeing a rollout"],
    },
    {
      title: "Who to involve",
      body: "Bring in HR, facilities and procurement.",
      points: ["Name one contact for the enquiry", "Share any approval steps", "Ask who signs off on vendors", "Keep funding separate from final sign-off"],
    },
    {
      title: "Compare the whole offer",
      body: "Look beyond the drink price.",
      points: ["No deposit, and any machine charges", "What employees would pay", "Ask whether terms differ between sites", "Who stocks, cleans and services it"],
    },
    {
      title: "Make your first enquiry count",
      body: "The form takes one location. Add the rest in the note.",
      points: ["Use typical on-site attendance", "Pick sponsored, subsidised or Help us decide", "Add each site's building name and a contact", "List other cities in the note"],
    },
  ],
  faq: [
    { question: "Is there an office protein vending machine for businesses with sites across India?", answer: "Enquire about the sites you have in mind. Availability is confirmed for each workplace, so each site is assessed on its own." },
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
  local: OfficeLocalGuide;
  sections: readonly OfficeSeoSection[];
  faq: readonly { question: string; answer: string }[];
};

const CITY_BRIEFS: readonly CityBrief[] = [
  {
    slug: "delhi", name: "Delhi",
    intro: "Planning a protein vending machine for your office in Delhi? Start with your building and who will use the machine.",
    local: {
      title: "How offices work in Delhi",
      setup: "Delhi workplaces range from older multi-tenant commercial buildings to newer managed office towers. Delhi is its own territory, so Gurgaon in Haryana and Noida in Uttar Pradesh are separate sites for us, even though people often group them together as the NCR. Lifts and goods entrances in older buildings can be shared between tenants, and some commercial buildings allow deliveries only at set hours. Tell us the building name, the floor and who manages the premises, since a Connaught Place tower and an Okhla estate can have very different access arrangements.",
      areas: [
        { name: "Connaught Place", note: "Central Delhi's historic commercial and business district" },
        { name: "Nehru Place", note: "A long-established hub for IT and commercial offices" },
        { name: "Aerocity", note: "Offices and hotels beside the airport" },
        { name: "Saket", note: "A district centre that mixes offices and retail" },
        { name: "Jasola", note: "A commercial and office district in South East Delhi" },
        { name: "Okhla", note: "An industrial estate with business premises" },
      ],
    },
    sections: [
      { title: "Delhi or the wider NCR?", body: "List any Gurgaon or Noida sites separately.", points: ["Full address and a contact for each building", "Daily attendance for each site"] },
      { title: "Building access", body: "Visitor and delivery rules matter as much as the area.", points: ["Who controls the proposed space", "Allowed delivery and service hours"] },
      { title: "Older and shared buildings", body: "Check the lift and the shared-floor rules early.", points: ["Which floor and which corridor", "Who manages the building"] },
      { title: "Access and security", body: "Many buildings log visitors and vendors at the gate.", points: ["How vendors and service staff are cleared", "Whether lifts or goods entrances are shared"] },
    ],
    faq: [
      { question: "Does a Delhi enquiry cover Gurgaon or Noida?", answer: "No. They are in different states from Delhi, so include each site and we assess them separately." },
      { question: "Can an office in an older building enquire?", answer: "Yes. Tell us the floor, the lift access and who manages the building. We check the fit before agreeing anything." },
      { question: "Does the area matter, such as Connaught Place?", answer: "The building matters more than the area. Share the address and we assess that site." },
      { question: "Is installation confirmed for an office in Delhi?", answer: "Not until we assess the site. That applies to a Connaught Place tower, a Nehru Place floor or anywhere else in Delhi." },
      { question: "What should a Delhi enquiry include?", answer: "The building name and floor, daily attendance and your funding preference. Add any Gurgaon or Noida sites in the note." },
      { question: "Can several offices in one Delhi building enquire together?", answer: "Yes. Tell us which floors and companies are involved. If the spot is a shared floor, the building may need to agree." },
      { question: "Can a coworking space in Delhi enquire?", answer: "Yes. Say whether the operator or its members would fund the drinks, and who controls the lounge or pantry." },
    ],
  },
  {
    slug: "bangalore", name: "Bangalore", alias: "Bengaluru",
    intro: "Planning a protein vending machine for your office in Bangalore? Get hybrid attendance right first.",
    local: {
      title: "How offices work in Bangalore",
      setup: "Many Bangalore workplaces sit inside tech parks or campuses, each with its own facilities team and security. Hybrid schedules can change the number of people on site a lot from one day to the next, so the busiest day and a typical day are both worth stating. Tech parks tend to have controlled entry gates, so vendors may need to register before a delivery or service visit. Say whether your office is in Whitefield, along the Outer Ring Road or in Electronic City, and name the tech park or building with its facilities contact, because each park runs its own entry and delivery rules.",
      areas: [
        { name: "Whitefield", note: "East Bengaluru's IT corridor, home to International Tech Park" },
        { name: "Outer Ring Road", note: "A long corridor of tech parks from Marathahalli to Bellandur" },
        { name: "Electronic City", note: "A large IT hub in South Bengaluru" },
        { name: "Hebbal", note: "North Bengaluru, near Manyata Embassy Business Park" },
        { name: "MG Road (Bengaluru)", note: "The central business district" },
        { name: "Koramangala", note: "A mix of offices, startups and retail in the south east" },
      ],
    },
    sections: [
      { title: "A weekly picture", body: "Share a typical day and your busiest day.", points: ["Typical daily attendance", "Office days for each team"] },
      { title: "Campus or coworking?", body: "Say who will be allowed to use the machine.", points: ["Employees, members or tenants", "Permission for shared areas"] },
      { title: "Inside a tech park", body: "The park may need to approve the spot.", points: ["Name the park and the building", "Entry rules for service visits"] },
      { title: "Pantries and food courts", body: "Some parks have common eating areas that could suit a machine.", points: ["Whether the park runs the common areas", "Who signs off new equipment"] },
    ],
    faq: [
      { question: "Can we enquire with hybrid attendance?", answer: "Yes. Describe the weekly pattern in the note so we can judge typical use." },
      { question: "Can an office inside a tech park enquire?", answer: "Yes. Give the park and building name, because the park's management may also need to agree to the spot." },
      { question: "Is Bangalore the same as Bengaluru?", answer: "Yes. It is one city with two spellings, so a site under either name is treated the same way." },
      { question: "Is installation confirmed for an office in Bangalore?", answer: "Not until we assess the site, whether it is in Whitefield, on the Outer Ring Road or in Electronic City." },
      { question: "What should a Bangalore enquiry include?", answer: "The park and building name, attendance on a typical and a busiest day, and your funding preference." },
      { question: "Can several teams in one tech park share a machine?", answer: "Possibly. Say which companies or floors would use it and who would fund it, and we assess whether one spot can work." },
      { question: "Can a startup in a small Bangalore office enquire?", answer: "Yes. There is no published minimum, so give your typical daily numbers and the building details, and we assess the fit." },
    ],
  },
  {
    slug: "gurgaon", name: "Gurgaon", alias: "Gurugram",
    intro: "Planning a protein vending machine for your office in Gurgaon? Decide if it is an employer benefit or a shared building amenity. We are currently running a trial with a corporate customer in Gurgaon.",
    local: {
      title: "How offices work in Gurgaon",
      setup: "Gurgaon is in Haryana, not Delhi. Offices here include managed towers and business parks, where the property manager usually controls lobbies and other common areas, so the tenant and the building both matter. Towers often have separate entrances for visitors and for vendors, so the route for service visits is worth checking early. Name the tower or business park, the floor and a contact at the property manager, because approval for a machine in a lobby or common area usually sits with the building. Cyber City, Golf Course Road and Udyog Vihar are separate business areas with different kinds of premises, so say which one your office is in.",
      areas: [
        { name: "Cyber City", note: "A large business district of corporate towers" },
        { name: "Golf Course Road", note: "Offices and commercial towers along a major road" },
        { name: "Golf Course Extension Road", note: "A newer commercial stretch beyond Golf Course Road" },
        { name: "Udyog Vihar", note: "An established industrial and office area" },
        { name: "MG Road (Gurgaon)", note: "Commercial buildings and malls on the Delhi side" },
        { name: "Sohna Road", note: "A commercial corridor south of the city centre" },
      ],
    },
    sections: [
      { title: "Who controls the space?", body: "A lobby may need the property manager's approval.", points: ["The employer, tenant or building operator", "Who approves the placement"] },
      { title: "Who pays, who uses", body: "A company budget and a building amenity are different conversations.", points: ["Typical daily attendance", "A site contact for service access"] },
      { title: "Managed towers and parks", body: "Service rules are often set by the building.", points: ["Vendor registration steps", "Service entry and loading hours"] },
      { title: "Towers with several tenants", body: "One machine may need to serve more than one company.", points: ["Which tenants would use it", "Who handles the shared cost"] },
    ],
    faq: [
      { question: "Can a building operator in Gurugram enquire?", answer: "Yes. Say which tenants it would serve and who funds it." },
      { question: "Do you already work with offices in Gurgaon?", answer: "We are currently running a trial with a corporate customer in Gurgaon. It is a trial, not a rollout, so we still assess each new site before agreeing anything." },
      { question: "Is Gurgaon the same as Gurugram?", answer: "Yes. It is one city with two names, so an enquiry under either is handled the same way." },
      { question: "Does a Delhi enquiry cover Gurgaon?", answer: "No. Gurgaon is in Haryana, so send the Gurgaon site as its own enquiry and we assess it separately." },
      { question: "Is installation confirmed for an office in Gurgaon?", answer: "Not until we assess the site, whether it is in Cyber City, on Golf Course Road or in Udyog Vihar." },
      { question: "What should a Gurgaon enquiry include?", answer: "The tower or park name, who manages it, daily attendance and your funding preference." },
      { question: "Does a Cyber City or Golf Course Road address change anything?", answer: "Not by itself. The tower, its manager and its access rules matter more than the road, so share the building name." },
      { question: "Can a business centre in Gurgaon enquire?", answer: "Yes. Tell us who runs the centre, how many people use it on a typical day and whether tenants or the operator would pay." },
    ],
  },
  {
    slug: "mumbai", name: "Mumbai",
    intro: "Planning a protein vending machine for your office in Mumbai? Space and building access usually decide everything.",
    local: {
      title: "How offices work in Mumbai",
      setup: "Mumbai offices are often in high-rise towers where space is tight, so lifts, loading areas and building rules shape what can be installed. If the spot is in a common area, the property manager may need to agree. Some towers restrict goods lifts to set hours, so delivery and service visits may need a booked time. Name the tower or park, the floor and a contact at the property manager. Bandra Kurla Complex, Lower Parel, Andheri East and Navi Mumbai are separate business areas, so say which one your office is in, and whether the machine would sit on a tenant floor or in a shared area.",
      areas: [
        { name: "Bandra Kurla Complex", note: "A planned business district in the suburbs" },
        { name: "Lower Parel and Worli", note: "Former mill land turned into offices and towers" },
        { name: "Nariman Point and Fort", note: "South Mumbai's traditional business district" },
        { name: "Andheri East", note: "Offices near the airport, including MIDC and SEEPZ" },
        { name: "Powai", note: "Offices beside a large residential township" },
        { name: "Navi Mumbai and Thane", note: "Business parks outside the city proper" },
      ],
    },
    sections: [
      { title: "Check the space", body: `The machine is ${dimensionsSpelled()}. We confirm clearances on site.`, points: ["Room around the machine", "The route through doors and lifts"] },
      { title: "Building rules", body: "Delivery and service windows can be tight.", points: ["A building manager contact", "Vendor approval steps"] },
      { title: "Getting it in the door", body: "A machine this size needs a clear route.", points: ["Lift size and door widths", "Loading hours and the route to the floor"] },
      { title: "Peak times", body: "Lunch and tea breaks can bunch up demand.", points: ["When most people are on site", "Where a queue could form"] },
    ],
    faq: [
      { question: "Will it fit a smaller Mumbai office?", answer: "Share the proposed spot and we will check the fit, including the route in from the lift." },
      { question: "Do we need the building's approval?", answer: "If the spot is in a shared area, the property manager may need to agree. Tell us who to speak to." },
      { question: "Can an office in Navi Mumbai or Thane enquire?", answer: "Yes. List the exact address, because each site is assessed on its own." },
      { question: "Is installation confirmed for an office in Mumbai?", answer: "Not until we assess the site, whether it is in BKC, Lower Parel or Andheri East." },
      { question: "What should a Mumbai enquiry include?", answer: "The tower name and floor, attendance, lift access and your funding preference." },
      { question: "Can an office on a high floor enquire?", answer: "Yes. Tell us which floor and whether a goods lift is available, since the route up matters as much as the space." },
      { question: "Can we place it near a pantry in Mumbai?", answer: "That is often a good spot. Tell us where the pantry is, how far it is from the lift and whether water and power are close by." },
    ],
  },
  {
    slug: "chennai", name: "Chennai",
    intro: "Planning a protein vending machine for your office or campus in Chennai? Say which building and shifts it would serve.",
    local: {
      title: "How offices work in Chennai",
      setup: "Chennai has large campuses and IT parks along its southern coast road, alongside older central business areas. Teams on a campus may work in shifts, so numbers and busy times can differ by floor and by hour. Campus entry is often controlled by the park, so vendor access and service hours are worth settling early. OMR, Taramani and Guindy are separate business areas, so name the building or park rather than only the road. Share the floor, the nearest entry gate and a contact at the park or building, so we can plan the route for deliveries and service visits.",
      areas: [
        { name: "Old Mahabalipuram Road", note: "The IT Expressway, lined with tech parks" },
        { name: "Taramani", note: "Home to TIDEL Park" },
        { name: "Siruseri", note: "Site of the SIPCOT IT Park" },
        { name: "Guindy", note: "Offices beside an industrial estate" },
        { name: "Ambattur", note: "An industrial estate with business premises" },
        { name: "Anna Salai and Nungambakkam", note: "Central business and commercial areas" },
      ],
    },
    sections: [
      { title: "Which building?", body: "A floor, an office or a campus can each need a different plan.", points: ["Daily attendance for the people who would use it", "A local facilities contact"] },
      { title: "Working hours", body: "Tell us if teams work in shifts.", points: ["Operating hours and shifts", "Vendor or procurement requirements"] },
      { title: "Campuses and IT parks", body: "Entry is often controlled by the park.", points: ["The park and building name", "Security and service entry rules"] },
      { title: "Peak times across shifts", body: "Each shift can have its own rush.", points: ["Shift start and end times", "Where people already gather on a break"] },
    ],
    faq: [
      { question: "Can we cover a campus with several buildings?", answer: "Yes. List the buildings and daily attendance in the note." },
      { question: "Does a shift-based team change the enquiry?", answer: "Yes, so say so. Share shift times and typical numbers for each shift." },
      { question: "Can an office on OMR enquire?", answer: "Yes. Share the exact address and the park name, since each park has its own access rules." },
      { question: "Is installation confirmed for an office in Chennai?", answer: "Not until we assess the site, whether it is on OMR, in Taramani or in Guindy." },
      { question: "What should a Chennai enquiry include?", answer: "The park and building name, your shift pattern, attendance for each shift and your funding preference." },
      { question: "Can a company in TIDEL Park or a SIPCOT park enquire?", answer: "Yes. Name the park and the building. Each park has its own management and entry rules, so we check them as part of the site assessment." },
      { question: "Can a factory or industrial unit in Ambattur or Guindy enquire?", answer: "Yes. Describe the office or canteen area, the shifts and how people move through it. We assess each site on its own." },
    ],
  },
  {
    slug: "hyderabad", name: "Hyderabad",
    intro: "Planning a protein vending machine for your office in Hyderabad? Decide if it serves one employer or a shared park.",
    local: {
      title: "How offices work in Hyderabad",
      setup: "Hyderabad's main office areas sit close together in the west of the city, around HITEC City and Gachibowli. Some sites are large campuses or parks with their own management, so approval can sit with the park as well as the employer. Campuses can be large, so the route from the gate to the proposed spot is worth describing. HITEC City, the Financial District and Knowledge City are separate planned business districts, so the tower or building name is more useful than the district name. Name the park or tower and a property contact when you enquire. Tell us which tower or campus houses your team, and whether Gachibowli, Madhapur or Kondapur is the closest landmark.",
      areas: [
        { name: "HITEC City", note: "A major IT and business district" },
        { name: "Gachibowli", note: "Offices and campuses close to the Financial District" },
        { name: "Madhapur", note: "Tech offices next to HITEC City" },
        { name: "Kondapur", note: "Offices and homes near Gachibowli" },
        { name: "Nanakramguda", note: "The address of the Financial District" },
        { name: "Raidurg", note: "Home to Hyderabad Knowledge City" },
      ],
    },
    sections: [
      { title: "Shared or private space?", body: "Say who can approve the spot.", points: ["The employer or the building owner", "Who will use the machine"] },
      { title: "Funding and access", body: "The funder may not control the site.", points: ["The sponsor and the facilities team", "Typical daily attendance"] },
      { title: "Campuses and parks", body: "A large park can have its own rules.", points: ["The park management contact", "Entry and service hours"] },
      { title: "Lobbies and atriums", body: "Where a campus has an open lobby or atrium, that may suit a machine.", points: ["Which common area is available", "Who manages that area"] },
    ],
    faq: [
      { question: "Can a business park serve several tenants?", answer: "You can enquire. Tell us who would use it and who would fund it." },
      { question: "Does a Gachibowli enquiry cover HITEC City?", answer: "No. They are neighbouring districts, but each building is assessed on its own." },
      { question: "Who should enquire, the employer or the park?", answer: "Either can. Say who funds the programme and who controls the space." },
      { question: "Is installation confirmed for an office in Hyderabad?", answer: "Not until we assess the site, whether it is in HITEC City, Gachibowli or Madhapur." },
      { question: "What should a Hyderabad enquiry include?", answer: "The campus or park name, the building, daily attendance and your funding preference." },
      { question: "Can an office in Hyderabad Knowledge City or the Financial District enquire?", answer: "Yes. Name the campus and the building. The park's management may have its own rules for vendors, which we check on site." },
      { question: "Can a coworking space in HITEC City enquire?", answer: "Yes. Say who controls the common areas and who would fund the drinks, so we can judge the fit." },
    ],
  },
  {
    slug: "noida", name: "Noida",
    intro: "Planning a protein vending machine for your office in Noida? Include the sector, building and who will use the machine.",
    local: {
      title: "How offices work in Noida",
      setup: "Noida is a planned city in Uttar Pradesh, laid out in numbered sectors. A sector number covers many buildings, so give the building or park name along with a property contact. Offices sit in sector buildings, IT parks and the special economic zone, and each type of premises can have its own management and entry rules. Noida and Greater Noida share a border but are planned and administered separately. Say which sector the building is in, whether it sits in the special economic zone, and who manages it, so approvals and entry rules can be checked early.",
      areas: [
        { name: "Sector 62", note: "A well-known IT and institutional area" },
        { name: "Sectors 16 and 16A", note: "The media and Film City area" },
        { name: "Sector 18", note: "A central commercial area with offices and retail" },
        { name: "Noida Special Economic Zone", note: "An export-focused zone in Phase II" },
        { name: "Noida Expressway", note: "Office and IT parks along the road to Greater Noida" },
        { name: "Greater Noida", note: "A neighbouring city area with its own authority" },
      ],
    },
    sections: [
      { title: "Give the building", body: "A sector name alone is not enough.", points: ["Full address and a contact", "Greater Noida? List it separately"] },
      { title: "Tenants and approvals", body: "In a managed park, the property manager may need to approve.", points: ["The sponsor and a property contact", "Working hours and delivery rules"] },
      { title: "Parks and zones", body: "Premises can have their own entry rules.", points: ["How visitors and vendors get in", "Who manages the park or zone"] },
      { title: "Expressway and sector offices", body: "Offices along the expressway and in the sectors can be managed differently.", points: ["Whether a park or a single owner runs it", "Who handles maintenance and access"] },
    ],
    faq: [
      { question: "Does a Noida enquiry cover Greater Noida or the NCR?", answer: "No. List each site so we can assess it." },
      { question: "Is a sector name enough in the form?", answer: "No. Add the building or park name, because one sector holds many buildings." },
      { question: "Can an office in the Noida SEZ enquire?", answer: "You can enquire. Premises inside a special economic zone may have extra entry rules, so tell us how vendors get in." },
      { question: "Is installation confirmed for an office in Noida?", answer: "Not until we assess the site, whether it is in Sector 62, Sector 18 or along the Noida Expressway." },
      { question: "What should a Noida enquiry include?", answer: "The sector and the building or park name, daily attendance and your funding preference." },
      { question: "Can a company in a managed IT park in Noida enquire?", answer: "Yes. Say who manages the park and whether vendors must register, since the manager may need to approve the spot." },
      { question: "Can an office on the Noida Expressway enquire?", answer: "Yes. Name the park or building along the road and who manages it, since the expressway covers many separate premises." },
    ],
  },
  {
    slug: "pune", name: "Pune",
    intro: "Planning a protein vending machine for your office in Pune? Start with the people who attend that site.",
    local: {
      title: "How offices work in Pune",
      setup: "Pune has IT parks, a township with its own office district, and many multi-tenant buildings. Teams can be spread across more than one site, so say which location the machine is for. Some IT parks and townships manage common areas centrally, so approval can sit with the estate as well as your company. Hinjewadi, Kharadi and Magarpatta City are separate business hubs, so say which one your office is in and who runs it. In a township like Magarpatta City, common areas may be run by the township rather than by each tenant. Give the building, the floor and a contact who can approve the spot.",
      areas: [
        { name: "Hinjewadi", note: "Rajiv Gandhi Infotech Park and the western IT belt" },
        { name: "Kharadi", note: "EON IT Park and nearby offices" },
        { name: "Magarpatta City", note: "A township with its own IT park" },
        { name: "Baner and Balewadi", note: "Offices and homes in the north west" },
        { name: "Viman Nagar", note: "Offices near the airport" },
        { name: "Hadapsar", note: "East Pune offices and an industrial estate" },
      ],
    },
    sections: [
      { title: "Site, not company size", body: "Share daily attendance for the machine's location.", points: ["Hybrid pattern in the note", "Other sites listed separately"] },
      { title: "Start small", body: "Begin with one office and discuss more later.", points: ["A contact for each site", "Funding approval and vendor needs"] },
      { title: "Parks and townships", body: "The estate manager may need to approve.", points: ["Who manages the park or township", "Entry rules for service visits"] },
      { title: "Hybrid and shift patterns", body: "Pune teams may work hybrid or in shifts.", points: ["Typical days on site for each team", "Shift times, if they apply"] },
    ],
    faq: [
      { question: "Can we start with one Pune office?", answer: "Yes. Mention the wider plan in the note. Each site is reviewed separately." },
      { question: "Does a Hinjewadi enquiry cover Kharadi?", answer: "No. They are on opposite sides of the city, so each site is assessed on its own." },
      { question: "Can a company in a township like Magarpatta enquire?", answer: "Yes. Tell us who manages the township or IT park, since they may need to approve the spot." },
      { question: "Is installation confirmed for an office in Pune?", answer: "Not until we assess the site, whether it is in Hinjewadi, Kharadi or Magarpatta City." },
      { question: "What should a Pune enquiry include?", answer: "The park or building name, daily attendance and your funding preference. Add other Pune sites in the note." },
      { question: "Can an office near Baner or Viman Nagar enquire?", answer: "Yes. Those are mixed office and residential areas, so describe the building and say who manages it." },
      { question: "Can a company in Kharadi or Hadapsar enquire?", answer: "Yes. Name the park, estate or building, because each one has its own management and entry rules." },
      { question: "Can a Pune office with shift teams enquire?", answer: "Yes. Give the shift times and the busiest hours at the site, because attendance across a day shapes how the machine is used." },
    ],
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
  answer: {
    question: `What is a protein vending machine for an office in ${city.name}?`,
    text: `A protein vending machine for an office in ${city.name} is ${ANSWER_WHAT} ${city.local.setup} ${OFFICE_AVAILABILITY_NOTE}`,
  },
  local: city.local,
  sections: city.sections,
  faq: [
    {
      question: `Can my ${city.name} office have a protein shake vending machine?`,
      answer: `Yes. Offices, coworking spaces and business parks in ${city.name} can enquire, including those in ${city.local.areas[0]?.name} or ${city.local.areas[1]?.name}. Availability is confirmed for each workplace.`,
    },
    ...city.faq,
  ],
}));

export const OFFICE_MARKET_PAGES: readonly OfficeSeoPage[] = [INDIA_PAGE, ...OFFICE_CITY_PAGES];
export const OFFICE_SEO_PAGES: readonly OfficeSeoPage[] = [OFFICE_SEO_HUB, ...OFFICE_MARKET_PAGES];

export function officeSeoPage(slug: string): OfficeSeoPage | undefined {
  return OFFICE_MARKET_PAGES.find((page) => page.slug === slug);
}
