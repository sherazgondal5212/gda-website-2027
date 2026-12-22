import Link from "next/link";
const columns = [
  { title: "Company", links: [["About us","/about"],["Careers","/careers"],["Contact","/contact"]] },
  { title: "Explore", links: [["Services","/services"],["Industries","/industries"],["Portfolio","/portfolio"]] },
  { title: "Resources", links: [["Insights","/insights"],["Products & Solutions","/products"]] },
  { title: "Connect", links: [["Email us","mailto:info@gondaldigitalagency.com"],["LinkedIn","https://www.linkedin.com/company/gondal-digital-agency/"]] }
];
export function SiteFooter() {
  return <footer className="border-t border-white/10 bg-[#040a13] pt-16">
    <div className="container">
      <div className="grid gap-10 pb-14 md:grid-cols-[1.5fr_2fr]">
        <div><div className="eyebrow">Gondal Digital Agency</div><h2 className="mt-4 max-w-sm text-3xl font-semibold leading-tight">Innovating Today.<br/><span className="gold-text">Building Tomorrow.</span></h2><p className="muted mt-4 max-w-sm text-sm">Technology and digital capabilities for businesses building what comes next.</p><a className="mt-5 inline-block text-sm text-[#e7c98c]" href="mailto:info@gondaldigitalagency.com">info@gondaldigitalagency.com</a></div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">{columns.map(c=><div key={c.title}><h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">{c.title}</h3><div className="grid gap-3">{c.links.map(([label,href])=><Link className="footer-link" key={href} href={href}>{label}</Link>)}</div></div>)}</div>
      </div>
      <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-[#77869a] sm:flex-row"><span>© {new Date().getFullYear()} Gondal Digital Agency. All rights reserved.</span><span>Built with clarity, care and purpose.</span></div>
    </div>
  </footer>;
}
