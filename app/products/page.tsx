import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Products | Gondal Digital Agency" } };

const repo = "https://github.com/sherazgondal5212/";
const enquire = (name: string) =>
  `mailto:info@gondaldigitalagency.com?subject=${encodeURIComponent("Enquiry: " + name)}`;

const lead = [
  {
    name: "GDA CloudLaunch", status: "In development", line: "AWS infrastructure starter kit",
    text: "Start your AWS web environment from reusable Terraform instead of a blank page.",
    features: ["Infrastructure as code", "AWS networking architecture", "Load balancing concepts", "Deployment documentation"],
    tech: "AWS, Terraform, EC2, ALB", flow: ["Terraform", "Network", "Load balancer", "Servers"], code: repo + "terraform-aws-ha-web-tier",
  },
  {
    name: "Secure CI/CD Starter", status: "Portfolio foundation", line: "Automated container delivery",
    text: "Ship container images with keyless cloud sign-in and security scanning in the pipeline.",
    features: ["GitHub Actions workflows", "OIDC authentication patterns", "Container image delivery", "Security scanning concepts"],
    tech: "GitHub Actions, AWS ECR, Docker, Trivy", flow: ["Commit", "Build", "Scan", "Publish"], code: repo + "trivy-devsecops-pipeline",
  },
];

// [name, line, description, tools]
const concepts = [
  ["GDA AI Workflow Studio", "Intelligent business workflows", "Automation templates for leads, support and everyday tasks.", "n8n, Make.com, Zapier, AI APIs"],
  ["GDA Business Dashboard", "Information and reporting", "Business indicators and reports in one clear view.", "React, Next.js, APIs"],
  ["GDA Digital Store Kit", "Online business launch", "Starter resources for websites and online stores.", "WordPress, Shopify, WooCommerce"],
  ["GDA Technical Resource Hub", "Guides and templates", "Practical guides, checklists and reusable documents.", "Cloud, DevOps, automation"],
];

const steps = [
  ["Research", "Identify the business need and intended users."],
  ["Design", "Plan the product experience and technical direction."],
  ["Develop", "Build and refine the planned components."],
  ["Validate", "Test functionality and review readiness."],
];

const needs = [
  ["I need an AWS environment", "GDA CloudLaunch"],
  ["I want safer deployments", "Secure CI/CD Starter"],
  ["My team repeats manual tasks", "GDA AI Workflow Studio"],
  ["I want to sell online", "GDA Digital Store Kit"],
];

const faqs = [
  ["Can I use these products today?", "Each card shows its stage. Items marked as concept or in development are not finished products yet, so ask us what is available now."],
  ["Can a product be adapted to my business?", "Tell us your requirements and we will discuss what can be built for you."],
  ["How much does it cost?", "Pricing depends on scope. Send an enquiry with your needs to discuss it."],
];

const css = `
.pr{--ink:#0c2233;--mute:#4f6676;--line:#d5e0e7;--teal:#0b7285;background:#f5f8fa;color:var(--ink);line-height:1.6}
.pr *{box-sizing:border-box;margin:0;padding:0}
.pr .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.pr .hero{background:radial-gradient(ellipse at 85% 0,#135e73,var(--ink) 65%);color:#fff;padding:88px 0 72px}
.pr h1{font-size:clamp(2.3rem,6vw,4rem);line-height:1.05;max-width:14ch}
.pr .hero p{max-width:58ch;margin:20px 0 28px;color:#c5d6e0}
.pr a{color:var(--teal);font-weight:600}
.pr .btn{display:inline-block;padding:12px 22px;border-radius:8px;background:var(--teal);color:#fff;text-decoration:none;margin:0 10px 8px 0}
.pr .hero .btn{background:#fff;color:var(--ink)}
.pr .hero .ghost{background:transparent;color:#fff;border:1px solid #6d8a9d}
.pr section{padding-top:64px;scroll-margin-top:90px}
.pr h2{font-size:2rem;line-height:1.2;margin-bottom:8px}
.pr .mute{color:var(--mute)}
.pr .lead,.pr .grid,.pr .steps{display:grid;gap:18px;margin-top:26px}
.pr .lead{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.pr .grid{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.pr .steps{grid-template-columns:repeat(auto-fit,minmax(220px,1fr));padding-left:20px}
.pr article{background:#fff;border:1px solid var(--line);border-radius:14px;padding:26px;display:flex;flex-direction:column;gap:12px}
.pr .lead article{border-top:5px solid var(--teal);padding:32px}
.pr .status{align-self:flex-start;font-size:.85rem;font-weight:600;background:#e0f1f4;color:#075866;border-radius:20px;padding:3px 12px}
.pr ul{padding-left:20px}
.pr .actions{margin-top:auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.pr .cta{margin:72px auto 0;background:var(--ink);color:#fff;text-align:center;padding:56px 20px}
.pr .cta p{color:#c5d6e0;margin:8px 0 24px}
.pr .flow{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:14px;background:var(--ink);border-radius:10px;color:#fff;font-size:.85rem}
.pr .flow li+li::before{content:"→";color:#8fdbe8;margin-right:6px}
.pr article{transition:border-color .2s,box-shadow .2s}
.pr article:hover{border-color:var(--teal);box-shadow:0 12px 28px rgba(12,34,51,.12)}
.pr details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin-top:12px}
.pr summary{cursor:pointer;font-weight:600}
.pr details p{margin-top:10px}
.pr :focus-visible{outline:3px solid #f0a500;outline-offset:2px}
`;

export default function ProductsPage() {
  return (
    <div className="pr">
      <style>{css}</style>
      <header className="hero">
        <div className="wrap">
          <h1>Ideas into digital solutions.</h1>
          <p>Cloud, automation and business tools we are building, with each product&apos;s current stage shown openly.</p>
          <a className="btn" href="#products">Explore products</a>
          <a className="btn ghost" href="/contact">Discuss a product</a>
        </div>
      </header>

      <div className="wrap">
        <section id="products">
          <h2>Furthest along</h2>
          <p className="mute">Two products with engineering work you can inspect.</p>
          <div className="lead">
            {lead.map((p) => (
              <article key={p.name}>
                <span className="status">{p.status}</span>
                <h3>{p.name}: {p.line}</h3>
                <p className="mute">{p.text}</p>
                <ol className="flow" aria-label="How it works">{p.flow.map((s) => <li key={s}>{s}</li>)}</ol>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <small>{p.tech}</small>
                <div className="actions">
                  <a className="btn" href={enquire(p.name)}>Make an enquiry</a>
                  <a href={p.code} target="_blank" rel="noopener noreferrer">View related code</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Which one fits you?</h2>
          <div className="grid">
            {needs.map(([need, product]) => (
              <article key={need}>
                <h3>{need}</h3>
                <a href={enquire(product)}>Ask about {product}</a>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>On the roadmap</h2>
          <p className="mute">These are concepts. Tell us which one would help you most.</p>
          <div className="grid">
            {concepts.map(([name, line, text, tech]) => (
              <article key={name}>
                <span className="status">Concept</span>
                <h3>{name}</h3>
                <strong>{line}</strong>
                <p className="mute">{text}</p>
                <small>{tech}</small>
                <div className="actions"><a href={enquire(name)}>Register interest</a></div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>From concept to usable product</h2>
          <ol className="steps">
            {steps.map(([t, d]) => (
              <li key={t}><h3>{t}</h3><p className="mute">{d}</p></li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p className="mute">{a}</p>
            </details>
          ))}
        </section>
      </div>

      <div className="cta">
        <h2>Have a product idea?</h2>
        <p>Tell us the problem. We will discuss the right way to solve it.</p>
        <a className="btn" href="/contact">Discuss your idea</a>
      </div>
    </div>
  );
}
