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
  address: "Floor F, First, 3, Thiruvalluvar Cross St, Anna Nagar, Palani, Tamil Nadu 624601",
  mapUrl: "https://maps.google.com/?q=floor+F,+first,+3,+Thiruvalluvar+Cross+St,+Anna+Nagar,+Palani,+Tamil+Nadu+624601",
  mapEmbedUrl: "https://maps.google.com/maps?q=floor+F,+first,+3,+Thiruvalluvar+Cross+St,+Anna+Nagar,+Palani,+Tamil+Nadu+624601&t=&z=16&ie=UTF8&iwloc=&output=embed",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "WhatsApp", href: "https://wa.me/918825508237" },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "VND Tech transformed our digital shelter and outreach operations completely. Their engineers understood our mission instantly and delivered a reliable, high-performance web platform that doubled our community engagement.",
    author: "Dr. S. Ramanathan",
    role: "Director & Trustee",
    org: "Help Homes India",
    rating: 5,
    tag: "Social Impact Platform",
    projectUrl: "https://www.helphomesindia.org/",
  },
  {
    quote:
      "Working with VND Tech felt like having a dedicated squad of in-house principal engineers. Zero agency bureaucracy, spotless TypeScript contracts, and sub-second page loads. They ship with exceptional speed and discipline.",
    author: "Karthik V.",
    role: "Product Lead",
    org: "Modern FinTech Squad",
    rating: 5,
    tag: "High-Scale Web App",
  },
  {
    quote:
      "Their craft is obsessive. From cross-platform mobile architecture to automated cloud pipelines, every milestone was delivered ahead of schedule with weekly deployed staging demos. Exactly what ambitious founders need.",
    author: "Aravind M.",
    role: "Technical Co-Founder",
    org: "Cloud & AI Operations",
    rating: 5,
    tag: "Mobile & Automation",
  },
];

export const FAQS = [
  {
    q: "How fast can we kick off a project with VND Tech?",
    a: "We operate with lean, senior-only squads with no account-manager lag. Once we align on scope and technical requirements, kickoff happens within 48 to 72 hours.",
  },
  {
    q: "Who owns the code and intellectual property?",
    a: "You own 100% of all intellectual property, source code, repositories, and design assets from day one. There is zero vendor lock-in and no proprietary licensing traps.",
  },
  {
    q: "How do we communicate and track sprint progress?",
    a: "We set up a dedicated Slack or WhatsApp channel directly connecting you to the senior engineers building your platform, paired with weekly live deployed staging demos so you see progress in real time.",
  },
  {
    q: "What technologies and frameworks do you specialize in?",
    a: "Our core stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, PostgreSQL, Flutter, React Native, and serverless edge architecture — engineered for sub-second speed and scale.",
  },
  {
    q: "Do you offer post-launch support and SLAs?",
    a: "Yes. Every delivery includes comprehensive post-launch warranty, documentation, and optional 24/7 dedicated engineering support retained for continuous feature releases.",
  },
];

export const SERVICES = [
  { n: "01", title: "Website Development", desc: "High-performance, cinematic websites engineered for speed and conversion." },
  { n: "02", title: "Web Applications", desc: "Scalable, secure web platforms built on modern cloud architecture." },
  { n: "03", title: "Mobile Apps", desc: "Native-feel iOS and Android experiences people love to open." },
  { n: "04", title: "UI/UX Design", desc: "Research-driven interfaces with premium, intentional detail." },
  { n: "05", title: "Custom Software", desc: "Tailored systems that fit your operations — not the other way around." },
  { n: "06", title: "AI & Automation", desc: "Intelligent workflows and AI products that multiply your team." },
  { n: "07", title: "Digital Solutions", desc: "End-to-end digital transformation from strategy to scale." },
  { n: "08", title: "Tech Consulting", desc: "Architecture, roadmaps and technical leadership on demand." },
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
  /*
  { title: "Pulse Mobile", cat: "Mobile · UI/UX", desc: "A wellness app with immersive motion and adaptive interfaces.", img: p2 },
  { title: "Synapse AI", cat: "AI · Automation", desc: "Neural workflow engine automating enterprise operations.", img: p3 },
  { title: "Vertex Studio", cat: "Brand · Website", desc: "A cinematic digital flagship for a creative technology studio.", img: hero },
  */
];

export const STATS = [
  { value: 3, suffix: "+", label: "Projects Delivered" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 15, suffix: "+", label: "Modern Tech Stacks" },
  { value: 24, suffix: "/7", label: "Dedicated Support" },
];

export const WHY = [
  { title: "Innovation First", desc: "We chase what's next, not what's safe." },
  { title: "Modern Technology", desc: "Cutting-edge stacks, future-proof by design." },
  { title: "User-Centric", desc: "Every pixel earns its place for real people." },
  { title: "Scalable Solutions", desc: "Built to grow from day one to millions." },
  { title: "Quality & Performance", desc: "Obsessive craft, measured in milliseconds." },
  { title: "Reliable Support", desc: "A partner long after launch day." },
];

export const PROCESS = [
  { n: "01", title: "Discover", desc: "We immerse in your business, users and ambitions." },
  { n: "02", title: "Strategize", desc: "A clear roadmap with priorities and measurable goals." },
  { n: "03", title: "Design", desc: "Interfaces and systems crafted with precision." },
  { n: "04", title: "Develop", desc: "Clean, scalable engineering in rapid iterations." },
  { n: "05", title: "Launch", desc: "Rigorous testing and a flawless go-live." },
  { n: "06", title: "Evolve", desc: "Continuous optimisation as you grow." },
];
