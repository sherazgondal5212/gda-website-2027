
const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "We explore practical technologies and modern approaches to solve evolving business challenges.",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "We value thoughtful planning, clean implementation, testing and continuous improvement.",
  },
  {
    number: "03",
    title: "Transparency",
    description:
      "Clear communication, realistic expectations and honest project updates guide our work.",
  },
  {
    number: "04",
    title: "Security",
    description:
      "We consider security, responsible access and data protection throughout the solution lifecycle.",
  },
  {
    number: "05",
    title: "Collaboration",
    description:
      "We work with clients to understand their goals and develop solutions around their needs.",
  },
  {
    number: "06",
    title: "Growth",
    description:
      "We build with maintainability and future business requirements in mind.",
  },
];

const services = [
  {
    number: "01",
    title: "Cloud & DevOps Engineering",
    description:
      "Cloud infrastructure, automation, CI/CD workflows and modern deployment practices.",
  },
  {
    number: "02",
    title: "AI Automation & AI Business Solutions",
    description:
      "Intelligent workflows, AI agents and business process automation.",
  },
  {
    number: "03",
    title: "Software & Web Development",
    description:
      "Modern digital experiences, web applications and custom software solutions.",
  },
  {
    number: "04",
    title: "Digital Business Solutions",
    description:
      "Technology consulting, digital transformation and connected business experiences.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, challenges and project requirements.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We define the solution, technology choices, scope and implementation roadmap.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop and configure the solution with attention to quality and security.",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "We test functionality, review results and address issues before delivery.",
  },
  {
    number: "05",
    title: "Improve",
    description:
      "We identify opportunities for refinement, maintenance and future growth.",
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-8 bg-[#c8a96e]" />
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c8a96e]">
        {children}
      </span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#080e1c] text-white">

      {/* HERO */}
      <section className="relative isolate border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(51,82,135,0.25),transparent_48%),linear-gradient(120deg,#080e1c,#101c32_65%,#080e1c)]" />
        <div className="absolute right-[-10%] top-10 -z-10 h-80 w-80 rounded-full border border-[#c8a96e]/10" />
        <div className="absolute right-[-5%] top-20 -z-10 h-64 w-64 rounded-full border border-[#c8a96e]/10" />

        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-12 lg:py-36">
          <div>
            <SectionLabel>About Gondal Digital Agency</SectionLabel>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              Technology with purpose.
              <span className="mt-2 block text-[#c8a96e]">
                Solutions built for tomorrow.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              We help businesses navigate the digital world through cloud
              engineering, AI automation, software development and modern
              digital solutions. Our focus is simple: understand real
              challenges and turn technology into meaningful progress.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/services"
                className="inline-flex items-center gap-3 rounded-full bg-[#c8a96e] px-7 py-4 text-sm font-semibold text-[#101522] transition hover:bg-[#ddc18b]"
              >
                Explore Our Services <ArrowIcon />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
              >
                Let's Talk <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2rem] bg-[#c8a96e]/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-[#111d31]/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <span className="text-sm font-semibold tracking-[0.2em] text-[#c8a96e]">
                  GDA
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                  Digital Solutions
                </span>
              </div>

              <div className="py-12 text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-[#c8a96e]/40 bg-[#c8a96e]/10">
                  <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    className="h-14 w-14 text-[#c8a96e]"
                    aria-hidden="true"
                  >
                    <path
                      d="M32 7 54 19.5v25L32 57 10 44.5v-25L32 7Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m20 25 12-7 12 7v14l-12 7-12-7V25Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M20 25 32 32l12-7M32 32v14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <h2 className="mt-7 text-3xl font-semibold tracking-tight">
                  Gondal Digital Agency
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Cloud. AI. Software. Digital Innovation.
                </p>
              </div>

              <div className="grid grid-cols-3 border-t border-white/10 pt-6 text-center">
                <div>
                  <p className="text-sm font-semibold text-white">Cloud</p>
                  <p className="mt-1 text-xs text-slate-500">Engineering</p>
                </div>
                <div className="border-x border-white/10">
                  <p className="text-sm font-semibold text-white">AI</p>
                  <p className="mt-1 text-xs text-slate-500">Automation</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Digital</p>
                  <p className="mt-1 text-xs text-slate-500">Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Built around a belief in the power of technology.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-slate-300">
            <p>
              Gondal Digital Agency was established with an ambition to make
              technology more useful, accessible and valuable for businesses.
              We believe that digital progress should solve real problems,
              not simply follow trends.
            </p>
            <p>
              As technology evolves, businesses need solutions that can
              adapt. From cloud infrastructure and DevOps practices to
              intelligent automation and software experiences, we focus on
              connecting technology with practical business objectives.
            </p>
            <p>
              Our approach is built on continuous learning, thoughtful
              execution, collaboration and a commitment to delivering work
              that can be understood, tested and improved.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="border-y border-white/10 bg-[#0d1627]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-28">
          <div>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              A technology-focused agency with a business-first mindset.
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-slate-300">
              We bring together modern technology disciplines to help
              businesses plan, build and improve their digital capabilities.
              Our work is guided by business requirements, technical
              understanding and responsible implementation.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-300">
              Whether the objective is to modernize infrastructure, automate
              repetitive workflows or create a digital product, we believe
              every solution should have a clear purpose and a defined path
              to delivery.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <SectionLabel>Our Direction</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
          Guided by purpose. Focused on progress.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#111d31] p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Mission
            </span>
            <h3 className="mt-6 text-2xl font-semibold">
              Make technology work for business.
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              Our mission is to help businesses solve practical challenges
              through reliable digital solutions, modern engineering,
              responsible AI automation and collaborative execution.
            </p>
          </div>

          <div className="rounded-3xl border border-[#c8a96e]/30 bg-[linear-gradient(145deg,#17243a,#101a2b)] p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a96e]">
              Our Vision
            </span>
            <h3 className="mt-6 text-2xl font-semibold">
              Enable a smarter digital future.
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              Our vision is to become a trusted technology partner for
              businesses seeking to innovate, modernize and grow in an
              increasingly connected digital economy.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-y border-white/10 bg-[#0d1627]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <SectionLabel>What We Do</SectionLabel>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
              Technology capabilities for modern businesses.
            </h2>
            <a
              href="/services"
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#c8a96e] hover:text-white"
            >
              View All Services <ArrowIcon />
            </a>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#111d31] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#c8a96e]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#c8a96e]">
                    {service.number}
                  </span>
                  <span className="text-slate-500 transition group-hover:text-[#c8a96e]">
                    <ArrowIcon />
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <SectionLabel>Our Core Values</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
          The principles behind every decision.
        </h2>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.number} className="border-t border-white/15 pt-6">
              <span className="text-sm font-semibold tracking-widest text-[#c8a96e]">
                {value.number}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{value.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-y border-white/10 bg-[#0d1627]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
            A thoughtful process from idea to improvement.
          </h2>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <div key={step.number} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c8a96e]/40 text-sm font-semibold text-[#c8a96e]">
                  {step.number}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY GDA */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionLabel>Why Choose GDA</SectionLabel>
            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              More than technology. A focus on meaningful outcomes.
            </h2>
            <p className="mt-7 leading-8 text-slate-300">
              Choosing a technology partner means choosing how your ideas
              will be understood, developed and improved. We aim to make
              that process clear, collaborative and focused on your business
              objectives.
            </p>
          </div>

          <div className="space-y-5">
            {[
              "Solutions aligned with your business objectives",
              "Modern and adaptable technology approaches",
              "Attention to security and maintainability",
              "Transparent communication and collaboration",
              "Testing, documentation and continuous improvement",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111d31] p-5"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c8a96e]/15 text-[#c8a96e]">
                  ✓
                </span>
                <p className="leading-7 text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate border-t border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(200,169,110,0.13),transparent_60%)]" />
        <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:px-10 lg:py-32">
          <SectionLabel>Let's Build Something Meaningful</SectionLabel>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Have a vision for your business?
            <span className="mt-3 block text-[#c8a96e]">
              Let's bring it to life.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl leading-8 text-slate-300">
            Tell us about your goals, challenges or next digital project.
            Let's explore how the right technology can move your business
            forward.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#c8a96e] px-8 py-4 text-sm font-semibold text-[#101522] transition hover:bg-[#ddc18b]"
            >
              Start a Conversation <ArrowIcon />
            </a>
            <a
              href="mailto:info@gondaldigitalagency.com"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold transition hover:border-[#c8a96e] hover:text-[#c8a96e]"
            >
              Email GDA <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
