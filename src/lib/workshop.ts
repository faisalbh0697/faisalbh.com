export const workshopConfig = {
  path: "/growth-high-level",
  name: "Growth High Level",
  title: "Growth High Level | Faisal BH",
  description:
    "A 90-day 1-on-1 growth program. Break your biggest constraint with hands-on systems, automation, and offer work — plus weekly check-ins.",
  price: "৳90,000 – ৳150,000",
  priceNote: "+ commission % on revenue growth",
  nextDates: "LIMITED SPOTS · 2–3 PER MONTH",
  seats: "Only 2–3 spots per month",
  location: "Live online · Bangladesh & worldwide",
  duration: "90 days",
} as const;

export const heroStats = [
  { value: "4+ years", label: "running my own businesses" },
  { value: "4 ventures", label: "built and operated" },
  { value: "Only 2–3", label: "spots per month" },
] as const;

export const beforeItems = [
  "Every decision sits in your head, and the business stops when you do",
  "Raising the ad budget does not raise sales in proportion",
  "You don't know, in numbers, where money and time are being wasted",
  "Leads come in, but follow-up and closing are messy",
  "You have a team, but no processes",
  "Revenue has been flat for months",
] as const;

export const afterItems = [
  "Your biggest growth constraint identified and solved",
  "Offer and pricing rebuilt, with higher margins",
  "Clear numbers and a dashboard for every channel",
  "Lead follow-up and support running on AI and automation",
  "Written processes for the team, less dependence on you",
  "A clear growth roadmap for the next 6 months",
] as const;

export const caseStudies = [
  {
    brand: "[Client 1 name]",
    type: "[Industry]",
    note: "[What was changed, in one line]",
  },
  {
    brand: "[Client 2 name]",
    type: "[Industry]",
    note: "[What was changed, in one line]",
  },
  {
    brand: "[Client 3 name]",
    type: "[Industry]",
    note: "[What was changed, in one line]",
  },
] as const;

export const systems = [
  {
    n: "01",
    title: "How you get customers",
    body: "Ads, content and referral channels, and which ones actually make a profit.",
  },
  {
    n: "02",
    title: "How you sell",
    body: "Offer design, pricing and the process from lead to close.",
  },
  {
    n: "03",
    title: "Delivery and retention",
    body: "Customers who keep coming back, so repeat revenue grows.",
  },
  {
    n: "04",
    title: "Systems and automation",
    body: "AI and automation so the business runs without you.",
  },
] as const;

export const phases = [
  {
    num: "1",
    name: "Diagnose",
    w: [0, 2] as [number, number],
    when: "Weeks 1–2",
    title: "Diagnostic and data audit",
    desc: "A baseline teardown of your channels, conversions and sales pipeline to find where money is leaking.",
    items: [
      "Channel and funnel baseline",
      "Pipeline leak map",
      "Biggest constraint identified",
    ],
    get: "Growth diagnostic blueprint",
  },
  {
    num: "2",
    name: "Leverage",
    w: [2, 4] as [number, number],
    when: "Weeks 3–4",
    title: "Hidden leverage and growth plan",
    desc: "ICP, offer, pricing and messaging rebuilt, with a prioritized test backlog.",
    items: [
      "ICP profiles",
      "Offer and pricing redesign",
      "90-day test backlog",
    ],
    get: "Go-to-market playbook",
  },
  {
    num: "3",
    name: "Implement",
    w: [4, 8] as [number, number],
    when: "Weeks 5–8",
    title: "Fast test sprints",
    desc: "2–3 tactical changes go live: ads, founder content, landing pages and automation.",
    items: [
      "Paid and content tests",
      "Landing page and offer tests",
      "AI automation setup",
    ],
    get: "Weekly sprint dashboard",
  },
  {
    num: "4",
    name: "Scale",
    w: [8, 12] as [number, number],
    when: "Weeks 9–12",
    title: "Systematize and scale",
    desc: "Double down on what works and turn the playbook into team routines.",
    items: [
      "Scale proven channels",
      "SOPs handed over",
      "Weekly team growth rituals",
    ],
    get: "Scalable growth system",
  },
] as const;

export const forYou = [
  "Your business already makes regular revenue",
  "Growth is stuck and you can't see why",
  "You're ready to share numbers and implement",
  "You want long-term systems, not shortcuts",
] as const;

export const notForYou = [
  "You don't have a product or service yet",
  "You want overnight results",
  "You're not willing to make any changes yourself",
  "You're only looking for motivation",
] as const;

export const busyReasons = [
  "It's peak season, there's no time",
  "A big deal or order is pending",
  "The team can't handle anything without me",
] as const;

export const ventures = [
  { name: "Synclay", desc: "AI-driven e-commerce automation SaaS" },
  { name: "OmniPort", desc: "AI omnichannel customer support platform" },
  { name: "Adstryker", desc: "Full-stack digital marketing agency" },
  { name: "Nextrike", desc: "Parent company of all the ventures" },
] as const;

export const deliverables = [
  {
    title: "Business Growth Diagnostic",
    body: "A deep 45–60 minute audit call where we identify your constraint live.",
  },
  {
    title: "Custom 90-day action plan",
    body: "Built for your business and broken into weekly steps.",
  },
  {
    title: "Hands-on implementation support",
    body: "I personally help set up the systems, offer and automation.",
  },
  {
    title: "Weekly check-in calls",
    body: "A numbers review and next steps every week.",
  },
  {
    title: "Growth dashboard",
    body: "Your key numbers in one place, built to check daily.",
  },
  {
    title: "Process documentation and handover",
    body: "So your team can run it on their own after the program.",
  },
] as const;

export const qualifyChecks = [
  { n: "1", t: "Is your business already making regular revenue?" },
  { n: "2", t: "Has growth been stuck in the same place for a few months?" },
  { n: "3", t: "Do you want more revenue and better systems?" },
] as const;

export const industries =
  "e-commerce, service businesses, agencies, education/coaching, local businesses and SaaS.";

export const revenueOptions = [
  "Under ৳5 lakh",
  "৳5 to 20 lakh",
  "৳20 to 50 lakh",
  "Over ৳50 lakh",
] as const;

export const workshopFaqs = [
  {
    question: "What exactly is Growth High Level?",
    answer:
      "A 90-day 1-on-1 consulting and implementation program. We find the biggest constraint in your business, then I get hands-on setting up the systems, offer and automation, with weekly check-ins.",
  },
  {
    question: "How is this different from a course or regular consulting?",
    answer:
      "A course teaches, and you have to implement it yourself. Here I am in the implementation with you, and part of my payment comes as a commission on your revenue growth.",
  },
  {
    question: "Does my business qualify?",
    answer:
      "If your business already makes revenue but growth is stuck, and you are ready to implement, probably yes. We confirm it on the Diagnostic call.",
  },
  {
    question: "How much time do I need to give?",
    answer:
      "One weekly check-in call, plus time to implement decisions with your team. We handle the heavy lifting.",
  },
  {
    question: "How much does it cost?",
    answer: `${workshopConfig.price} flat fee plus a commission on revenue growth. The final price is set after the Diagnostic call, based on your business size.`,
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No honest consultant can guarantee results. But because of the commission structure, my incentive is tied directly to your results.",
  },
  {
    question: "Is the work done online?",
    answer:
      "Yes, all calls and work happen online. You can join from Bangladesh or anywhere in the world.",
  },
] as const;

export const testimonials = [
  {
    quote: "[Client testimonial: 2–3 lines with a specific result]",
    name: "[Name]",
    role: "[Title, business]",
  },
  {
    quote: "[Client testimonial: 2–3 lines with a specific result]",
    name: "[Name]",
    role: "[Title, business]",
  },
  {
    quote: "[Client testimonial: 2–3 lines with a specific result]",
    name: "[Name]",
    role: "[Title, business]",
  },
] as const;
