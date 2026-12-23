"use client";

import { useState, type FormEvent } from "react";

// Paste your form service URL here (for example https://formspree.io/f/yourId)
const FORM_ENDPOINT: string = "";
const EMAIL = "info@gondaldigitalagency.com";

const roles = [
  { title: "Cloud & DevOps Engineering", type: "Specialist collaboration", text: "AWS, Terraform, containers, CI/CD and platform engineering.", skills: "AWS, Terraform, Docker, CI/CD" },
  { title: "Web & Software Development", type: "Project-based collaboration", text: "Modern websites, web applications and digital platforms.", skills: "Next.js, React, TypeScript, APIs" },
  { title: "AI & Business Automation", type: "Specialist collaboration", text: "AI agents, intelligent workflows and connected applications.", skills: "AI agents, n8n, Make, integrations" },
  { title: "Digital Growth & Creative", type: "Project-based collaboration", text: "SEO, marketing, branding, content and UI/UX.", skills: "SEO, UI/UX, branding, content" },
];

const steps = [
  ["Apply", "Send your details, profile and work links."],
  ["Discuss", "We review skills, availability and project needs."],
  ["Collaborate", "If there is a match, we agree scope and terms."],
];

const faqs = [
  ["Are these full-time jobs?", "These are collaboration areas. Work may be freelance or project-based, depending on current needs."],
  ["Can I apply without a CV?", "Yes. Add a portfolio, GitHub or LinkedIn link that shows your work."],
  ["Where can I work from?", "We welcome professional connections from different locations and time zones."],
  ["Does applying guarantee work?", "No. We get in touch about opportunities where your skills fit a project."],
];

const css = `
.cr{--ink:#0c2233;--mute:#4f6676;--line:#d5e0e7;--teal:#0b7285;background:#f5f8fa;color:var(--ink);line-height:1.6}
.cr *{box-sizing:border-box;margin:0;padding:0}
.cr .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cr .hero{background:radial-gradient(ellipse at 85% 0,#135e73,var(--ink) 65%);color:#fff;padding:88px 0 72px}
.cr h1{font-size:clamp(2.3rem,6vw,4rem);line-height:1.05;max-width:14ch}
.cr .hero p{max-width:58ch;margin:20px 0 28px;color:#c5d6e0}
.cr .btn{display:inline-block;font:inherit;font-weight:600;padding:12px 22px;border:0;border-radius:8px;background:var(--teal);color:#fff;text-decoration:none;cursor:pointer}
.cr .hero .btn{background:#fff;color:var(--ink)}
.cr section{padding-top:64px;scroll-margin-top:90px}
.cr h2{font-size:2rem;line-height:1.2;margin-bottom:8px}
.cr .mute{color:var(--mute)}
.cr .role{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 26px;margin-top:14px}
.cr .role:hover{border-color:var(--teal)}
.cr .role small{color:var(--teal);font-weight:700}
.cr .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:24px;list-style-position:inside}
.cr .steps li{border-top:3px solid var(--teal);padding-top:14px;font-weight:700}
.cr .steps p{font-weight:400}
.cr form{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px;margin-top:24px}
.cr label{display:flex;flex-direction:column;gap:6px;font-weight:600}
.cr input,.cr select,.cr textarea{font:inherit;font-weight:400;color:var(--ink);background:#fff;border:1px solid #9fb3bf;border-radius:8px;padding:11px;width:100%}
.cr .full{grid-column:1/-1}
.cr .check{flex-direction:row;align-items:flex-start;font-weight:400}
.cr .check input{width:auto;margin-top:6px}
.cr .trap{display:none}
.cr .end{padding-bottom:72px}
.cr :focus-visible{outline:3px solid #f0a500;outline-offset:2px}
.cr .split{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px;align-items:center}
.cr aside{background:rgba(255,255,255,.07);border:1px solid #3c6276;border-radius:16px;padding:28px}
.cr aside h2{font-size:1.3rem}
.cr aside ul{padding-left:20px;color:#c5d6e0}
.cr aside li{margin-top:8px}
.cr .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;margin-top:24px}
.cr .cards .role{flex-direction:column;align-items:flex-start;margin:0;border-top:5px solid var(--teal);transition:box-shadow .2s}
.cr .cards .role:hover{box-shadow:0 14px 30px rgba(12,34,51,.12)}
.cr form{box-shadow:0 18px 45px rgba(12,34,51,.1);border-top:5px solid var(--teal)}
.cr details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin-top:12px}
.cr summary{cursor:pointer;font-weight:600}
.cr details p{margin-top:10px}
`;

export default function CareersPage() {
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORM_ENDPOINT) {
      const body = Array.from(data.entries())
        .filter(([k]) => k !== "_gotcha" && k !== "consent")
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Application: " + role)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open. Press Send there to finish. If it does not, email ${EMAIL}.`);
      return;
    }

    setSending(true);
    setStatus("");
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setRole("");
      setStatus("Application sent. Thank you for your interest.");
    } catch {
      setStatus(`Your application was not sent. Please try again or email ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="cr">
      <style>{css}</style>
      <header className="hero">
        <div className="wrap split">
          <div>
          <h1>Build what comes next.</h1>
          <p>Work with GDA as a freelance specialist or project collaborator across cloud, software, AI and digital growth.</p>
          <a className="btn" href="#roles">Explore opportunities</a>
          </div>
          <aside>
            <h2>Prepare before you apply</h2>
            <ul>
              <li>A link to your CV or portfolio</li>
              <li>Two or three examples of your work</li>
              <li>Your skills and years of experience</li>
              <li>A short note on what you want to build</li>
            </ul>
          </aside>
        </div>
      </header>

      <div className="wrap">
        <section id="roles">
          <h2>Areas of collaboration</h2>
          <p className="mute">Engagements depend on project scope, availability and mutual agreement.</p>
          <div className="cards">
          {roles.map((r) => (
            <div className="role" key={r.title}>
              <div>
                <small>{r.type}</small>
                <h3>{r.title}</h3>
                <p className="mute">{r.text}</p>
                <small>{r.skills}</small>
              </div>
              <a className="btn" href="#apply" onClick={() => setRole(r.title)}>Apply for this area</a>
            </div>
          ))}
          </div>
        </section>

        <section>
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map(([t, d]) => <li key={t}>{t}<p className="mute">{d}</p></li>)}
          </ol>
        </section>

        <section>
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p className="mute">{a}</p></details>
          ))}
        </section>

        <section id="apply" className="end">
          <h2>Apply now</h2>
          <p className="mute">Fields marked * are required.</p>
          <form onSubmit={submit}>
            <label>Full name *<input name="name" required autoComplete="name" /></label>
            <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>City and country *<input name="location" required /></label>
            <label>Area *
              <select name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Select an area</option>
                {roles.map((r) => <option key={r.title}>{r.title}</option>)}
              </select>
            </label>
            <label>Experience *
              <select name="experience" required defaultValue="">
                <option value="" disabled>Select experience</option>
                <option>Less than 1 year</option>
                <option>1 to 3 years</option>
                <option>3 to 5 years</option>
                <option>More than 5 years</option>
              </select>
            </label>
            <label>LinkedIn profile<input name="linkedin" type="url" placeholder="https://" /></label>
            <label>CV or portfolio link *<input name="cv" type="url" required placeholder="https://" /></label>
            <label className="full">Tell us about your work *<textarea name="message" rows={5} required maxLength={1500} /></label>
            <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="full check"><input type="checkbox" name="consent" required />I agree that GDA may use these details to review my application and contact me.</label>
            <div className="full">
              <button className="btn" type="submit" disabled={sending}>{sending ? "Sending…" : "Submit application"}</button>
              <p role="status">{status}</p>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
