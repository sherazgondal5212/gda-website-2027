
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Globe2,
  Lightbulb,
  LockKeyhole,
  Search,
  ShoppingBag,
  Sparkles,
  Workflow,
} from "lucide-react";

const topics = [
  {
    number: "01",
    category: "Cloud & DevOps",
    title: "Building scalable cloud infrastructure",
    description:
      "Explore cloud architecture, AWS infrastructure, automation, deployment strategies and the foundations of scalable digital systems.",
    icon: Cloud,
    tags: ["AWS", "Cloud Architecture", "DevOps"],
    href: "/services",
  },
  {
    number: "02",
    category: "Artificial Intelligence",
    title: "The future of AI-powered business",
    description:
      "Understand how AI agents, intelligent workflows and automation can help businesses improve everyday operations.",
    icon: BrainCircuit,
    tags: ["AI Agents", "Automation", "Business AI"],
    href: "/services",
  },
  {
    number: "03",
    category: "Web & Software",
    title: "Creating modern digital experiences",
    description:
      "Discover modern web technologies, application architecture, user experience and digital product development.",
    icon: Code2,
    tags: ["Web Development", "Software", "UX"],
    href: "/services",
  },
  {
    number: "04",
    category: "Cybersecurity",
    title: "Building security into digital systems",
    description:
      "Explore practical security principles, access control, secure development and ways to protect digital infrastructure.",
    icon: LockKeyhole,
    tags: ["Security", "DevSecOps", "IAM"],
    href: "/services",
  },
  {
    number: "05",
    category: "E-commerce",
    title: "Building better online commerce experiences",
    description:
      "Learn about digital storefronts, customer journeys, e-commerce platforms and connected business operations.",
    icon: ShoppingBag,
    tags: ["E-commerce", "Digital Stores", "Growth"],
    href: "/services",
  },
  {
    number: "06",
    category: "Digital Strategy",
    title: "Turning technology into business value",
    description:
      "Explore digital transformation, technology planning and practical ways to align digital solutions with business goals.",
    icon: Lightbulb,
    tags: ["Strategy", "Innovation", "Digital Growth"],
    href: "/services",
  },
  {
    number: "07",
    category: "Data & Analytics",
    title: "Making better decisions with business data",
    description:
      "Understand data platforms, reporting, dashboards and the role of useful insights in business decision-making.",
    icon: Database,
    tags: ["Analytics", "Dashboards", "Data"],
    href: "/services",
  },
  {
    number: "08",
    category: "Business Automation",
    title: "Connecting tools and automating workflows",
    description:
      "Explore connected applications, workflow automation and practical ways to reduce repetitive business processes.",
    icon: Workflow,
    tags: ["n8n", "Integrations", "Workflows"],
    href: "/services",
  },
  {
    number: "09",
    category: "Digital Marketing",
    title: "Growing visibility in a digital-first world",
    description:
      "Discover search visibility, content strategy, website performance and the foundations of sustainable online growth.",
    icon: Search,
    tags: ["SEO", "Content", "Digital Marketing"],
    href: "/services",
  },
];

const principles = [
  {
    title: "Practical Knowledge",
    description:
      "Technology explained through real-world concepts, implementation approaches and useful examples.",
  },
  {
    title: "Business Perspective",
    description:
      "Connecting technical decisions with business objectives, customer needs and long-term value.",
  },
  {
    title: "Continuous Learning",
    description:
      "Exploring emerging technologies, evolving practices and the ideas shaping digital transformation.",
  },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D18] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#C8A96B]/10 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-32">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.07] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#D9BD86]">
            <Sparkles size={14} />
            Knowledge • Technology • Innovation
          </div>

          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96B]">
              GDA Insights
            </p>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
              Ideas that move
              <span className="block text-[#C8A96B]">
                technology forward.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Explore perspectives on cloud engineering, artificial
              intelligence, software development and digital business.
              Discover ideas that help organizations understand technology
              and make smarter digital decisions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#explore"
                className="inline-flex items-center gap-3 rounded-full bg-[#C8A96B] px-7 py-4 text-sm font-semibold text-[#080D18] transition hover:bg-[#DFC58F]"
              >
                Explore Insights
                <ArrowUpRight size={17} />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#C8A96B] hover:text-[#D9BD86]"
              >
                Discuss an Idea
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-20 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-[#C8A96B]">01</p>
              <p className="mt-2 text-sm text-slate-400">
                Technology-led thinking
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#C8A96B]">02</p>
              <p className="mt-2 text-sm text-slate-400">
                Business-focused perspectives
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#C8A96B]">03</p>
              <p className="mt-2 text-sm text-slate-400">
                Ideas for digital growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-28">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
            The GDA Perspective
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            Technology is more than tools. It is a way forward.
          </h2>
        </div>

        <div className="md:pt-8">
          <p className="text-base leading-8 text-slate-400">
            The digital landscape is constantly evolving. Businesses need
            more than access to technology — they need clarity about what
            to adopt, how solutions work and where meaningful opportunities
            exist.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-400">
            GDA Insights is our knowledge space for exploring technology,
            digital systems and business innovation. Our focus is on useful
            perspectives that make complex ideas easier to understand.
          </p>
        </div>
      </section>

      {/* TOPICS */}
      <section id="explore" className="border-y border-white/10 bg-[#0B1220]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
                Explore Knowledge
              </p>
              <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
                Explore our topics.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-400">
                Discover the technology and business areas shaping the
                modern digital world.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Technology perspectives across multiple disciplines
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <article
                  key={topic.number}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#101A2B] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/50 hover:bg-[#142036]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C8A96B]/20 bg-[#C8A96B]/10 text-[#D9BD86]">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs tracking-widest text-slate-600">
                      {topic.number}
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.17em] text-[#C8A96B]">
                    {topic.category}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
                    {topic.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                    {topic.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {topic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={topic.href}
                    className="mt-7 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-[#D9BD86] transition group-hover:text-white"
                  >
                    Explore Area
                    <ArrowUpRight
                      size={16}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
            Our Knowledge Approach
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            Useful thinking. Clear direction.
          </h2>
          <p className="mt-5 leading-8 text-slate-400">
            We believe technology knowledge should be understandable,
            relevant and connected to real business challenges.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="border-l border-[#C8A96B]/50 pl-7"
            >
              <p className="text-sm font-medium text-[#C8A96B]">
                0{index + 1}
              </p>
              <h3 className="mt-5 text-xl font-semibold">
                {principle.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 md:px-10 md:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#C8A96B]/25 bg-[#111C2D] px-7 py-16 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#C8A96B]/10 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8A96B]/30 bg-[#C8A96B]/10 text-[#D9BD86]">
              <BookOpen size={25} />
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
              Continue the Conversation
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold md:text-5xl">
              Have a digital challenge worth exploring?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
              Let's discuss your ideas, technology requirements and
              opportunities to build better digital solutions.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C8A96B] px-8 py-4 text-sm font-semibold text-[#080D18] transition hover:bg-[#DFC58F]"
            >
              Connect with GDA
              <Globe2 size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
