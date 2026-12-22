export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="hero-bg border-b border-white/10 py-24 md:py-32"><div className="container">
    <div className="eyebrow">{eyebrow}</div><h1 className="section-title mt-5 max-w-4xl">{title}</h1><p className="muted mt-6 max-w-2xl text-base md:text-lg">{description}</p>
  </div></section>;
}
