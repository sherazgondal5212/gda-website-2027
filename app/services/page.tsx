import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { serviceGroups, slugify } from "@/data/services";
export const metadata = { title: "Services" };
export default function Services(){return <><PageHero eyebrow="Capabilities" title="Technology and digital services, connected around your goals." description="Explore our service areas. Availability is discussed transparently according to project scope, readiness and specialist requirements."/><section className="section"><div className="container space-y-16">{serviceGroups.map(group=><div key={group.category}><h2 className="mb-7 text-2xl font-semibold text-[#e7c98c]">{group.category}</h2><div className="grid-cards">{group.services.map(s=><Link href={`/services/${slugify(s)}`} className="service-card group" key={s}><div className="flex items-center justify-between"><span className="eyebrow">Service area</span><ArrowUpRight className="text-[#c9a45c]" size={18}/></div><h3>{s}</h3><p className="muted text-xs">Discuss scope and delivery readiness</p></Link>)}</div></div>)}</div></section></>}
