export const serviceGroups = [
  { category: "Technology, Consulting & Engineering", services: [
    "IT Consulting & Technology Architecture","Cloud & DevOps Engineering","Cybersecurity & Compliance",
    "Network & Connectivity Engineering","IT Infrastructure & Managed Services","Quality Engineering & Software Testing","Data Engineering & Business Intelligence"
  ]},
  { category: "AI, Software & Emerging Technology", services: [
    "AI Automation & AI Business Solutions","Advanced AI Research & Development","Software & Web Development",
    "SaaS & Product Engineering","Enterprise Platforms & Systems Integration","Robotics & Intelligent Systems",
    "IoT & Smart Infrastructure","Blockchain & Web3 Development"
  ]},
  { category: "Digital Growth, Creative & Business Solutions", services: [
    "Digital Marketing","SEO & AI Search Optimization","Graphic, UI/UX & Video Design",
    "E-Commerce Solutions","Business Process & Digital Transformation"
  ]}
];
export const allServices = serviceGroups.flatMap(group => group.services);
export const slugify = (s: string) => s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
