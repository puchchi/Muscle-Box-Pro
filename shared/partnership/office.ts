export const OFFICE_PARTNERSHIP = {
  title: "Protein shakes, part of the working day",
  description:
    "Bring MuscleBoxPro to your office, coworking space or business park. Discuss employer-sponsored or subsidised protein drinks with a proposal built around your workplace.",
  proposalNote:
    "Every workplace is different. Pricing, funding, service arrangements and installation are confirmed in your tailored proposal.",
  audiences: [
    { title: "Corporate offices", body: "A workplace benefit for the people who come into your office, shaped around daily attendance and how your team works." },
    { title: "Coworking spaces", body: "An on-site amenity for your member community. Discuss how a sponsored or subsidised programme could fit your space." },
    { title: "Business parks", body: "Start a conversation about shared amenities, building access and the requirements of individual tenants." },
  ],
  funding: [
    { title: "Employer-sponsored", body: "Your organisation funds the drinks offered to employees. We discuss who the programme is for and how it fits your workplace budget." },
    { title: "Employer-subsidised", body: "Your organisation contributes towards the drinks. We work through the proposed employee contribution and programme arrangements with you." },
  ],
  steps: [
    { title: "Tell us about your workplace", body: "Share your location, approximate daily attendance and what you have in mind." },
    { title: "Discuss the fit", body: "Walk through the machine, menu, proposed funding and site requirements with our team." },
    { title: "Review your proposal", body: "Agree pricing, operating responsibilities and the setup before committing." },
    { title: "Plan the installation", body: "Once the proposal is agreed, coordinate site access, installation and the introduction to your team." },
  ],
} as const;

export const OFFICE_FAQ = [
  {
    question: "Is this only for corporate offices?",
    answer: "No. We welcome enquiries from corporate offices, coworking spaces and business parks. We assess each location and discuss who would use the machine, who funds the drinks and who manages the site.",
  },
  {
    question: "Can our organisation pay for employee drinks?",
    answer: "Yes, that is the starting point for the corporate offer. We discuss an employer-sponsored or employer-subsidised programme. Pricing, contributions and how the programme will operate are confirmed in your proposal, not assumed from the gym partnership.",
  },
  {
    question: "What does an office partnership cost?",
    answer: "We prepare a tailored proposal after understanding your workplace and expected use. There is no deposit. Machine charges, drink pricing and service arrangements are discussed before you commit. The published gym revenue-share terms do not apply automatically.",
  },
  {
    question: "How many people need to be on site?",
    answer: "Tell us your approximate daily on-site population, including how it changes through the week. We assess suitability with you rather than publish a minimum that may not fit your workplace.",
  },
  {
    question: "What space and facilities does the machine need?",
    answer: "We review the proposed position, power supply, access and operating hours during the site discussion. The specifications page gives the machine dimensions so your facilities team can start checking the space.",
  },
  {
    question: "Who handles stocking, cleaning and maintenance?",
    answer: "We work through stocking, cleaning, maintenance and site access with you. The responsibilities, service coverage and schedule for your location are set out in the proposal before installation.",
  },
  {
    question: "Can we discuss more than one office or building?",
    answer: "Yes. Include the locations in your enquiry. We will discuss attendance, access and requirements for each site before proposing a rollout.",
  },
] as const;
