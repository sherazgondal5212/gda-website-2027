// app/industries/page.tsx
// Agar upar menu aur neeche footer nazar na aaye, to false ko true kar dein.
const SHOW_HEADER_AND_FOOTER = false;

// Name | description | challenges | solutions
const industries = [
  "SaaS & Technology|Helping software companies build reliable digital products, modern cloud infrastructure and scalable technology platforms.|Cloud scalability, Application reliability, CI/CD automation|Cloud & DevOps, Web Development, AI Automation",
  "Startups & Entrepreneurs|Supporting founders with practical technology solutions that help transform ideas into digital products.|Limited resources, Fast product launches, Technology planning|MVP Development, Cloud Infrastructure, Business Automation",
  "E-commerce & Retail|Creating digital commerce experiences designed to improve operations, customer journeys and business growth.|Online store performance, Order management, Customer experience|E-commerce Development, Web Solutions, AI Automation",
  "Healthcare & HealthTech|Supporting healthcare businesses with modern digital platforms and thoughtful technology infrastructure.|Digital accessibility, Data management, System reliability|Web Development, Cloud Solutions, Business Automation",
  "Finance & FinTech|Helping financial technology businesses develop dependable digital systems with security-conscious engineering.|Data protection, System availability, Operational efficiency|Cloud & DevOps, Cybersecurity, Custom Software",
  "Education & EdTech|Enabling educational organisations to deliver accessible learning experiences through digital platforms.|Online learning delivery, Platform scalability, User engagement|Web Development, Cloud Infrastructure, AI Solutions",
  "Professional Services|Helping service-based businesses improve their digital presence and streamline everyday business operations.|Manual workflows, Lead management, Digital presence|Business Websites, AI Automation, Digital Solutions",
  "Real Estate & Property|Building digital experiences that help property businesses manage information and connect with customers.|Property management, Lead generation, Online visibility|Web Development, CRM Automation, Digital Platforms",
  "Manufacturing & Industrial|Supporting industrial businesses with technology that improves information flow and operational processes.|Process inefficiency, Data visibility, Legacy systems|Business Automation, Cloud Solutions, Custom Software",
  "Logistics & Supply Chain|Helping logistics businesses explore connected digital systems for smoother workflows and better visibility.|Workflow coordination, Information management, Operational visibility|Custom Software, Cloud Infrastructure, AI Automation",
  "Media & Entertainment|Supporting media businesses with digital platforms and technology designed for content-driven experiences.|Digital content delivery, Website performance, Workflow management|Web Development, Cloud Solutions, Digital Automation",
  "Travel & Hospitality|Helping travel and hospitality businesses create modern digital experiences for their customers.|Online booking journeys, Customer communication, Business operations|Web Development, AI Automation, Digital Platforms",
].map((row) => row.split("|"));

const problems = [
  ["Complex Technology", "Disconnected systems and outdated processes can make business operations harder to manage."],
  ["Growth & Scalability", "Technology needs to evolve as customer expectations, workloads and business demands increase."],
  ["Operational Efficiency", "Manual tasks and fragmented workflows can consume valuable time and resources."],
];

const steps = [
  ["Discover", "Understand your industry, goals and requirements."],
  ["Plan", "Identify suitable solutions and a clear project direction."],
  ["Build", "Develop and configure solutions around agreed requirements."],
  ["Improve", "Review, test and refine the delivered solution."],
];

const menu = ["About", "Services", "Industries", "Portfolio", "Products", "Insights", "Careers", "Contact"];

const css = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;1,500&display=swap');
.lux{--gold:#d9bd84;--muted:#a7b0c2;--line:#d9bd8440;background:#050a14;color:#f7f2e8;font-family:Arial,Helvetica,sans-serif;overflow:hidden}
.lux *{box-sizing:border-box}
.lux a{color:inherit;text-decoration:none}
.lux h1,.lux h2,.lux h3{font-family:'Playfair Display',Georgia,serif;font-weight:500;margin:0;line-height:1.2}
.lux h1{font-size:clamp(42px,6vw,88px)}
.lux h2{font-size:clamp(30px,3.6vw,50px)}
.lux h3{font-size:25px}
.lux em{color:var(--gold);display:block}
.lux p{color:var(--muted);line-height:1.8;margin:0}
.lux .sec{padding:90px 7%}
.lux .kick{color:var(--gold);font-size:12px;letter-spacing:4px;text-transform:uppercase;margin-bottom:20px}
.lux .intro{max-width:680px;margin-bottom:48px}
.lux .intro p{margin-top:20px}
.lux .hero{display:flex;flex-wrap:wrap;gap:40px;align-items:center;background:radial-gradient(circle at 80% 40%,#1a2b4d 0,#050a14 55%)}
.lux .copy{flex:1 1 520px}
.lux .copy p{max-width:560px;margin:28px 0 36px;font-size:17px}
.lux .btns{display:flex;flex-wrap:wrap;gap:16px}
.lux .btn{display:inline-block;padding:17px 30px;border:1px solid var(--gold);font-size:13px;letter-spacing:2px;text-transform:uppercase}
.lux .solid{background:linear-gradient(120deg,#f0dbab,#b9934f);color:#050a14;font-weight:700}
.lux .art{position:relative;width:360px;height:360px;max-width:100%;margin:auto}
.lux .art i{position:absolute;border:1px solid var(--line);border-top-color:var(--gold);border-radius:50%;animation:lux-spin 24s linear infinite}
.lux .art i:nth-child(1){inset:0}
.lux .art i:nth-child(2){inset:45px;animation-duration:18s;animation-direction:reverse}
.lux .art i:nth-child(3){inset:90px;animation-duration:12s}
.lux .art b{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font:500 64px 'Playfair Display',Georgia,serif;color:var(--gold)}
.lux .art small{display:block;font:11px Arial;letter-spacing:3px}
.lux .ticker{white-space:nowrap;overflow:hidden;border-block:1px solid var(--line);padding:22px 0}
.lux .ticker div{display:inline-flex;animation:lux-run 50s linear infinite}
.lux .ticker span{padding:0 30px;color:var(--gold);font:italic 21px 'Playfair Display',Georgia,serif}
.lux .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}
.lux .card{display:flex;flex-direction:column;gap:20px;padding:38px 32px;border:1px solid var(--line);background:linear-gradient(160deg,#101b31,#080f1e);transition:transform .35s,border-color .35s,box-shadow .35s}
.lux .card:hover{transform:translateY(-8px);border-color:var(--gold);box-shadow:0 24px 60px #d9bd8422}
.lux .num{color:var(--gold);font:italic 20px 'Playfair Display',Georgia,serif}
.lux .card ul{list-style:none;margin:0;padding:0;font-size:14px;line-height:2;color:#d8d5cd}
.lux .label{color:var(--gold);font-size:11px;letter-spacing:3px;text-transform:uppercase;border-top:1px solid var(--line);padding-top:18px}
.lux .more{margin-top:auto;color:var(--gold);font-size:14px}
.lux .item{border-top:1px solid var(--gold);padding-top:26px}
.lux .item h3{margin:12px 0}
.lux .cta{text-align:center;border-top:1px solid var(--line);background:radial-gradient(ellipse at 50% 100%,#1c2d50 0,#050a14 70%)}
.lux .cta p{max-width:520px;margin:24px auto 36px}
.lux header,.lux footer{display:flex;flex-wrap:wrap;gap:22px;justify-content:space-between;align-items:center;padding:26px 7%;border-bottom:1px solid var(--line)}
.lux nav{display:flex;flex-wrap:wrap;gap:22px;font-size:14px}
@keyframes lux-spin{to{transform:rotate(360deg)}}
@keyframes lux-run{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.lux *{animation:none!important}}`;

const links = menu.map((m) => <a key={m} href={"/" + m.toLowerCase()}>{m}</a>);

export default function IndustriesPage() {
  return (
    <div className="lux">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {SHOW_HEADER_AND_FOOTER && (
        <header><a href="/">GONDAL DIGITAL AGENCY</a><nav>{links}</nav></header>
      )}

      <section className="sec hero">
        <div className="copy">
          <div className="kick">Industries We Serve</div>
          <h1>Technology for<em>Every Ambition.</em></h1>
          <p>Every industry has different challenges. We bring together digital development, cloud engineering and business automation to help organisations move forward with confidence.</p>
          <div className="btns">
            <a className="btn solid" href="/contact">Discuss Your Project</a>
            <a className="btn" href="/services">Explore Our Services</a>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <i /><i /><i />
          <b>12<small>INDUSTRY AREAS</small></b>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>{[...industries, ...industries].map(([name], i) => <span key={i}>{name} ✦</span>)}</div>
      </div>

      <section className="sec">
        <div className="intro">
          <div className="kick">Industry-focused thinking</div>
          <h2>Different industries.<em>One technology vision.</em></h2>
          <p>We understand that a startup, a financial business and an e-commerce company do not need the same technology approach. Our focus is to understand the business first and then identify suitable digital solutions for its needs.</p>
        </div>
        <div className="grid">
          {[["01", "Technology Partner"], ["03", "Core Capabilities"], ["Global", "Business Focus"]].map(([big, small]) => (
            <div className="item" key={small}><h2>{big}</h2><p>{small}</p></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="intro">
          <div className="kick">Our Industry Landscape</div>
          <h2>Who We Work With</h2>
          <p>Explore the industries where thoughtful digital transformation can make a meaningful difference.</p>
        </div>
        <div className="grid">
          {industries.map(([name, text, challenges, solutions], i) => (
            <article className="card" key={name}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{text}</p>
              <div className="label">Industry Challenges</div>
              <ul>{challenges.split(", ").map((c) => <li key={c}>{c}</li>)}</ul>
              <div className="label">Relevant Solutions</div>
              <ul>{solutions.split(", ").map((s) => <li key={s}>{s}</li>)}</ul>
              <a className="more" href="/contact">Discuss Your Requirements →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="intro">
          <div className="kick">Beyond the Industry</div>
          <h2>Business challenges need<em>thoughtful solutions.</em></h2>
          <p>Across industries, organisations often face common technology challenges. The right approach starts with understanding the problem rather than choosing tools without a purpose.</p>
        </div>
        <div className="grid">
          {problems.map(([title, text], i) => (
            <div className="item" key={title}><span className="num">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="intro">
          <div className="kick">Our Approach</div>
          <h2>Understand first.<em>Build with purpose.</em></h2>
          <p>Our approach begins with your business objectives. We identify the challenge, explore suitable technology options and define a practical direction for your project.</p>
        </div>
        <div className="grid">
          {steps.map(([title, text], i) => (
            <div className="item" key={title}><span className="num">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="sec cta">
        <div className="kick">Let’s Build Something Meaningful</div>
        <h2>Your industry.<em>Your next opportunity.</em></h2>
        <p>Tell us about your business challenge. Let’s explore the right digital and technology direction for your goals.</p>
        <a className="btn solid" href="/contact">Start a Conversation</a>
      </section>

      {SHOW_HEADER_AND_FOOTER && (
        <footer>
          <span>© 2026 Gondal Digital Agency. All rights reserved.</span>
          <a href="mailto:info@gondaldigitalagency.com">info@gondaldigitalagency.com</a>
          <a href="https://www.linkedin.com/company/gondal-digital-agency/">LinkedIn</a>
          <nav>{links}</nav>
        </footer>
      )}
    </div>
  );
}
