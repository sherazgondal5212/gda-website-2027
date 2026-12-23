import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Insights | Gondal Digital Agency" } };

const repo = "https://github.com/sherazgondal5212/";

const articles = [
  {
    topic: "DevSecOps", title: "Why your pipeline should not store AWS keys", code: "aws-ecr-ci-pipeline", flow: ["GitHub Actions", "OIDC token", "Temporary AWS access"],
    summary: "Short-lived sign-in is a safer default than saved access keys.",
    body: [
      "A long-lived access key saved in a CI system keeps working until someone removes it. If it leaks, an attacker can use it too.",
      "With OpenID Connect (OIDC), GitHub Actions proves which repository and branch is running, and AWS returns temporary credentials.",
      "Limit the IAM role’s trust policy to your repository and branch, and give the role only the permissions the pipeline needs.",
    ],
  },
  {
    topic: "Infrastructure", title: "Protecting Terraform state on a team", code: "aws-terraform-s3-remote-state-locking", flow: ["terraform apply", "Lock state", "Update S3"],
    summary: "Shared state needs a safe home and a lock.",
    body: [
      "Terraform state records what has been built. Keeping it on one laptop makes teamwork risky.",
      "An S3 backend gives the team one shared copy. Turn on versioning and encryption, and block public access.",
      "Recent Terraform versions support S3 locking with use_lockfile, so two applies cannot write the same state at once.",
    ],
  },
  {
    topic: "Containers", title: "Stop risky images before release", code: "trivy-devsecops-pipeline", flow: ["Build image", "Scan", "Pass or block"],
    summary: "A scan is most useful when it can block a build.",
    body: [
      "Container images include operating system packages and libraries, and some may have known vulnerabilities.",
      "A tool such as Trivy can scan each image in the pipeline and fail the run on high or critical findings.",
      "A passing scan does not prove an image is safe. Keep base images updated and record why any finding is accepted.",
    ],
  },
];

const approach = [
  ["Practical knowledge", "Technology explained through real implementations and useful examples."],
  ["Business perspective", "Technical decisions connected to goals, customers and long-term value."],
  ["Continuous learning", "Exploring emerging tools and evolving practices."],
];

const s = "/services/";
// [title, description, tags, link]
const topics = [
  ["Cloud and DevOps", "Cloud architecture, automation and deployment.", "AWS, architecture, DevOps", s + "cloud-and-devops-engineering"],
  ["Artificial intelligence", "AI agents and intelligent workflows for daily operations.", "AI agents, business AI", s + "ai-automation-and-ai-business-solutions"],
  ["Web and software", "Modern applications and user experience.", "Web, software, UX", s + "software-and-web-development"],
  ["Cybersecurity", "Access control and secure development.", "Security, DevSecOps, IAM", s + "cybersecurity-and-compliance"],
  ["E-commerce", "Storefronts and customer journeys.", "Online stores, growth", s + "e-commerce-solutions"],
  ["Digital strategy", "Aligning technology with business goals.", "Strategy, innovation", s + "it-consulting-and-technology-architecture"],
  ["Data and analytics", "Reporting and insight for better decisions.", "Dashboards, data", "/services"],
  ["Business automation", "Connected tools and less repetitive work.", "n8n, workflows", s + "ai-automation-and-ai-business-solutions"],
  ["Digital marketing", "Search visibility and content.", "SEO, content", s + "digital-marketing"],
];

const css = `
.in{--ink:#0c2233;--mute:#4f6676;--line:#d5e0e7;--teal:#0b7285;background:#f5f8fa;color:var(--ink);line-height:1.65}
.in *{box-sizing:border-box;margin:0;padding:0}
.in .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.in .hero{background:radial-gradient(ellipse at 85% 0,#135e73,var(--ink) 65%);color:#fff;padding:88px 0 72px}
.in h1{font-size:clamp(2.3rem,6vw,4rem);line-height:1.05;max-width:15ch}
.in .hero p{max-width:58ch;margin:20px 0 28px;color:#c5d6e0}
.in a{color:var(--teal);font-weight:600}
.in .btn{display:inline-block;padding:12px 22px;border-radius:8px;background:#fff;color:var(--ink);text-decoration:none}
.in section{padding-top:64px;scroll-margin-top:90px}
.in h2{font-size:2rem;line-height:1.2;margin-bottom:8px}
.in .mute{color:var(--mute)}
.in article,.in .topic{background:#fff;border:1px solid var(--line);border-radius:14px;padding:26px}
.in article{margin-top:18px;border-left:5px solid var(--teal)}
.in article small{color:var(--teal);font-weight:700}
.in article h3{font-size:1.4rem;line-height:1.3;margin:4px 0}
.in summary{cursor:pointer;font-weight:600;margin-top:12px}
.in details p{margin-top:12px;max-width:70ch}
.in .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;margin-top:24px}
.in .topic{display:flex;flex-direction:column;gap:10px;color:var(--ink);font-weight:400;text-decoration:none}
.in .topic:hover{border-color:var(--teal);box-shadow:0 12px 28px rgba(12,34,51,.12)}
.in .cta{margin-top:72px;background:var(--ink);color:#fff;text-align:center;padding:56px 20px}
.in .cta p{color:#c5d6e0;margin:8px 0 24px}
.in :focus-visible{outline:3px solid #f0a500;outline-offset:2px}
.in .split{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px;align-items:center}
.in .hero nav a{display:block;color:#fff;text-decoration:none;padding:14px 18px;border:1px solid #3c6276;border-radius:10px;margin-top:10px;background:rgba(255,255,255,.06)}
.in .hero nav a:hover{background:rgba(255,255,255,.14)}
.in .hero nav small{display:block;color:#8fdbe8}
.in article{scroll-margin-top:90px}
.in .flow{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin-top:14px}
.in .flow li{background:var(--ink);color:#fff;border-radius:6px;padding:6px 12px;font-size:.85rem}
.in .flow li+li::before{content:"→";color:#8fdbe8;margin-right:8px}
.in .point{border-top:3px solid var(--teal);padding-top:16px}
`;

export default function InsightsPage() {
  return (
    <div className="in">
      <style>{css}</style>
      <header className="hero">
        <div className="wrap split">
          <div>
          <h1>Ideas that move technology forward.</h1>
          <p>Practical notes on cloud, security and digital business, written to help you make better decisions.</p>
          <a className="btn" href="#articles">Read the latest</a>
          </div>
          <nav aria-label="Articles">
            {articles.map((a) => (
              <a key={a.code} href={"#" + a.code}><small>{a.topic}</small>{a.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <div className="wrap">
        <section id="articles">
          <h2>From our engineering work</h2>
          {articles.map((a) => (
            <article key={a.code} id={a.code}>
              <small>{a.topic} · Short read</small>
              <h3>{a.title}</h3>
              <p className="mute">{a.summary}</p>
              <ol className="flow" aria-label="Process">{a.flow.map((f) => <li key={f}>{f}</li>)}</ol>
              <details>
                <summary>Read article</summary>
                {a.body.map((t) => <p key={t}>{t}</p>)}
                <p><a href={repo + a.code} target="_blank" rel="noopener noreferrer">View the related project</a></p>
              </details>
            </article>
          ))}
        </section>

        <section>
          <h2>Explore our topics</h2>
          <div className="grid">
            {topics.map(([title, text, tags, href]) => (
              <a className="topic" key={title} href={href}>
                <h3>{title}</h3>
                <p className="mute">{text}</p>
                <small>{tags}</small>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2>Our knowledge approach</h2>
          <div className="grid">
            {approach.map(([t, d]) => (
              <div className="point" key={t}><h3>{t}</h3><p className="mute">{d}</p></div>
            ))}
          </div>
        </section>
      </div>

      <div className="cta">
        <h2>Have a digital challenge worth exploring?</h2>
        <p>Share your requirements and we will discuss the options.</p>
        <a className="btn" href="/contact">Connect with us</a>
      </div>
    </div>
  );
}
