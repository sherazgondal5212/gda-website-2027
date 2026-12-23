"use client";

import { useState, type FormEvent } from "react";

// Paste your form service URL here (for example https://formspree.io/f/yourId)
const FORM_ENDPOINT: string = "";
const EMAIL = "info@gondaldigitalagency.com";
const PHONE = "+92 308 8001980";
const WA = "https://wa.me/923088001980?text=";
const hello = WA + encodeURIComponent("Hello Gondal Digital Agency! I would like to discuss a project.");

const channels = [
  ["WhatsApp", PHONE, "Start chat", hello],
  ["Phone", PHONE, "Call now", "tel:+923088001980"],
  ["Email", EMAIL, "Send email", "mailto:" + EMAIL],
];

const services = ["Cloud and DevOps", "Cybersecurity", "Networking", "AI automation", "Software or web development", "SaaS product", "Digital marketing", "SEO", "Design or video", "E-commerce", "IT consulting", "Something else"];
const budgets = ["Not sure yet", "Under $500", "$500 to $2,000", "$2,000 to $10,000", "Above $10,000"];

const faqs = [
  ["What should I include?", "Your goal, the problem you face, any existing website or system, and your preferred timeline."],
  ["Do you work with clients outside Pakistan?", "Yes, international inquiries are welcome."],
  ["What happens next?", "We review your requirements and discuss scope and next steps with you."],
];

const css = `
.ct{--ink:#0c2233;--mute:#4f6676;--line:#d5e0e7;--teal:#0b7285;background:#f5f8fa;color:var(--ink);line-height:1.6}
.ct *{box-sizing:border-box;margin:0;padding:0}
.ct .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.ct .hero{background:radial-gradient(ellipse at 85% 0,#135e73,var(--ink) 65%);color:#fff;padding:80px 0 110px}
.ct h1{font-size:clamp(2.3rem,6vw,4rem);line-height:1.05;max-width:14ch}
.ct .hero p{max-width:56ch;margin-top:18px;color:#c5d6e0}
.ct a{color:var(--teal);font-weight:600}
.ct .channels{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:-56px}
.ct .channel{background:#fff;border:1px solid var(--line);border-top:5px solid var(--teal);border-radius:14px;padding:24px;box-shadow:0 14px 30px rgba(12,34,51,.1);overflow-wrap:anywhere}
.ct section{padding-top:64px;scroll-margin-top:90px}
.ct h2{font-size:2rem;line-height:1.2;margin-bottom:8px}
.ct .mute{color:var(--mute)}
.ct form{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px;margin-top:24px;box-shadow:0 18px 45px rgba(12,34,51,.1)}
.ct label{display:flex;flex-direction:column;gap:6px;font-weight:600}
.ct input,.ct select,.ct textarea{font:inherit;font-weight:400;color:var(--ink);background:#fff;border:1px solid #9fb3bf;border-radius:8px;padding:11px;width:100%}
.ct .full{grid-column:1/-1}
.ct .trap{display:none}
.ct button{font:inherit;font-weight:600;padding:12px 24px;border:0;border-radius:8px;background:var(--teal);color:#fff;cursor:pointer}
.ct details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin-top:12px}
.ct summary{cursor:pointer;font-weight:600}
.ct .end{padding-bottom:72px}
.ct :focus-visible{outline:3px solid #f0a500;outline-offset:2px}
.ct .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.ct .cta{padding:12px 22px;border-radius:8px;background:#fff;color:var(--ink);text-decoration:none}
.ct .cta.ghost{background:transparent;color:#fff;border:1px solid #6d8a9d}
.ct .layout{display:flex;flex-wrap:wrap;gap:20px;margin-top:24px;align-items:stretch}
.ct .layout aside{flex:1 1 260px;background:var(--ink);color:#fff;border-radius:16px;padding:28px}
.ct .layout aside ol{padding-left:20px;margin:18px 0 28px;color:#c5d6e0}
.ct .layout aside li{margin-bottom:14px}
.ct .layout form{flex:3 1 480px;margin:0;border-top:5px solid var(--teal);min-width:0}
.ct button.wa{margin-left:10px;background:#fff;color:var(--ink);border:1px solid var(--ink)}
.ct .channel{transition:transform .2s}
.ct .channel:hover{transform:translateY(-3px)}
@media (max-width:560px){.ct .layout form{flex-basis:100%;padding:20px;grid-template-columns:1fr}.ct button.wa{margin:10px 0 0}}
`;

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORM_ENDPOINT) {
      const body = Array.from(data.entries())
        .filter(([k]) => k !== "_gotcha")
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open. Press Send there to finish, or email ${EMAIL}.`);
      return;
    }

    setSending(true);
    setStatus("");
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Inquiry sent. Thank you for contacting us.");
    } catch {
      setStatus(`Your inquiry was not sent. Please try again or email ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  function sendWhatsApp(form: HTMLFormElement | null) {
    if (!form || !form.reportValidity()) return;
    const text = Array.from(new FormData(form).entries())
      .filter(([k, v]) => k !== "_gotcha" && v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    window.open(WA + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    setStatus("WhatsApp should open in a new tab. Press Send there to finish.");
  }

  return (
    <div className="ct">
      <style>{css}</style>
      <header className="hero">
        <div className="wrap">
          <h1>Let&apos;s start a conversation.</h1>
          <p>Have a project or a business challenge? Tell us what you have in mind. We are based in Islamabad and welcome international inquiries.</p>
          <div className="actions">
            <a className="cta" href="#contact-form">Start your project</a>
            <a className="cta ghost" href={hello}>Chat on WhatsApp</a>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="channels">
          {channels.map(([name, value, action, href]) => (
            <div className="channel" key={name}>
              <h3>{name}</h3>
              <p className="mute">{value}</p>
              <a href={href}>{action}</a>
            </div>
          ))}
        </div>

        <section id="contact-form">
          <h2>Tell us about your project</h2>
          <p className="mute">Fields marked * are required.</p>
          <div className="layout">
          <aside>
            <h3>What happens after you write</h3>
            <ol>
              <li>We review your goals and requirements.</li>
              <li>We discuss questions and scope with you.</li>
              <li>We agree the next steps before any work begins.</li>
            </ol>
            <p>Prefer to talk? Call {PHONE}.</p>
          </aside>
          <form onSubmit={submit}>
            <label>Full name *<input name="name" required autoComplete="name" /></label>
            <label>Business email *<input name="email" type="email" required autoComplete="email" /></label>
            <label>Company<input name="company" autoComplete="organization" /></label>
            <label>Country<input name="country" autoComplete="country-name" /></label>
            <label>Service required *
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Estimated budget
              <select name="budget">
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
            <label className="full">Project details *<textarea name="details" rows={6} required maxLength={1500} /></label>
            <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="full">
              <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send inquiry"}</button>
              <button type="button" className="wa" onClick={(e) => sendWhatsApp(e.currentTarget.form)}>Send via WhatsApp</button>
              <p className="mute">We use your details only to reply to your inquiry.</p>
              <p role="status">{status}</p>
            </div>
          </form>
          </div>
        </section>

        <section className="end">
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p className="mute">{a}</p></details>
          ))}
        </section>
      </div>
    </div>
  );
}
