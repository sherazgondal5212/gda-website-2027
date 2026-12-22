import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cloud, ShieldCheck, BrainCircuit, Code2, Layers3, Compass } from "lucide-react";
import { serviceGroups, slugify } from "@/data/services";

const capabilities = [
  { icon: Cloud, title: "Cloud & DevOps", text: "Cloud foundations, infrastructure automation and delivery workflows." },
  { icon: BrainCircuit, title: "AI & Automation", text: "Practical AI-enabled workflows that help teams work smarter." },
  { icon: ShieldCheck, title: "Security-minded", text: "Thoughtful security practices built into technology decisions." },
  { icon: Code2, title: "Software Engineering", text: "Digital products and web experiences designed around real needs." }
];
export default function Home() {
  return <div className="site-shell">
    <section className="hero-bg relative min-h-[690px] overflow-hidden border-b border-white/10">
      <div className="container grid min-h-[690px] items-center gap-10 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div className="relative z-10"><div className="eyebrow">Technology · Cloud · AI · Digital</div>
          <h1 className="display mt-7 max-w-3xl">Innovating Today.<br/><span className="gold-text">Building Tomorrow.</span></h1>
          <p className="muted mt-7 max-w-xl text-lg">We bring technology, cloud and digital capabilities together to help ambitious businesses move forward with confidence.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/contact">Start a Conversation <ArrowUpRight size={16}/></Link><Link className="btn btn-ghost" href="/services">Explore Our Services <ArrowRight size={16}/></Link></div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[.16em] text-[#91a1b5]"><span>A considered approach</span><span>·</span><span>Built around your goals</span><span>·</span><span>Designed for what&apos;s next</span></div>
        </div>
        <div className="relative flex items-center justify-center py-8"><div className="absolute h-[420px] w-[420px] rounded-full bg-[#2c6792]/10 blur-3xl"/><div className="orb"/><div className="absolute bottom-8 right-0 border border-white/15 bg-[#07162b]/75 px-5 py-4 backdrop-blur"><div className="eyebrow">Our philosophy</div><p className="mt-1 text-sm">Technology with purpose.</p></div></div>
      </div>
    </section>
    <section className="border-b border-white/10 bg-[#081321] py-7"><div className="container flex flex-wrap justify-between gap-4 text-xs uppercase tracking-[.17em] text-[#aab6c5]"><span>Cloud & Infrastructure</span><span>AI & Automation</span><span>Software & Products</span><span>Digital Growth</span></div></section>
    <section className="section"><div className="container"><div className="max-w-2xl"><div className="eyebrow">What we bring together</div><h2 className="section-title mt-4">Connected capabilities.<br/><span className="gold-text">Clear business purpose.</span></h2><p className="muted mt-5">A thoughtful mix of engineering and digital expertise to help solve business challenges and create new opportunities.</p></div>
      <div className="mt-12 grid-cards">{capabilities.map(({icon:Icon,title,text})=><div className="service-card" key={title}><Icon className="text-[#d9b875]" size={25}/><h3>{title}</h3><p className="muted text-sm">{text}</p></div>)}</div>
    </div></section>
    <section className="section bg-[#081321]"><div className="container"><div className="flex flex-wrap items-end justify-between gap-6"><div><div className="eyebrow">Our services</div><h2 className="section-title mt-4">A broad view of <span className="gold-text">what&apos;s possible.</span></h2></div><Link href="/services" className="btn btn-ghost">View all services <ArrowRight size={15}/></Link></div>
      <div className="mt-12 grid gap-8 md:grid-cols-3">{serviceGroups.map(group=><div key={group.category}><h3 className="mb-5 border-b border-[#c9a45c]/40 pb-4 text-sm font-semibold text-[#e7c98c]">{group.category}</h3><div className="grid gap-3">{group.services.slice(0,4).map(s=><Link key={s} href={`/services/${slugify(s)}`} className="flex items-center justify-between gap-3 text-sm text-[#c0cad7] hover:text-[#e7c98c]"><span>{s}</span><ArrowUpRight size={14}/></Link>)}</div></div>)}</div>
    </div></section>
    <section className="section"><div className="container grid items-center gap-10 lg:grid-cols-[1fr_.8fr]"><div><div className="eyebrow">Selected work & learning</div><h2 className="section-title mt-4">Engineering ideas into <span className="gold-text">working systems.</span></h2><p className="muted mt-5 max-w-xl">Explore practical, self-directed engineering projects that demonstrate our approach to cloud infrastructure, automation and modern delivery. Project descriptions distinguish learning and portfolio work from paid client engagements.</p><Link className="btn btn-primary mt-8" href="/portfolio">Explore the portfolio <ArrowUpRight size={15}/></Link></div><div className="panel p-8 md:p-10"><Layers3 className="text-[#d9b875]" size={30}/><div className="eyebrow mt-8">Build with intention</div><h3 className="mt-3 text-2xl font-semibold">From architecture to evidence.</h3><p className="muted mt-4 text-sm">We value clear decisions, tested implementations and transparent documentation—not empty claims.</p></div></div></section>
    <section className="section bg-[#081321]"><div className="container panel flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center md:p-12"><div><div className="eyebrow">Have a challenge in mind?</div><h2 className="mt-3 text-3xl font-semibold md:text-4xl">Let&apos;s make your next move <span className="gold-text">a considered one.</span></h2><p className="muted mt-3 max-w-xl text-sm">Tell us what you are trying to achieve. We will start with the problem, not a pre-packaged pitch.</p></div><Link className="btn btn-primary shrink-0" href="/contact">Discuss a project <ArrowUpRight size={15}/></Link></div></section>
  </div>;
}
