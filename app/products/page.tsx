
import Link from "next/link";

const products = [
  {
    number: "01",
    category: "CLOUD & DEVOPS",
    title: "GDA CloudLaunch",
    subtitle: "AWS Infrastructure Starter Kit",
    description:
      "A modular infrastructure concept designed to help teams establish an AWS web environment using reusable Terraform configurations.",
    features: [
      "Infrastructure as Code",
      "AWS networking architecture",
      "Load balancing concepts",
      "Deployment documentation",
    ],
    technologies: ["AWS", "Terraform", "EC2", "ALB"],
    status: "In Development",
    label: "INFRASTRUCTURE",
  },
  {
    number: "02",
    category: "DEVSECOPS",
    title: "Secure CI/CD Starter",
    subtitle: "Automated Container Delivery",
    description:
      "A reusable approach to container delivery pipelines, combining automated workflows, cloud authentication and security scanning.",
    features: [
      "GitHub Actions workflows",
      "OIDC authentication patterns",
      "Container image delivery",
      "Security scanning concepts",
    ],
    technologies: ["GitHub Actions", "AWS ECR", "Docker", "Trivy"],
    status: "Portfolio Foundation",
    label: "CI/CD AUTOMATION",
  },
  {
    number: "03",
    category: "AI AUTOMATION",
    title: "GDA AI Workflow Studio",
    subtitle: "Intelligent Business Workflows",
    description:
      "A planned collection of automation templates for connecting business applications, AI services and everyday operational processes.",
    features: [
      "Workflow automation concepts",
      "AI-assisted business tasks",
      "Application integrations",
      "Lead and support workflows",
    ],
    technologies: ["n8n", "Make.com", "Zapier", "AI APIs"],
    status: "Concept",
    label: "AI SOLUTIONS",
  },
  {
    number: "04",
    category: "BUSINESS SOFTWARE",
    title: "GDA Business Dashboard",
    subtitle: "Business Information & Reporting",
    description:
      "A planned dashboard concept for organising business information, operational indicators and reporting in one interface.",
    features: [
      "Business reporting layouts",
      "Data visualisation concepts",
      "Operational overview",
      "Dashboard interface design",
    ],
    technologies: ["React", "Next.js", "JavaScript", "APIs"],
    status: "Concept",
    label: "BUSINESS TOOLS",
  },
  {
    number: "05",
    category: "WEB & E-COMMERCE",
    title: "GDA Digital Store Kit",
    subtitle: "Online Business Launch Resources",
    description:
      "A planned collection of website and e-commerce starter resources for businesses establishing their online presence.",
    features: [
      "Website layout concepts",
      "Storefront design",
      "Responsive interfaces",
      "Digital customer journeys",
    ],
    technologies: ["WordPress", "Shopify", "WooCommerce", "CSS"],
    status: "Concept",
    label: "DIGITAL COMMERCE",
  },
  {
    number: "06",
    category: "DIGITAL RESOURCES",
    title: "GDA Technical Resource Hub",
    subtitle: "Guides, Templates & Documentation",
    description:
      "A planned knowledge resource containing practical technical guides, project documentation and reusable digital templates.",
    features: [
      "Technical learning guides",
      "Project documentation",
      "Reusable templates",
      "Implementation checklists",
    ],
    technologies: ["Cloud", "DevOps", "Automation", "Documentation"],
    status: "Concept",
    label: "KNOWLEDGE RESOURCES",
  },
];

const productPrinciples = [
  {
    number: "01",
    title: "Practical by Design",
    description:
      "Products and resources should address identifiable business or technology needs.",
  },
  {
    number: "02",
    title: "Built for Flexibility",
    description:
      "Reusable concepts and modular approaches support different project requirements.",
  },
  {
    number: "03",
    title: "Clear Documentation",
    description:
      "Product information should explain its purpose, requirements and current availability.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Ideas can evolve through testing, feedback and future product development.",
  },
];

export const metadata = {
  title: "Digital Products & Solutions | Gondal Digital Agency",
  description:
    "Explore GDA's planned digital products, cloud infrastructure kits, AI automation concepts, business tools and technology resources.",
};

export default function ProductsPage() {
  return (
    <main className="overflow-hidden bg-[#080e1c] text-white">

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,169,110,0.17),transparent_48%)]" />
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#c8a96e]/30 bg-[#c8a96e]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#c8a96e]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8bd8c]">
                GDA Digital Products
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Ideas into
              <span className="block text-[#c8a96e]">Digital Solutions.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Exploring practical digital products, reusable technology
              resources, AI-powered workflows and business-focused solutions
              designed around modern technology needs.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#products"
                className="rounded-full bg-[#c8a96e] px-7 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
              >
                Explore Products ↗
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Discuss a Product
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-4">
            {[
              ["Cloud", "Infrastructure"],
              ["AI", "Automation"],
              ["Digital", "Business Tools"],
              ["Technology", "Resources"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-semibold text-[#c8a96e]">{value}</p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
            Our Product Direction
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
            Technology resources
            <span className="block text-slate-400">with a business purpose.</span>
          </h2>
        </div>
        <p className="max-w-xl text-base leading-8 text-slate-400">
          GDA is building a direction around reusable digital resources and
          technology solutions. Our product roadmap covers cloud engineering,
          business automation, software and digital platforms.
        </p>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-7xl px-6 pb-24 sm:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Product Collection
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Explore Our Product Roadmap
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Discover the product concepts and technology resources being
            explored across different business and technology areas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/50 hover:bg-white/[0.045]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm tracking-widest text-[#c8a96e]">
                  {product.number}
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-slate-400">
                  {product.label}
                </span>
              </div>

              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c8a96e]">
                {product.category}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {product.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-300">
                {product.subtitle}
              </p>

              <p className="mt-5 min-h-[105px] text-sm leading-7 text-slate-400">
                {product.description}
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Product Features
                </p>
                <ul className="mt-4 space-y-3">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm text-slate-300"
                    >
                      <span className="text-[#c8a96e]">✦</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Technology
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto border-t border-white/10 pt-6 mt-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">Availability</span>
                  <span className="rounded-full border border-[#c8a96e]/30 bg-[#c8a96e]/10 px-3 py-1.5 text-xs text-[#e3ca9d]">
                    {product.status}
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#c8a96e] transition group-hover:gap-3"
                >
                  Make an Enquiry <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCT PRINCIPLES */}
      <section className="border-y border-white/10 bg-[#0c1424]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Philosophy
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              Products built around
              <span className="text-[#c8a96e]"> real requirements.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              We believe useful technology products should be practical,
              understandable and designed with a clear purpose.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productPrinciples.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080e1c] p-7"
              >
                <span className="text-sm tracking-widest text-[#c8a96e]">
                  {item.number}
                </span>
                <h3 className="mt-7 text-xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT DEVELOPMENT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Product Development
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              From concept
              <span className="block text-slate-400">to usable solutions.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              Our product direction follows a structured approach: understand
              the problem, plan the solution, develop the required components
              and evaluate the result.
            </p>
          </div>

          <div className="space-y-4">
            {[
              ["01", "Research", "Identify the business need and intended users."],
              ["02", "Design", "Plan the product experience and technical direction."],
              ["03", "Develop", "Build and refine the planned product components."],
              ["04", "Validate", "Test functionality and review product readiness."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex gap-5 rounded-xl border border-white/10 bg-white/[0.025] p-6"
              >
                <span className="text-sm font-semibold text-[#c8a96e]">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 sm:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#c8a96e]/25 bg-[#101b2d] px-7 py-16 text-center sm:px-14 sm:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.14),transparent_65%)]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Have a Product Idea?
            </p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-5xl">
              Let's create something
              <span className="block text-[#c8a96e]">valuable together.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-300">
              Whether you need a technology resource, business automation
              solution or a custom digital product, let's discuss your idea.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex rounded-full bg-[#c8a96e] px-8 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
            >
              Discuss Your Idea ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
