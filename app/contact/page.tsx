
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Globe,
  Clock3,
  Send,
  ShieldCheck,
  Building2,
} from "lucide-react";

const phone = "+923088001980";
const email = "info@gondaldigitalagency.com";
const website = "https://www.gondaldigitalagency.com";
const whatsapp = `https://wa.me/923088001980?text=${encodeURIComponent(
  "Hello Gondal Digital Agency! I would like to discuss a project and learn more about your services."
)}`;

const services = [
  "Cloud & DevOps Engineering",
  "Web & Software Development",
  "AI Automation & AI Business Solutions",
  "E-commerce & Digital Platforms",
  "Digital Marketing & SEO",
  "UI/UX & Creative Design",
  "Other / Not Sure Yet",
];

const budgets = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $3,000",
  "$3,000 – $5,000",
  "$5,000+",
  "Let's Discuss",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080F1C] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,163,104,0.13),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 md:px-10 md:pb-28 md:pt-32">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#C9AD7A]/30 bg-[#C9AD7A]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#DCC69F]">
            <span className="h-2 w-2 rounded-full bg-[#DCC69F]" />
            Let's Build Something Great
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
                Let's start a
                <span className="block text-[#D6BD91]">
                  conversation.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
                Have a project, business challenge, or an idea worth
                building? Tell us what you have in mind. Gondal Digital
                Agency is ready to explore the right digital solution
                with you.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-3 rounded-full bg-[#D6BD91] px-7 py-4 text-sm font-semibold text-[#101827] transition hover:bg-[#E7D3AF]"
                >
                  Start Your Project
                  <ArrowRight size={17} />
                </a>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#25D366] hover:text-[#25D366]"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-7 md:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6BD91]">
                Direct Connection
              </p>

              <h2 className="mt-5 text-2xl font-semibold">
                Good projects begin with a conversation.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Reach out through your preferred channel. Share your
                requirements and we will discuss the next steps.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <Clock3 className="text-[#D6BD91]" size={19} />
                <span className="text-sm text-slate-300">
                  International inquiries welcome
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6BD91]">
            Get in Touch
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Connect with our team.
          </h2>
          <p className="mt-5 leading-8 text-slate-400">
            Choose the contact method that works best for you.
            We welcome project inquiries and business collaborations.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${phone}`}
            className="group rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition hover:-translate-y-1 hover:border-[#D6BD91]/50"
          >
            <Phone className="text-[#D6BD91]" size={25} />
            <h3 className="mt-7 font-semibold">Call Us</h3>
            <p className="mt-3 text-sm text-slate-400">
              +92 308 8001980
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#D6BD91]">
              Call Now <ArrowUpRight size={15} />
            </span>
          </a>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition hover:-translate-y-1 hover:border-[#25D366]/50"
          >
            <MessageCircle className="text-[#25D366]" size={25} />
            <h3 className="mt-7 font-semibold">WhatsApp</h3>
            <p className="mt-3 text-sm text-slate-400">
              Direct business chat
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#25D366]">
              Start Chat <ArrowUpRight size={15} />
            </span>
          </a>

          <a
            href={`mailto:${email}`}
            className="group rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition hover:-translate-y-1 hover:border-[#D6BD91]/50"
          >
            <Mail className="text-[#D6BD91]" size={25} />
            <h3 className="mt-7 font-semibold">Email Us</h3>
            <p className="mt-3 break-all text-sm text-slate-400">
              {email}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#D6BD91]">
              Send Email <ArrowUpRight size={15} />
            </span>
          </a>

          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-7">
            <MapPin className="text-[#D6BD91]" size={25} />
            <h3 className="mt-7 font-semibold">Our Location</h3>
            <p className="mt-3 text-sm text-slate-400">
              Islamabad, Pakistan
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#D6BD91]">
              Global Reach <Globe size={15} />
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="border-y border-white/10 bg-[#0D1727]"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6BD91]">
              Project Inquiry
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              Tell us about
              <span className="block text-[#D6BD91]">
                your next project.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Provide a few details about your goals, requirements,
              and expectations. The information will be prepared
              in an email for you to send.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 text-[#D6BD91]" size={21} />
                <div>
                  <h3 className="font-medium">Clear Communication</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Discuss requirements and scope before moving forward.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Building2 className="mt-1 text-[#D6BD91]" size={21} />
                <div>
                  <h3 className="font-medium">Business-Focused Solutions</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Explore practical solutions aligned with your goals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            action={`mailto:${email}`}
            method="GET"
            encType="text/plain"
            className="rounded-3xl border border-white/10 bg-[#101C2E] p-6 md:p-9"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  name="Name"
                  type="text"
                  placeholder="Your full name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D6BD91]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Business Email *
                </label>
                <input
                  id="email"
                  name="Email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D6BD91]"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Company / Organization
                </label>
                <input
                  id="company"
                  name="Company"
                  type="text"
                  placeholder="Company name"
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D6BD91]"
                />
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Country
                </label>
                <input
                  id="country"
                  name="Country"
                  type="text"
                  placeholder="Your country"
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D6BD91]"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Service Required *
                </label>
                <select
                  id="service"
                  name="Service"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-slate-300 outline-none focus:border-[#D6BD91]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="budget"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Estimated Budget
                </label>
                <select
                  id="budget"
                  name="Budget"
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm text-slate-300 outline-none focus:border-[#D6BD91]"
                >
                  <option value="" disabled>
                    Select your budget
                  </option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="details"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Project Details *
                </label>
                <textarea
                  id="details"
                  name="Project Details"
                  rows={6}
                  required
                  placeholder="Tell us about your project, business goals, requirements and expected timeline..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#091322] px-4 py-3.5 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 focus:border-[#D6BD91]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D6BD91] px-7 py-4 text-sm font-semibold text-[#101827] transition hover:bg-[#E7D3AF]"
            >
              Prepare Email Inquiry
              <Send size={17} />
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-slate-500">
              This form opens your default email application. It does
              not directly submit information to a server.
            </p>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center md:px-10 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6BD91]">
          Your Next Step Starts Here
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          Let's turn your ideas into
          <span className="text-[#D6BD91]"> meaningful digital solutions.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
          Connect with Gondal Digital Agency to explore your next
          technology, automation, or digital growth project.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-sm font-semibold text-[#062B18] transition hover:bg-[#45E17D]"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D6BD91] hover:text-[#D6BD91]"
          >
            Email Our Agency
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 transition hover:text-[#D6BD91]"
          >
            www.gondaldigitalagency.com
          </a>
        </div>
      </section>
    </main>
  );
}
