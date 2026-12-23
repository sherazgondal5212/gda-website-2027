
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Us | Gondal Digital Agency" },
  description:
    "Discover Gondal Digital Agency — a global-minded digital solutions agency based in Islamabad, Pakistan.",
};

const facts = [
  { icon: "▦", label: "Established", value: "2021" },
  { icon: "◆", label: "Location", value: "Islamabad, Pakistan" },
  { icon: "◎", label: "Market focus", value: "Global businesses" },
];

const services = [
  {
    icon: "☁",
    title: "Cloud and DevOps engineering",
    description:
      "Cloud infrastructure, CI/CD, automation, containers and modern deployment.",
  },
  {
    icon: "</>",
    title: "Web and software development",
    description:
      "Websites, applications and digital platforms built around business needs.",
  },
  {
    icon: "▦",
    title: "AI automation and business solutions",
    description:
      "Intelligent workflows and AI-powered processes.",
  },
  {
    icon: "↗",
    title: "Digital growth and creative",
    description:
      "Marketing, SEO, e-commerce, user experience and creative work.",
  },
];

const values = [
  {
    icon: "◎",
    title: "Purpose before technology",
    description:
      "We begin with the business challenge and then choose what makes sense.",
  },
  {
    icon: "◇",
    title: "Clarity and transparency",
    description:
      "Clear communication, realistic expectations and honest discussions.",
  },
  {
    icon: "♧",
    title: "Continuous innovation",
    description:
      "We explore modern tools to find better solutions.",
  },
  {
    icon: "⇄",
    title: "Long-term thinking",
    description:
      "We value maintainable, adaptable and practical solutions.",
  },
];

const steps = [
  "Understand the business objective",
  "Define scope and requirements",
  "Select suitable technologies",
  "Plan implementation and delivery",
  "Review, test and refine",
];

const css = `
.ab{
  --navy:#061326;
  --navy2:#0b1d35;
  --navy3:#102744;
  --gold:#d8b574;
  --gold2:#f3d69c;
  --white:#ffffff;
  --muted:#bdc9d8;
  --line:rgba(216,181,116,.24);
  background:var(--navy);
  color:var(--white);
  font-family:Arial,Helvetica,sans-serif;
  overflow:hidden;
  line-height:1.65;
}
.ab *{box-sizing:border-box}
.ab .wrap{width:min(1160px,calc(100% - 48px));margin:auto}

.ab .gold{color:var(--gold2)}
.ab .eyebrow{
  color:var(--gold);
  text-transform:uppercase;
  letter-spacing:3px;
  font-size:12px;
  font-weight:700;
  margin-bottom:15px;
}
.ab .section-title{
  font-family:Georgia,serif;
  font-size:clamp(27px,3vw,39px);
  line-height:1.2;
  letter-spacing:-.7px;
  margin-bottom:30px;
}
.ab .section-title:after{
  content:"";
  display:block;
  width:55px;
  height:3px;
  margin-top:15px;
  background:linear-gradient(90deg,var(--gold2),#b78b48);
}
.ab .btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  padding:13px 22px;
  border-radius:30px;
  border:1px solid var(--gold);
  text-decoration:none;
  font-weight:700;
  font-size:14px;
  color:var(--gold2);
  transition:.25s;
  margin:0 10px 8px 0;
}
.ab .btn:hover{transform:translateY(-3px);background:rgba(216,181,116,.12)}
.ab .btn.primary{
  background:linear-gradient(135deg,#f3d69c,#c99c53);
  color:#081629;
  border-color:transparent;
  box-shadow:0 5px 22px rgba(216,181,116,.15);
}
.ab .btn.primary:hover{box-shadow:0 8px 30px rgba(216,181,116,.3)}

.ab .hero{
  position:relative;
  min-height:355px;
  display:flex;
  align-items:center;
  overflow:hidden;
  background:
    radial-gradient(ellipse at 80% 55%,rgba(26,83,139,.25),transparent 45%),
    linear-gradient(110deg,#061326 30%,#071a32 100%);
  border-bottom:2px solid var(--gold);
}
.ab .hero-content{position:relative;z-index:2;padding:65px 0 75px}
.ab .hero h1{
  max-width:590px;
  font-family:Georgia,serif;
  font-size:clamp(39px,5vw,64px);
  line-height:1.08;
  letter-spacing:-1.5px;
  margin-bottom:20px;
}
.ab .hero h1 span{color:var(--gold2)}
.ab .hero p{
  max-width:540px;
  color:#d1dae6;
  font-size:16px;
  margin-bottom:26px;
}
.ab .globe{
  position:absolute;
  width:480px;
  height:480px;
  border:1px solid rgba(216,181,116,.6);
  border-radius:50%;
  right:-10px;
  top:35px;
  background:
    radial-gradient(circle at 40% 35%,rgba(49,111,168,.5),transparent 25%),
    radial-gradient(circle at 60% 60%,rgba(7,39,70,.9),rgba(4,15,30,.95) 65%);
  box-shadow:inset 0 0 60px rgba(216,181,116,.15),0 0 80px rgba(30,95,160,.15);
  opacity:.85;
}
.ab .globe:before,.ab .globe:after{
  content:"";
  position:absolute;
  inset:8%;
  border:1px solid rgba(216,181,116,.5);
  border-radius:50%;
}
.ab .globe:before{transform:scaleX(.45)}
.ab .globe:after{transform:scaleY(.45)}
.ab .globe-lines{
  position:absolute;
  inset:0;
  border-radius:50%;
  background:
    repeating-linear-gradient(0deg,transparent 0 34px,rgba(216,181,116,.1) 35px 36px,transparent 37px 68px),
    repeating-linear-gradient(90deg,transparent 0 34px,rgba(216,181,116,.08) 35px 36px,transparent 37px 68px);
  mask-image:radial-gradient(circle,#000 55%,transparent 72%);
}
.ab .globe-light{
  position:absolute;
  top:9%;
  right:24%;
  width:13px;
  height:13px;
  background:#ffe2a0;
  border-radius:50%;
  box-shadow:0 0 18px 9px rgba(243,214,156,.5);
}
.ab .hero-network{
  position:absolute;
  inset:0;
  background-image:radial-gradient(rgba(216,181,116,.4) .7px,transparent .7px);
  background-size:28px 28px;
  opacity:.2;
}

.ab .facts{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  position:relative;
  z-index:3;
  margin-top:-1px;
  border:1px solid var(--gold);
  border-radius:11px;
  background:linear-gradient(110deg,#102744,#081629);
  box-shadow:0 12px 35px rgba(0,0,0,.28);
}
.ab .fact{
  display:flex;
  align-items:center;
  gap:18px;
  padding:20px 28px;
  min-height:75px;
}
.ab .fact+.fact{border-left:1px solid rgba(216,181,116,.4)}
.ab .fact-icon{font-size:29px;color:var(--gold);min-width:34px;text-align:center}
.ab .fact small{display:block;color:#c6d0dd;font-size:13px}
.ab .fact strong{display:block;font-size:16px;color:#fff}

.ab .intro{
  display:grid;
  grid-template-columns:1.05fr .8fr .95fr;
  align-items:center;
  gap:35px;
  padding-top:72px;
}
.ab .intro-copy p{color:var(--muted);margin-bottom:13px;font-size:14px}
.ab .quote{
  padding:15px 30px;
  border-left:1px solid rgba(216,181,116,.55);
  border-right:1px solid rgba(216,181,116,.2);
  font-family:Georgia,serif;
  color:var(--gold2);
  font-size:26px;
  font-weight:700;
  font-style:italic;
  line-height:1.4;
}
.ab .quote span{display:block;font-size:55px;line-height:.8}

.ab .mission{
  display:grid;
  gap:15px;
}
.ab .mission-card{
  display:flex;
  gap:20px;
  padding:20px;
  border:1px solid var(--line);
  border-radius:11px;
  background:linear-gradient(140deg,#102744,#09182b);
}
.ab .mission-icon{font-size:33px;color:var(--gold);min-width:40px}
.ab .mission-card h3{font-size:16px;margin-bottom:7px}
.ab .mission-card p{font-size:12px;color:var(--muted);line-height:1.6}

.ab .services-section,.ab .values-section,.ab .process-section,.ab .global-section{padding-top:78px}
.ab .service-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ab .service-card{
  padding:24px 19px;
  border:1px solid rgba(216,181,116,.4);
  border-radius:11px;
  background:linear-gradient(145deg,#112944,#09182c);
  min-height:170px;
  transition:.25s;
}
.ab .service-card:hover{transform:translateY(-5px);border-color:var(--gold);box-shadow:0 12px 30px rgba(0,0,0,.25)}
.ab .service-icon{font-size:31px;color:var(--gold);margin-bottom:10px}
.ab .service-card h3{font-size:15px;line-height:1.4;margin-bottom:10px}
.ab .service-card p{font-size:12px;color:var(--muted);line-height:1.6}

.ab .values-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ab .value-card{
  display:flex;
  gap:13px;
  padding:20px 15px;
  border:1px solid rgba(216,181,116,.12);
  background:linear-gradient(135deg,#0d2039,#09172a);
  border-radius:10px;
}
.ab .value-icon{font-size:29px;color:var(--gold);min-width:34px}
.ab .value-card h3{font-size:13px;margin-bottom:7px}
.ab .value-card p{font-size:11px;color:var(--muted);line-height:1.55}

.ab .steps{
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:15px;
  position:relative;
  list-style:none;
}
.ab .steps:before{
  content:"";
  position:absolute;
  height:1px;
  top:15px;
  left:8%;
  right:8%;
  background:linear-gradient(90deg,transparent,var(--gold),transparent);
}
.ab .step{text-align:center;position:relative}
.ab .step-number{
  width:32px;height:32px;
  border-radius:50%;
  display:grid;
  place-items:center;
  margin:0 auto 14px;
  color:#081629;
  font-weight:800;
  background:linear-gradient(135deg,#f3d69c,#bd9550);
  border:3px solid #071629;
  box-shadow:0 0 0 1px var(--gold);
  position:relative;
  z-index:1;
}
.ab .step p{font-size:12px;font-weight:600;color:#e7edf5;line-height:1.5}

.ab .global-section{
  margin-top:75px;
  border-top:1px solid rgba(216,181,116,.22);
  padding-bottom:75px;
}
.ab .global-box{
  display:grid;
  grid-template-columns:1fr 1.2fr;
  gap:35px;
  align-items:center;
}
.ab .global-visual{
  min-height:170px;
  border-right:3px solid var(--gold);
  background:
    linear-gradient(0deg,rgba(4,15,30,.2),rgba(4,15,30,.2)),
    radial-gradient(ellipse at 45% 110%,#b38b55 0%,#43566d 30%,#0a1b31 70%);
  position:relative;
  overflow:hidden;
}
.ab .global-visual:before{
  content:"ISLAMABAD";
  position:absolute;
  bottom:20px;
  left:25px;
  color:rgba(255,255,255,.75);
  font-size:12px;
  letter-spacing:5px;
}
.ab .global-copy h2{font-family:Georgia,serif;font-size:25px;margin-bottom:10px}
.ab .global-copy p{color:var(--muted);font-size:14px}

.ab .cta{
  text-align:center;
  padding:65px 20px;
  border-top:1px solid var(--gold);
  background:
    radial-gradient(ellipse at 50% 0,rgba(216,181,116,.13),transparent 65%),
    linear-gradient(120deg,#071426,#0e2039);
}
.ab .cta h2{font-family:Georgia,serif;font-size:clamp(25px,4vw,38px);margin-bottom:12px}
.ab .cta p{color:var(--muted);margin-bottom:23px}
.ab .cta .section-title:after{margin-left:auto;margin-right:auto}

@media(max-width:950px){
  .ab .globe{right:-190px;opacity:.45}
  .ab .intro{grid-template-columns:1fr 1fr}
  .ab .intro-copy{grid-column:1/-1}
  .ab .service-grid,.ab .values-grid{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:650px){
  .ab .wrap{width:calc(100% - 34px)}
  .ab .hero{min-height:390px}
  .ab .hero-content{padding:70px 0}
  .ab .hero h1{font-size:42px}
  .ab .globe{width:340px;height:340px;right:-210px;top:50px;opacity:.3}
  .ab .facts{grid-template-columns:1fr;margin:0 17px}
  .ab .fact{padding:15px 20px}
  .ab .fact+.fact{border-left:0;border-top:1px solid var(--line)}
  .ab .intro{grid-template-columns:1fr;padding-top:55px;gap:25px}
  .ab .intro-copy{grid-column:auto}
  .ab .quote{font-size:23px}
  .ab .service-grid,.ab .values-grid{grid-template-columns:1fr}
  .ab .steps{grid-template-columns:1fr;gap:18px}
  .ab .steps:before{display:none}
  .ab .step{display:flex;align-items:center;gap:17px;text-align:left}
  .ab .step-number{margin:0}
  .ab .global-box{grid-template-columns:1fr;gap:20px}
  .ab .global-visual{min-height:130px;border-right:0;border-bottom:2px solid var(--gold)}
  .ab .services-section,.ab .values-section,.ab .process-section{padding-top:58px}
  .ab .global-section{margin-top:55px;padding-bottom:55px}
}
`;

export default function AboutPage() {
  return (
    <main className="ab">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* HERO */}
      <header className="hero">
        <div className="hero-network" />
        <div className="globe">
          <div className="globe-lines" />
          <div className="globe-light" />
        </div>
        <div className="wrap hero-content">
          <div className="eyebrow">About Gondal Digital Agency</div>
          <h1>
            Technology with purpose.
            <br />
            <span>Digital with impact.</span>
          </h1>
          <p>
            Gondal Digital Agency helps businesses explore technology,
            build digital experiences and move towards smarter ways of working.
          </p>
          <a className="btn primary" href="/services">
            Explore our services →
          </a>
          <a className="btn" href="/contact">
            Talk to our agency
          </a>
        </div>
      </header>

      <div className="wrap">
        {/* COMPANY FACTS */}
        <div className="facts">
          {facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <span className="fact-icon">{fact.icon}</span>
              <div>
                <small>{fact.label}</small>
                <strong>{fact.value}</strong>
              </div>
            </div>
          ))}
        </div>

        {/* INTRO + MISSION */}
        <section className="intro">
          <div className="intro-copy">
            <h2 className="section-title">
              A digital agency built around possibilities
            </h2>
            <p>
              Businesses need more than isolated tools. They need thoughtful
              strategies, connected systems and digital experiences that
              support their goals.
            </p>
            <p>
              Our approach brings together technology, development,
              automation and digital growth, with a practical path from
              idea to execution.
            </p>
            <p>
              GDA was founded by Muhammad Sheraz Gondal, a Cloud and
              DevOps Engineer.
            </p>
          </div>

          <blockquote className="quote">
            <span>“</span>
            Great digital solutions start with understanding the problem.
          </blockquote>

          <div className="mission">
            <article className="mission-card">
              <div className="mission-icon">♧</div>
              <div>
                <h3>Our mission</h3>
                <p>
                  To help businesses navigate digital change through
                  thoughtful technology choices, practical implementation
                  and purposeful digital experiences.
                </p>
              </div>
            </article>
            <article className="mission-card">
              <div className="mission-icon">◎</div>
              <div>
                <h3>Our vision</h3>
                <p>
                  To grow GDA into a trusted international digital
                  solutions brand, connecting businesses with useful
                  innovation and reliable technology.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section">
          <div className="eyebrow">Our capabilities</div>
          <h2 className="section-title">
            One agency, multiple possibilities
          </h2>
          <div className="service-grid">
            {services.map((service) => (
              <a className="service-card" href="/services" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* VALUES */}
        <section className="values-section">
          <div className="eyebrow">What guides us</div>
          <h2 className="section-title">Principles behind our work</h2>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <div className="value-icon">{value.icon}</div>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="process-section">
          <div className="eyebrow">How we work</div>
          <h2 className="section-title">
            A thoughtful approach, practical execution
          </h2>
          <ol className="steps">
            {steps.map((step, index) => (
              <li className="step" key={step}>
                <span className="step-number">{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* GLOBAL PRESENCE */}
        <section className="global-section">
          <div className="global-box">
            <div className="global-visual" aria-label="Islamabad skyline" />
            <div className="global-copy">
              <div className="eyebrow">Our global outlook</div>
              <h2>Local foundation, global outlook</h2>
              <p>
                Based in Islamabad, we welcome conversations with startups,
                growing companies, established businesses and entrepreneurs
                across international markets.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* CALL TO ACTION */}
      <section className="cta">
        <div className="wrap">
          <div className="eyebrow">Let's build something meaningful</div>
          <h2>Your vision deserves a thoughtful partner</h2>
          <p>Have an idea, a challenge or a digital project in mind?</p>
          <a className="btn primary" href="/contact">
            Start a conversation →
          </a>
          <a className="btn" href="/portfolio">
            Explore our work
          </a>
        </div>
      </section>
    </main>
  );
}
