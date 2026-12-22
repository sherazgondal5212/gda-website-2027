
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Globe2,
  Lightbulb,
  MessageCircle,
  Network,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const opportunities = [
  {
    number: "01",
    title: "Cloud & DevOps Engineering",
    type: "Specialist Collaboration",
    description:
      "Connect with us if your expertise includes AWS, cloud infrastructure, Terraform, containers, CI/CD or platform engineering.",
    icon: Network,
    tags: ["AWS", "Terraform", "Docker", "CI/CD"],
  },
  {
    number: "02",
    title: "Web & Software Development",
    type: "Project-Based Collaboration",
    description:
      "We welcome developers experienced in modern websites, web applications, software engineering and digital platforms.",
    icon: Code2,
    tags: ["Next.js", "React", "TypeScript", "APIs"],
  },
  {
    number: "03",
    title: "AI & Business Automation",
    type: "Specialist Collaboration",
    description:
      "Explore opportunities in AI agents, intelligent workflows, business process automation and connected applications.",
    icon: Lightbulb,
    tags: ["AI Agents", "n8n", "Make", "Integrations"],
  },
  {
    number: "04",
    title: "Digital Growth & Creative",
    type: "Project-Based Collaboration",
    description:
      "We are interested in creative professionals working across SEO, digital marketing, branding, content and UI/UX.",
    icon: Target,
    tags: ["SEO", "UI/UX", "Branding", "Content"],
  },
];

const values = [
  {
    title: "Growth Mindset",
    description:
      "We value curiosity, continuous learning and the willingness to explore new technologies.",
  },
  {
    title: "Quality First",
    description:
      "Thoughtful execution, clear communication and attention to detail matter in every project.",
  },
  {
    title: "Global Collaboration",
    description:
      "We welcome professional connections across locations, backgrounds and areas of expertise.",
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D18] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#C8A96B]/10 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-32">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.07] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#D9BD86]">
            <Sparkles size={14} />
            Careers & Collaboration
          </div>

          <div className="mt-9 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#C8A96B]">
              Build What Comes Next
            </p>

            <h1 className="mt-5 text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
              Bring your talent.
              <span className="block text-[#C8A96B]">
                Create meaningful impact.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              At Gondal Digital Agency, we believe great digital solutions
              begin with people who are curious, committed and passionate
              about technology. Explore opportunities to connect,
              collaborate and grow with us.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#opportunities"
                className="inline-flex items-center gap-3 rounded-full bg-[#C8A96B] px-7 py-4 text-sm font-semibold text-[#080D18] transition hover:bg-[#DFC58F]"
              >
                Explore Opportunities
                <ArrowUpRight size={17} />
              </a>

              <a
                href="mailto:info@gondaldigitalagency.com?subject=Career%20and%20Collaboration%20Inquiry"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-[#C8A96B] hover:text-[#D9BD86]"
              >
                Introduce Yourself
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <Globe2 className="text-[#C8A96B]" size={23} />
              <p className="mt-4 font-semibold">Global Connections</p>
              <p className="mt-2 text-sm text-slate-500">
                Connect across borders and time zones.
              </p>
            </div>
            <div>
              <Lightbulb className="text-[#C8A96B]" size={23} />
              <p className="mt-4 font-semibold">Technology & Innovation</p>
              <p className="mt-2 text-sm text-slate-500">
                Explore modern tools and new ideas.
              </p>
            </div>
            <div>
              <Users className="text-[#C8A96B]" size={23} />
              <p className="mt-4 font-semibold">Professional Collaboration</p>
              <p className="mt-2 text-sm text-slate-500">
                Build meaningful working relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-28">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
            Working With GDA
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            Different skills. One shared ambition.
          </h2>
        </div>

        <div className="md:pt-8">
          <p className="leading-8 text-slate-400">
            GDA works across technology, digital platforms and business
            solutions. Our collaboration approach is designed to connect
            the right expertise with the right opportunities.
          </p>
          <p className="mt-5 leading-8 text-slate-400">
            Depending on project requirements, opportunities may involve
            freelance specialists, independent professionals and
            project-based collaborators. All engagements are subject to
            project scope, availability and mutual agreement.
          </p>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section id="opportunities" className="border-y border-white/10 bg-[#0B1220]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
              Areas of Collaboration
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Where your expertise can contribute.
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Explore the professional disciplines connected with our
              services and project ecosystem.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {opportunities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="rounded-2xl border border-white/10 bg-[#101A2B] p-7 transition duration-300 hover:border-[#C8A96B]/50 md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C8A96B]/20 bg-[#C8A96B]/10 text-[#D9BD86]">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs tracking-widest text-slate-600">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.17em] text-[#C8A96B]">
                    {item.type}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`mailto:info@gondaldigitalagency.com?subject=${encodeURIComponent(
                      `Collaboration Inquiry - ${item.title}`
                    )}`}
                    className="mt-8 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-[#D9BD86] transition hover:text-white"
                  >
                    Discuss Collaboration
                    <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
            What We Value
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            The mindset behind meaningful work.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="border-l border-[#C8A96B]/50 pl-7"
            >
              <p className="text-sm font-medium text-[#C8A96B]">
                0{index + 1}
              </p>
              <h3 className="mt-5 text-xl font-semibold">{value.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="border-y border-white/10 bg-[#0B1220]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
              How to Connect
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              A clear way to introduce your expertise.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Share Your Profile",
                text: "Introduce yourself, your professional background and your area of expertise.",
              },
              {
                title: "Discuss the Opportunity",
                text: "We can review relevant skills, availability and potential project requirements.",
              },
              {
                title: "Explore Collaboration",
                text: "If there is a suitable match, discuss scope, responsibilities and engagement terms.",
              },
            ].map((step, index) => (
              <div key={step.title}>
                <p className="text-sm font-medium text-[#C8A96B]">
                  STEP 0{index + 1}
                </p>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#C8A96B]/25 bg-[#111C2D] px-7 py-16 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#C8A96B]/10 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8A96B]/30 bg-[#C8A96B]/10 text-[#D9BD86]">
              <BriefcaseBusiness size={25} />
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
              Start a Conversation
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold md:text-5xl">
              Your next opportunity could start here.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
              Share your profile, portfolio or professional introduction.
              We welcome relevant inquiries from people interested in
              collaborating with GDA.
            </p>

            <a
              href="mailto:info@gondaldigitalagency.com?subject=Career%20and%20Collaboration%20Inquiry"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C8A96B] px-8 py-4 text-sm font-semibold text-[#080D18] transition hover:bg-[#DFC58F]"
            >
              Contact GDA
              <ArrowUpRight size={17} />
            </a>

            <p className="mt-6 text-sm text-slate-500">
              info@gondaldigitalagency.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
