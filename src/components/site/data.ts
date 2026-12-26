import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import hero from "@/assets/hero-shapes.jpg";
import helphomesHero from "@/assets/helphomes-hero.jpg";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "enquiries.vndmedia@gmail.com",
  phone: "+91 88255 08237",
  address: "1st Floor, VND Media Group, Palani, Tamil Nadu, India",
  mapUrl: "https://maps.google.com/?q=1st+Floor,+VND+Media+Group,+Palani,+Tamil+Nadu,+India",
  mapEmbedUrl: "https://maps.google.com/maps?q=1st+Floor,+VND+Media+Group,+Palani,+Tamil+Nadu,+India&t=&z=16&ie=UTF8&iwloc=&output=embed",
  socials: [
    { label: "WhatsApp", href: "https://wa.me/918825508237" },
    { label: "Email", href: "mailto:enquiries.vndmedia@gmail.com" },
    { label: "Google Maps", href: "https://maps.google.com/?q=1st+Floor,+VND+Media+Group,+Palani,+Tamil+Nadu,+India" },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "VND Tech rebuilt our shelter and donor outreach platform from scratch. They understood how our trust operates on the ground and delivered a fast, dependable site that made it much easier for families and supporters to reach us.",
    author: "Dr. S. Ramanathan",
    role: "Director & Trustee",
    org: "Help Homes India",
    rating: 5,
    tag: "Social Impact Platform",
    projectUrl: "https://www.helphomesindia.org/",
  },
  {
    quote:
      "We worked directly with the engineers writing our code—no middlemen, no weekly status fluff. Every Friday we had a live staging link to test, and our dashboard load times dropped below a second.",
    author: "Karthik V.",
    role: "Product Lead",
    org: "FinTech Operations",
    rating: 5,
    tag: "Web Application",
  },
  {
    quote:
      "They took our manual WhatsApp and spreadsheet workflow and turned it into a clean internal system with automated alerts. Straightforward communication and zero surprises at handoff.",
    author: "Aravind M.",
    role: "Co-Founder",
    org: "Logistics & Automation",
    rating: 5,
    tag: "Workflow Automation",
  },
];

export const FAQS = [
  {
    q: "How quickly can we start a project?",
    a: "Once we agree on scope and deliverables, we kick off within 2 to 3 business days. You talk directly to the engineers building your product.",
  },
  {
    q: "Who owns the source code and designs?",
    a: "You do—100% from day one. All repositories, cloud accounts, and design files are handed over with zero vendor lock-in.",
  },
  {
    q: "How do you share progress during development?",
    a: "We set up a dedicated WhatsApp or Slack channel with the engineering team and share a live staging URL every week so you can test real builds.",
  },
  {
    q: "What stack do you build with?",
    a: "Depending on the project, we use React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, PostgreSQL, Flutter, and React Native—choosing proven tools over hype.",
  },
  {
    q: "Do you handle maintenance after launch?",
    a: "Yes. Every launch includes a post-release warranty window and documentation, plus optional ongoing support for feature updates and monitoring.",
  },
];

export const SERVICES = [
  { n: "01", title: "Website Development", desc: "Fast, responsive company and product websites built for clarity and search." },
  { n: "02", title: "Web Applications", desc: "Custom dashboards, portals, and SaaS platforms engineered for reliability." },
  { n: "03", title: "Mobile Apps", desc: "Cross-platform iOS and Android apps with smooth native performance." },
  { n: "04", title: "UI/UX Design", desc: "Clean, practical interfaces designed around how real users navigate." },
  { n: "05", title: "Custom Software", desc: "Internal tools and billing/operations software tailored to your workflow." },
  { n: "06", title: "AI & Automation", desc: "Practical LLM integrations and workflow automation that save team hours." },
  { n: "07", title: "Cloud & Deployment", desc: "CI/CD pipelines, hosting setup, and performance tuning for production." },
  { n: "08", title: "Tech Consulting", desc: "Architecture reviews, stack selection, and hands-on technical guidance." },
];

export const ABOUT_IMG = p3;

export const PROJECTS = [
  {
    title: "Help Homes India",
    cat: "Social Impact · Web Platform",
    desc: "A dedicated digital platform empowering communities and facilitating shelter and support across India.",
    url: "https://www.helphomesindia.org/",
    img: helphomesHero,
  },
];

export const STATS = [
  { value: 100, suffix: "%", label: "Code & IP Ownership" },
  { value: 48, suffix: "h", label: "Project Kickoff" },
  { value: 15, suffix: "+", label: "Production Technologies" },
  { value: 24, suffix: "/7", label: "Post-Launch Support" },
];

export const WHY = [
  { title: "Direct Engineering", desc: "You speak with the people writing the code—no account-manager layers." },
  { title: "Proven Stack", desc: "Reliable, well-supported frameworks chosen for long-term maintainability." },
  { title: "Built for Real Users", desc: "Clear layouts and fast load times over unnecessary visual clutter." },
  { title: "Clean Architecture", desc: "Modular TypeScript and APIs that your future team can easily extend." },
  { title: "Weekly Live Demos", desc: "Testable staging deployments every week instead of static slide decks." },
  { title: "Long-Term Support", desc: "Documentation, handover training, and ongoing maintenance after launch." },
];

export const PROCESS = [
  { n: "01", title: "Discover", desc: "Understand your business, constraints, and what success looks like." },
  { n: "02", title: "Scope", desc: "Define clear milestones, timelines, and technical architecture." },
  { n: "03", title: "Design", desc: "Wireframes and UI systems focused on usability and brand fit." },
  { n: "04", title: "Build", desc: "Iterative development with weekly staging links you can test." },
  { n: "05", title: "Ship", desc: "Cross-device QA, performance checks, and production deployment." },
  { n: "06", title: "Support", desc: "Monitoring, bug fixes, and continuous improvements post-launch." },
];
