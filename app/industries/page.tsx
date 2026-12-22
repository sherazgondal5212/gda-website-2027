
import Link from "next/link";

const industries = [
  {
    number: "01",
    title: "SaaS & Technology",
    description:
      "Helping software companies build reliable digital products, modern cloud infrastructure and scalable technology platforms.",
    challenges: ["Cloud scalability", "Application reliability", "CI/CD automation"],
    solutions: ["Cloud & DevOps", "Web Development", "AI Automation"],
  },
  {
    number: "02",
    title: "Startups & Entrepreneurs",
    description:
      "Supporting founders with practical technology solutions that help transform ideas into digital products.",
    challenges: ["Limited resources", "Fast product launches", "Technology planning"],
    solutions: ["MVP Development", "Cloud Infrastructure", "Business Automation"],
  },
  {
    number: "03",
    title: "E-commerce & Retail",
    description:
      "Creating digital commerce experiences designed to improve operations, customer journeys and business growth.",
    challenges: ["Online store performance", "Order management", "Customer experience"],
    solutions: ["E-commerce Development", "Web Solutions", "AI Automation"],
  },
  {
    number: "04",
    title: "Healthcare & HealthTech",
    description:
      "Supporting healthcare businesses with modern digital platforms and thoughtful technology infrastructure.",
    challenges: ["Digital accessibility", "Data management", "System reliability"],
    solutions: ["Web Development", "Cloud Solutions", "Business Automation"],
  },
  {
    number: "05",
    title: "Finance & FinTech",
    description:
      "Helping financial technology businesses develop dependable digital systems with security-conscious engineering.",
    challenges: ["Data protection", "System availability", "Operational efficiency"],
    solutions: ["Cloud & DevOps", "Cybersecurity", "Custom Software"],
  },
  {
    number: "06",
    title: "Education & EdTech",
    description:
      "Enabling educational organisations to deliver accessible learning experiences through digital platforms.",
    challenges: ["Online learning delivery", "Platform scalability", "User engagement"],
    solutions: ["Web Development", "Cloud Infrastructure", "AI Solutions"],
  },
  {
    number: "07",
    title: "Professional Services",
    description:
      "Helping service-based businesses improve their digital presence and streamline everyday business operations.",
    challenges: ["Manual workflows", "Lead management", "Digital presence"],
    solutions: ["Business Websites", "AI Automation", "Digital Solutions"],
  },
  {
    number: "08",
    title: "Real Estate & Property",
    description:
      "Building digital experiences that help property businesses manage information and connect with customers.",
    challenges: ["Property management", "Lead generation", "Online visibility"],
    solutions: ["Web Development", "CRM Automation", "Digital Platforms"],
  },
  {
    number: "09",
    title: "Manufacturing & Industrial",
    description:
      "Supporting industrial businesses with technology that improves information flow and operational processes.",
    challenges: ["Process inefficiency", "Data visibility", "Legacy systems"],
    solutions: ["Business Automation", "Cloud Solutions", "Custom Software"],
  },
  {
    number: "10",
    title: "Logistics & Supply Chain",
    description:
      "Helping logistics businesses explore connected digital systems for smoother workflows and better visibility.",
    challenges: ["Workflow coordination", "Information management", "Operational visibility"],
    solutions: ["Custom Software", "Cloud Infrastructure", "AI Automation"],
  },
  {
    number: "11",
    title: "Media & Entertainment",
    description:
      "Supporting media businesses with digital platforms and technology designed for content-driven experiences.",
    challenges: ["Digital content delivery", "Website performance", "Workflow management"],
    solutions: ["Web Development", "Cloud Solutions", "Digital Automation"],
  },
  {
    number: "12",
    title: "Travel & Hospitality",
    description:
      "Helping travel and hospitality businesses create modern digital experiences for their customers.",
    challenges: ["Online booking journeys", "Customer communication", "Business operations"],
    solutions: ["Web Development", "AI Automation", "Digital Platforms"],
  },
];

const challenges = [
  {
    number: "01",
    title: "Complex Technology",
    description:
      "Disconnected systems and outdated processes can make business operations harder to manage.",
  },
  {
    number: "02",
    title: "Growth & Scalability",
    description:
      "Technology needs to evolve as customer expectations, workloads and business demands increase.",
  },
  {
    number: "03",
    title: "Operational Efficiency",
    description:
      "Manual tasks and fragmented workflows can consume valuable time and resources.",
  },
];

export default function IndustriesPage() {
  return (
    <main className="overflow-hidden bg-[#080e1c] text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,169,110,0.13),transparent_45%)]" />
        <div className="absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#c8a96e]/30 bg-[#c8a96e]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#c8a96e]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8bd8c]">
                Industries We Serve
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Technology for
              <span className="block text-[#c8a96e]">Every Ambition.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Every industry has different challenges. We bring together
              digital development, cloud engineering and business automation
              to help organisations move forward with confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#c8a96e] px-7 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
              >
                Discuss Your Project ↗
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            {[
              ["12", "Industry Areas"],
              ["01", "Technology Partner"],
              ["03", "Core Capabilities"],
              ["Global", "Business Focus"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-3xl font-semibold text-[#c8a96e]">{value}</p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
            Industry-focused thinking
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
            Different industries.
            <span className="block text-slate-400">One technology vision.</span>
          </h2>
        </div>
        <p className="max-w-xl text-base leading-8 text-slate-400">
          We understand that a startup, a financial business and an e-commerce
          company do not need the same technology approach. Our focus is to
          understand the business first and then identify suitable digital
          solutions for its needs.
        </p>
      </section>

      {/* Industry Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Industry Landscape
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Who We Work With
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Explore the industries where thoughtful digital transformation
            can make a meaningful difference.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <article
              key={industry.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/50 hover:bg-white/[0.045]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium tracking-widest text-[#c8a96e]">
                  {industry.number}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-[#c8a96e] transition group-hover:border-[#c8a96e]">
                  ↗
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold tracking-tight">
                {industry.title}
              </h3>

              <p className="mt-4 min-h-[88px] text-sm leading-7 text-slate-400">
                {industry.description}
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Industry Challenges
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industry.challenges.map((challenge) => (
                    <span
                      key={challenge}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {challenge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Relevant Solutions
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industry.solutions.map((solution) => (
                    <span
                      key={solution}
                      className="rounded-full bg-[#c8a96e]/10 px-3 py-1.5 text-xs text-[#d8bd8c]"
                    >
                      {solution}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-[#c8a96e] transition group-hover:gap-3"
              >
                Discuss Your Requirements <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Business Challenges */}
      <section className="border-y border-white/10 bg-[#0c1424]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Beyond the Industry
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              Business challenges need
              <span className="text-[#c8a96e]"> thoughtful solutions.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              Across industries, organisations often face common technology
              challenges. The right approach starts with understanding the
              problem rather than choosing tools without a purpose.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {challenges.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080e1c] p-8"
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

      {/* Approach */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Approach
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              Understand first.
              <span className="block text-[#c8a96e]">Build with purpose.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              Our approach begins with your business objectives. We identify
              the challenge, explore suitable technology options and define
              a practical direction for your project.
            </p>
          </div>

          <div className="space-y-4">
            {[
              ["01", "Discover", "Understand your industry, goals and requirements."],
              ["02", "Plan", "Identify suitable solutions and a clear project direction."],
              ["03", "Build", "Develop and configure solutions around agreed requirements."],
              ["04", "Improve", "Review, test and refine the delivered solution."],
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
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.13),transparent_65%)]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Let's Build Something Meaningful
            </p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-5xl">
              Your industry.
              <span className="block text-[#c8a96e]">Your next opportunity.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-300">
              Tell us about your business challenge. Let's explore the right
              digital and technology direction for your goals.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex rounded-full bg-[#c8a96e] px-8 py-4 text-sm font-semibold text-[#080e1c] transition hover:bg-[#dfc18d]"
            >
              Start a Conversation ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
