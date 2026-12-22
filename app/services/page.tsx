
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Cloud,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Network,
  Server,
  Database,
  FlaskConical,
  Workflow,
  Bot,
  Globe2,
  Blocks,
  Cpu,
  Radio,
  ShoppingCart,
  Search,
  Palette,
  TrendingUp,
  BriefcaseBusiness,
  Lightbulb,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { serviceGroups, slugify } from "@/data/services";

export const metadata = {
  title: "Our Services | Gondal Digital Agency",
  description:
    "Explore cloud engineering, AI automation, software development, cybersecurity and 20 technology and digital service areas at Gondal Digital Agency.",
};

const categoryDetails = [
  {
    number: "01",
    label: "Technology, Consulting & Engineering",
    short: "Build a stronger technology foundation.",
    description:
      "Plan, secure and modernize your technology environment with engineering-led services designed around your business requirements.",
    icon: Cloud,
    accent: "from-blue-500/20 to-cyan-500/5",
    tags: ["Cloud Infrastructure", "Security", "Data", "IT Operations"],
  },
  {
    number: "02",
    label: "AI, Software & Emerging Technology",
    short: "Create intelligent digital experiences.",
    description:
      "Explore AI-powered workflows, software products and emerging technologies to support new capabilities and smarter operations.",
    icon: BrainCircuit,
    accent: "from-violet-500/20 to-blue-500/5",
    tags: ["AI Automation", "Software", "SaaS", "Emerging Tech"],
  },
  {
    number: "03",
    label: "Digital Growth, Creative & Business Solutions",
    short: "Strengthen your digital presence.",
    description:
      "Connect your brand, digital channels and business processes through creative, commercial and transformation-focused solutions.",
    icon: TrendingUp,
    accent: "from-amber-500/20 to-orange-500/5",
    tags: ["Digital Growth", "Creative", "E-Commerce", "Transformation"],
  },
];

const serviceIcons = [
  Lightbulb,
  Cloud,
  ShieldCheck,
  Network,
  Server,
  FlaskConical,
  Database,
  Workflow,
  BrainCircuit,
  Code2,
  Globe2,
  Blocks,
  Bot,
  Radio,
  Blocks,
  TrendingUp,
  Search,
  Palette,
  ShoppingCart,
  BriefcaseBusiness,
];

const workingSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business goals, technical environment and challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define a suitable approach, project scope and delivery requirements.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "We work through the agreed implementation with clear communication.",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "We review, test and document the agreed work before delivery.",
  },
];

export default function ServicesPage() {
  let serviceIndex = 0;

  return (
    <main className="overflow-hidden bg-[#080e1c] text-white">

      {/* HERO */}
      <section className="relative isolate border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_25%,rgba(45,91,153,0.24),transparent_48%),linear-gradient(125deg,#080e1c,#111e34_58%,#080e1c)]" />

        <div className="absolute -right-32 top-0 -z-10 h-[450px] w-[450px] rounded-full border border-[#c8a96e]/10" />
        <div className="absolute -right-20 top-12 -z-10 h-[330px] w-[330px] rounded-full border border-[#c8a96e]/10" />

        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-36">
          <div className="max-w-4xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#c8a96e]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
                What We Do
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Technology that moves
              <span className="block text-[#c8a96e]">
                business forward.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              From cloud infrastructure and intelligent automation to
              software engineering and digital growth, explore the
              capabilities that can help your business move forward.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#service-categories"
                className="inline-flex items-center gap-3 rounded-full bg-[#c8a96e] px-7 py-4 text-sm font-semibold text-[#101522] transition hover:bg-[#ddc18b]"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Discuss Your Project
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-20 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-[#c8a96e]">20</p>
              <p className="mt-2 text-sm text-slate-400">
                Service departments
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#c8a96e]">03</p>
              <p className="mt-2 text-sm text-slate-400">
                Core service categories
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#c8a96e]">
                Business-first
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Solution approach
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Capabilities
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              The right capabilities.
              <span className="block text-[#c8a96e]">
                A connected approach.
              </span>
            </h2>
          </div>

          <p className="max-w-2xl leading-8 text-slate-300">
            Every business has different priorities. That is why our service
            structure brings together technology, engineering, creative and
            business capabilities. Explore each department to understand
            the areas we cover and start a conversation about your needs.
          </p>
        </div>
      </section>

      {/* CATEGORY OVERVIEW */}
      <section
        id="service-categories"
        className="border-y border-white/10 bg-[#0d1627]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="mb-14">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Explore Our Expertise
            </p>
            <h2 className="text-3xl font-semibold sm:text-5xl">
              Three connected areas of expertise.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {categoryDetails.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.number}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${category.accent} p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/40 sm:p-8`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-[#c8a96e]">
                      {category.number}
                    </span>
                    <Icon
                      size={30}
                      strokeWidth={1.3}
                      className="text-[#c8a96e]"
                    />
                  </div>

                  <h3 className="mt-10 text-xl font-semibold leading-snug">
                    {category.label}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-[#c8a96e]">
                    {category.short}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-slate-300">
                    {category.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {category.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-black/10 px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL 20 SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Service Departments
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
              Discover what we can help you build.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-400">
            Explore our service areas below. Each department has its own
            page to help you understand the focus and discuss your project.
          </p>
        </div>

        <div className="space-y-20">
          {serviceGroups.map((group, groupIndex) => {
            const category = categoryDetails[groupIndex];
            const GroupIcon = category.icon;

            return (
              <div key={group.category}>
                <div className="mb-9 flex flex-col gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#c8a96e]">
                        CATEGORY {category.number}
                      </span>
                      <span className="h-px w-10 bg-[#c8a96e]/40" />
                    </div>

                    <h3 className="max-w-2xl text-2xl font-semibold sm:text-3xl">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <GroupIcon
                      size={19}
                      className="text-[#c8a96e]"
                    />
                    {group.services.length} service departments
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.services.map((service) => {
                    const Icon =
                      serviceIcons[serviceIndex % serviceIcons.length];

                    const number = String(serviceIndex + 1).padStart(
                      2,
                      "0"
                    );

                    serviceIndex += 1;

                    return (
                      <Link
                        key={service}
                        href={`/services/${slugify(service)}`}
                        className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e192b] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/50 hover:bg-[#14223a]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold tracking-widest text-[#c8a96e]">
                            {number}
                          </span>

                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c8a96e]/20 bg-[#c8a96e]/10 text-[#c8a96e] transition group-hover:bg-[#c8a96e] group-hover:text-[#101522]">
                            <Icon size={21} strokeWidth={1.6} />
                          </div>
                        </div>

                        <h4 className="mt-8 text-lg font-semibold leading-snug text-white transition group-hover:text-[#e7c98c]">
                          {service}
                        </h4>

                        <div className="mt-auto flex items-center justify-between pt-6">
                          <span className="text-xs text-slate-500">
                            Explore service
                          </span>
                          <ArrowUpRight
                            size={18}
                            className="text-[#c8a96e] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DELIVERY APPROACH */}
      <section className="border-y border-white/10 bg-[#0d1627]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <div className="mb-14 max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              How We Deliver
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              Clear thinking.
              <span className="block text-[#c8a96e]">
                Structured execution.
              </span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              A transparent approach helps align expectations, technical
              decisions and project outcomes from the first conversation.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {workingSteps.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#c8a96e]/40 pt-6"
              >
                <span className="text-sm font-semibold tracking-widest text-[#c8a96e]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY TRANSPARENCY */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Delivery Transparency
            </p>

            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              The right expectations.
              <span className="block text-[#c8a96e]">
                Before every engagement.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Not every service has the same delivery requirements.
              We discuss project scope, readiness and specialist needs
              before confirming what can be delivered.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 rounded-2xl border border-white/10 bg-[#0e192b] p-6">
              <CheckCircle2
                className="mt-1 shrink-0 text-emerald-400"
                size={22}
              />
              <div>
                <h3 className="font-semibold">Ready to Deliver</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  Capabilities currently prepared for direct delivery.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-white/10 bg-[#0e192b] p-6">
              <Sparkles
                className="mt-1 shrink-0 text-[#c8a96e]"
                size={22}
              />
              <div>
                <h3 className="font-semibold">On Request</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  Work that may require specialist coordination or
                  project-specific arrangements.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-white/10 bg-[#0e192b] p-6">
              <Lightbulb
                className="mt-1 shrink-0 text-blue-300"
                size={22}
              />
              <div>
                <h3 className="font-semibold">In Development</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  Capabilities being developed and not yet offered
                  as a confirmed delivery service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(200,169,110,0.15),transparent_65%)]" />

        <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:px-10 lg:py-32">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
            Start a Conversation
          </p>

          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Have a business challenge?
            <span className="mt-3 block text-[#c8a96e]">
              Let's find the right solution.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl leading-8 text-slate-300">
            Share your goals, project requirements or technology challenges.
            Let's discuss a practical way to move your business forward.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#c8a96e] px-8 py-4 text-sm font-semibold text-[#101522] transition hover:bg-[#ddc18b]"
            >
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
            >
              About GDA
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
