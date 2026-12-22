
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "CI/CD & DevSecOps",
    title: "AWS ECR CI Pipeline",
    description:
      "A keyless GitHub Actions delivery workflow using OpenID Connect (OIDC) to authenticate with AWS and publish container images to Amazon ECR.",
    technologies: ["GitHub Actions", "AWS OIDC", "Amazon ECR", "Docker"],
    status: "Self-directed portfolio project",
    href: "https://github.com/sherazgondal5212/aws-ecr-ci-pipeline",
  },
  {
    number: "02",
    category: "Infrastructure as Code",
    title: "Terraform EC2 & Security Group",
    description:
      "Terraform-based infrastructure implementation with secure instance configuration, controlled network access and encrypted storage.",
    technologies: ["Terraform", "AWS EC2", "IAM", "Security Groups"],
    status: "Self-directed portfolio project",
    href: "https://github.com/sherazgondal5212/terraform-ec2-security-group",
  },
  {
    number: "03",
    category: "Cloud Networking",
    title: "Terraform AWS VPC Module",
    description:
      "Reusable infrastructure-as-code work focused on AWS networking foundations and modular infrastructure design.",
    technologies: ["Terraform", "AWS VPC", "Networking", "IaC"],
    status: "Self-directed portfolio project",
    href: "https://github.com/sherazgondal5212/terraform-aws-vpc-module",
  },
  {
    number: "04",
    category: "High Availability",
    title: "AWS ALB & Auto Scaling",
    description:
      "An AWS web-tier implementation exploring load balancing, multi-availability-zone deployment and automatic EC2 scaling.",
    technologies: ["AWS ALB", "EC2", "Auto Scaling", "VPC"],
    status: "Self-directed portfolio project",
    href: "https://github.com/sherazgondal5212/aws-alb-autoscaling-ec2",
  },
  {
    number: "05",
    category: "Database & Cloud Security",
    title: "AWS RDS Private Subnet & Backups",
    description:
      "A cloud infrastructure project focused on private database networking and backup-related configuration.",
    technologies: ["Amazon RDS", "VPC", "Private Subnets", "AWS"],
    status: "Self-directed portfolio project",
    href: "https://github.com/sherazgondal5212/aws-rds-private-subnet-backups",
  },
  {
    number: "06",
    category: "Containerization",
    title: "Docker & Application Deployment",
    description:
      "Container-based application work covering Docker images, application health checks and multi-container development workflows.",
    technologies: ["Docker", "Docker Compose", "Flask", "Linux"],
    status: "Self-directed portfolio work",
    href: "https://github.com/sherazgondal5212",
  },
];

const capabilityGroups = [
  {
    number: "01",
    title: "Web & Software Development",
    intro:
      "Digital experiences and application development for businesses, startups and growing organisations.",
    services: [
      "Business Website Development",
      "Custom Web Applications",
      "Frontend Development",
      "Responsive Web Design",
      "Landing Pages",
      "API Integration",
    ],
    tools: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Python"],
  },
  {
    number: "02",
    title: "Cloud & DevOps Engineering",
    intro:
      "Cloud infrastructure, containerization and automation approaches for modern application environments.",
    services: [
      "AWS Cloud Infrastructure",
      "Infrastructure as Code",
      "CI/CD Pipeline Automation",
      "Containerization",
      "Cloud Architecture",
      "Monitoring & Security Practices",
    ],
    tools: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux"],
  },
  {
    number: "03",
    title: "AI Automation & AI Business Solutions",
    intro:
      "Intelligent workflows and AI-powered business processes designed around practical operational needs.",
    services: [
      "AI Workflow Automation",
      "AI Chatbot Solutions",
      "Business Process Automation",
      "Lead Management Workflows",
      "Customer Support Automation",
      "AI Agent Integrations",
    ],
    tools: ["n8n", "Make.com", "Zapier", "Botpress", "Voiceflow", "Relevance AI"],
  },
  {
    number: "04",
    title: "E-commerce & Digital Platforms",
    intro:
      "Online store experiences and digital platforms that support product discovery and customer journeys.",
    services: [
      "E-commerce Website Development",
      "Online Store Setup",
      "Store Customization",
      "Product Catalogue Setup",
      "Payment Integration",
      "Store Management Solutions",
    ],
    tools: ["Shopify", "WooCommerce", "WordPress", "HTML", "CSS"],
  },
  {
    number: "05",
    title: "Digital Marketing & SEO",
    intro:
      "Search visibility and digital marketing solutions that help businesses strengthen their online presence.",
    services: [
      "Technical SEO",
      "On-Page SEO",
      "Keyword Research",
      "Content Strategy",
      "Website SEO Audits",
      "Social Media Marketing",
    ],
    tools: ["Google Analytics", "Search Console", "SEO Tools", "WordPress"],
  },
  {
    number: "06",
    title: "UI/UX & Creative Design",
    intro:
      "Clear, consistent and user-focused visual experiences for websites and digital products.",
    services: [
      "Website UI Design",
      "Landing Page Design",
      "Wireframes & Prototypes",
      "Website Redesign",
      "Brand Identity",
      "Digital Graphics",
    ],
    tools: ["Figma", "Canva", "UI Design", "Prototyping"],
  },
];

const skillGroups = [
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "EC2", "VPC", "S3", "IAM", "ECR", "RDS", "ALB"],
  },
  {
    title: "DevOps & Automation",
    items: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Ansible", "CI/CD"],
  },
  {
    title: "Programming & Web",
    items: ["Python", "JavaScript", "HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "Business & Digital",
    items: ["SEO", "WordPress", "Shopify", "WooCommerce", "Figma", "Canva"],
  },
  {
    title: "AI & Workflow Tools",
    items: ["n8n", "Make.com", "Zapier", "Botpress", "Voiceflow", "Relevance AI"],
  },
];

export const metadata = {
  title: "Portfolio | Gondal Digital Agency",
  description:
    "Explore GDA's technical portfolio, self-directed engineering projects, digital capabilities and technology stack.",
};

export default function PortfolioPage() {
  return (
    <main className="overflow-hidden bg-[#080e1c] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,169,110,0.16),transparent_48%)]" />
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#c8a96e]/30 bg-[#c8a96e]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#c8a96e]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8bd8c]">
                Our Portfolio & Capabilities
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Technology that
              <span className="block text-[#c8a96e]">Moves Business Forward.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore our engineering projects, digital capabilities and
              technology expertise across cloud infrastructure, software
              development, AI automation and digital growth.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#featured-projects"
                className="rounded-full bg-[#c8a96e] px-7 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
              >
                Explore Our Work ↗
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Discuss a Project
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-4">
            {[
              ["Engineering", "Project Focus"],
              ["Digital", "Business Solutions"],
              ["AI & Automation", "Emerging Technology"],
              ["Global", "Business Direction"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-xl font-semibold text-[#c8a96e] sm:text-2xl">
                  {value}
                </p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Selected Work
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              Practical projects.
              <span className="block text-slate-400">Documented engineering.</span>
            </h2>
          </div>
          <p className="max-w-xl leading-8 text-slate-400">
            Our featured work highlights hands-on technical implementations,
            experimentation and documented learning. Each project is
            presented transparently, with links to its source repository.
          </p>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="featured-projects" className="mx-auto max-w-7xl px-6 pb-24 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a96e]">
              Engineering Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <a
            href="https://github.com/sherazgondal5212"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#c8a96e] transition hover:text-white"
          >
            Explore GitHub Profile ↗
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/50 hover:bg-white/[0.045]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm tracking-widest text-[#c8a96e]">
                  PROJECT / {project.number}
                </span>
                <span className="text-xl text-[#c8a96e]">↗</span>
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {project.category}
              </p>
              <h3 className="mt-3 text-xl font-semibold leading-snug">
                {project.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs text-[#d8bd8c]">{project.status}</p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[#c8a96e]"
                >
                  View Project on GitHub <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-6 text-slate-500">
          Project descriptions reflect portfolio implementations and
          self-directed work. They are not presented as paid client deployments.
          Please visit each repository for its available documentation and evidence.
        </p>
      </section>

      {/* CAPABILITIES */}
      <section className="border-y border-white/10 bg-[#0c1424]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Beyond the Portfolio
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              One agency.
              <span className="block text-[#c8a96e]">Multiple technology capabilities.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              Businesses need more than one technology discipline. GDA brings
              together a broad range of digital and technology service
              capabilities to help clients plan their next step.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {capabilityGroups.map((group) => (
              <article
                key={group.number}
                className="rounded-2xl border border-white/10 bg-[#080e1c] p-7 transition hover:border-[#c8a96e]/40"
              >
                <span className="text-sm tracking-widest text-[#c8a96e]">
                  CAPABILITY / {group.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold leading-snug">
                  {group.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {group.intro}
                </p>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Service Areas
                  </p>
                  <ul className="mt-4 space-y-3">
                    {group.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-3 text-sm text-slate-300"
                      >
                        <span className="mt-0.5 text-[#c8a96e]">✦</span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Related Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#c8a96e] hover:text-white"
                >
                  Discuss This Capability <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
            Technology Ecosystem
          </p>
          <h2 className="mt-5 text-3xl font-semibold sm:text-5xl">
            Tools behind the solutions.
          </h2>
          <p className="mt-6 leading-8 text-slate-400">
            A broad technology ecosystem across infrastructure, development,
            automation and digital business. Specific tools are selected
            according to each project's requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-7"
            >
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#c8a96e]/20 bg-[#c8a96e]/[0.07] px-4 py-2 text-sm text-[#e4d2ae]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Technology names indicate tools within GDA's technology ecosystem.
          They should not be interpreted as proof of certification or equal
          hands-on proficiency in every tool.
        </p>
      </section>

      {/* WORKING PRINCIPLES */}
      <section className="border-y border-white/10 bg-[#0c1424]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              How We Approach Projects
            </p>
            <h2 className="mt-5 text-3xl font-semibold sm:text-5xl">
              Clear thinking.
              <span className="block text-slate-400">Purposeful execution.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Understand", "Learn about your business, goals and technical requirements."],
              ["02", "Plan", "Define a practical solution, scope and delivery approach."],
              ["03", "Develop", "Build the agreed solution with attention to quality and clarity."],
              ["04", "Review", "Test the work, review requirements and identify improvements."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="border-l border-[#c8a96e]/40 pl-6"
              >
                <span className="text-sm tracking-widest text-[#c8a96e]">
                  {number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 sm:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#c8a96e]/25 bg-[#101b2d] px-7 py-16 text-center sm:px-14 sm:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.14),transparent_65%)]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Your Next Project Starts Here
            </p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-5xl">
              Have an idea?
              <span className="block text-[#c8a96e]">Let's make it happen.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-300">
              Tell us what your business needs. Let's discuss the right
              technology, digital strategy or automation solution for your goals.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#c8a96e] px-8 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
              >
                Start a Conversation ↗
              </Link>
              <a
                href="https://github.com/sherazgondal5212"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Visit GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
