"use client";

import { useState } from "react";

// [category, repo, title, description, tools]
const projects: string[][] = [
["Terraform","terraform-aws-ha-web-tier","Highly available web tier","Modular VPC, load balancer and Auto Scaling across two zones, with SSM instead of SSH.","Terraform, ALB, SSM"],
["Terraform","aws-terraform-s3-remote-state-locking","Remote state with locking","Hardened S3 backend with native locking and a concurrent-run test.","Terraform, S3"],
["Terraform","terraform-ec2-security-group","Hardened EC2 web server","Restricted SSH access, IMDSv2 and encrypted storage.","Terraform, EC2"],
["Terraform","terraform-aws-vpc-module","Reusable VPC module","Modular AWS networking foundation.","Terraform, VPC"],
["AWS","aws-rds-private-subnet-backups","Private RDS with backups","Encrypted MySQL in private subnets with automated backups.","RDS, Secrets Manager"],
["AWS","aws-s3-cloudfront-oac-hosting","Private S3 site on CloudFront","Static hosting with Origin Access Control and a least-privilege deploy role.","S3, CloudFront, IAM"],
["AWS","aws-alb-autoscaling-ec2","Load balancing and auto scaling","Health checks, self-healing and CloudWatch-based scaling.","ALB, EC2, CloudWatch"],
["AWS","aws-custom-vpc-nat","Custom VPC with NAT","Public and private subnets with outbound-only access for private servers.","VPC, NAT Gateway"],
["AWS","aws-vpc-networking-project","VPC networking and automation","Network build with automation scripts and clean-up.","VPC, Shell"],
["AWS","aws-foundation-and-billing","AWS foundation and budgets","Secure starter setup with IAM and budget alerts.","IAM, Budgets"],
["CI/CD","trivy-devsecops-pipeline","DevSecOps scanning pipeline","GitHub Actions scans Docker images with Trivy and blocks the build on high or critical vulnerabilities.","GitHub Actions, Trivy, Docker"],
["CI/CD","aws-ecr-ci-pipeline","Keyless CI pipeline","GitHub Actions publishes images to Amazon ECR using OIDC.","GitHub Actions, ECR"],
["DevOps","automated-lamp-stack-aws-ansible","Automated LAMP stack","One-command Apache, MySQL and PHP deployment on EC2.","Ansible, EC2"],
["DevOps","Os-administration-automation","Linux administration scripts","Monitoring, backup and automation tasks.","Linux, Bash"],
["Docker","aws-ecr-ec2-docker-deployment","Private image deployment","ECR image deployed to EC2 with IAM and SSM.","Docker, ECR, SSM"],
["Docker","docker-compose-flask-postgres","Flask and PostgreSQL app","Multi-container app with private networking and health checks.","Compose, Python"],
["Docker","docker-healthcheck-flask","Health-checked Flask API","Gunicorn, a non-root user and a tested failure case.","Docker, Flask"],
["Docker","docker-nginx-automated-webapp","Nginx web app","Containerised site with automated verification scripts.","Docker, Nginx"]
];

const filters = ["All", "CI/CD", "AWS", "Terraform", "DevOps", "Docker"];
const featured = ["terraform-aws-ha-web-tier", "trivy-devsecops-pipeline", "aws-ecr-ci-pipeline"];

const css = `
.pf{--ink:#0c2233;--bg:#f5f8fa;--card:#fff;--line:#d5e0e7;--mute:#4f6676;--accent:#0b7285}
.pf *{box-sizing:border-box;margin:0;padding:0}
.pf{font:16px/1.6 "Segoe UI",system-ui,sans-serif;background:var(--bg);color:var(--ink)}
.pf a{color:var(--accent)}
.pf .wrap{max-width:1120px;margin:auto;padding:0 20px}
.pf header{background:var(--ink);color:#fff;padding:72px 0 56px}
.pf h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;max-width:16ch}
.pf header p{max-width:60ch;margin:18px 0 26px;color:#c5d6e0}
.pf .btn{display:inline-block;background:#fff;color:var(--ink);padding:11px 20px;border-radius:6px;font-weight:600;text-decoration:none;margin:0 8px 8px 0}
.pf .btn.alt{background:transparent;color:#fff;border:1px solid #6d8a9d}
.pf section{padding:56px 0 0}
.pf h2{font-size:1.8rem;margin-bottom:8px}
.pf .note{color:var(--mute);max-width:70ch}
.pf .filters{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0}
.pf .filters button{font:inherit;padding:7px 16px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;cursor:pointer}
.pf .filters button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#fff}
.pf .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}
.pf article{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:22px;display:flex;flex-direction:column;gap:10px}
.pf article[hidden]{display:none}
.pf article h3{font-size:1.12rem;line-height:1.35}
.pf article p{color:var(--mute);font-size:.95rem}
.pf article small{font-weight:600}
.pf article a{margin-top:auto;font-weight:600}
.pf .skills{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));column-gap:40px;margin-top:20px}
.pf .skills div{border-top:2px solid var(--ink);padding:14px 0 26px}
.pf .skills p{color:var(--mute)}
.pf footer{margin-top:40px;background:var(--ink);color:#fff;padding:48px 0}
.pf footer p{margin-bottom:18px}
.pf :focus-visible{outline:3px solid #f0a500;outline-offset:2px}
.pf .path{margin-top:22px;padding-left:28px}
.pf .path li{border-left:3px solid var(--accent);background:var(--card);padding:16px 20px;margin-bottom:12px}
.pf .path li::marker{font-weight:700;color:var(--accent)}
.pf .path p,.pf .path span{color:var(--mute)}
.pf section{scroll-margin-top:60px}
.pf header{background:radial-gradient(ellipse at 85% 0,#135e73,var(--ink) 65%)}
.pf .feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:28px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:28px;margin-top:18px}
.pf .feat p{color:var(--mute);margin:8px 0}
.pf .feat p b{color:var(--ink)}
.pf .feat ol{list-style:none;align-self:center;text-align:center}
.pf .feat li{background:var(--ink);color:#fff;border-radius:8px;padding:10px}
.pf .feat li+li::before{content:"↓";display:block;color:#8fdbe8}
.pf #more{font:inherit;font-weight:600;margin-top:20px;padding:10px 20px;border:1px solid var(--ink);background:transparent;color:var(--ink);border-radius:6px;cursor:pointer}
.pf #more[hidden]{display:none}
.pf nav{background:var(--ink);border-bottom:1px solid #27445a}
.pf nav .wrap{display:flex;flex-wrap:wrap;gap:6px 26px;padding-top:14px;padding-bottom:14px}
.pf nav a{color:#c5d6e0;text-decoration:none;font-weight:600}
.pf section{scroll-margin-top:90px}
`;

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const [all, setAll] = useState(false);
  const others = projects.filter(([, repo]) => !featured.includes(repo));
  const shown =
    active === "All"
      ? all ? projects : others.slice(0, 6)
      : projects.filter(([c]) => c === active);

  return (
    <div className="pf">
      <style>{css}</style>
<nav aria-label="Portfolio sections"><div className="wrap">
<a href="#featured">Featured</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="/contact">Contact</a>
</div></nav>
<header><div className="wrap">
<h1>Secure cloud, automated delivery.</h1>
<p>Muhammad Sheraz Gondal, Cloud and DevOps Engineer and founder of Gondal Digital Agency. AWS, Terraform, CI/CD and AI automation, with project code on GitHub.</p>
<a className="btn" href="#projects">See projects</a>
<a className="btn alt" href="https://www.gondaldigitalagency.com/contact">Discuss a project</a>
</div></header>

<div className="wrap">
<section id="featured">
<h2>Featured work</h2>
<div className="feat"><div><h3>Highly available web tier</h3><p><b>Problem:</b> A single server is a single point of failure.</p><p><b>Solution:</b> Modular Terraform builds the VPC, load balancer and Auto Scaling group.</p><p><b>Result:</b> Private access through SSM, with no SSH.</p><a href="https://github.com/sherazgondal5212/terraform-aws-ha-web-tier">View code on GitHub</a></div><ol aria-label="Architecture flow"><li>Users</li><li>Load balancer</li><li>Auto Scaling in 2 zones</li></ol></div>
<div className="feat"><div><h3>Security gate for container images</h3><p><b>Problem:</b> Vulnerable images can slip into a release.</p><p><b>Solution:</b> GitHub Actions scans each image and reports to the Security tab.</p><p><b>Result:</b> High or critical findings stop the pipeline.</p><a href="https://github.com/sherazgondal5212/trivy-devsecops-pipeline">View code on GitHub</a></div><ol aria-label="Architecture flow"><li>Code push</li><li>Build image</li><li>Trivy scan</li><li>Pass or block</li></ol></div>
<div className="feat"><div><h3>Keyless delivery to Amazon ECR</h3><p><b>Problem:</b> Stored AWS keys can leak.</p><p><b>Solution:</b> GitHub Actions signs in with short-lived OIDC tokens.</p><p><b>Result:</b> No long-lived AWS keys stored in GitHub.</p><a href="https://github.com/sherazgondal5212/aws-ecr-ci-pipeline">View code on GitHub</a></div><ol aria-label="Architecture flow"><li>Code push</li><li>GitHub Actions</li><li>OIDC login</li><li>Amazon ECR</li></ol></div>
</section>

<section id="cloud-devops">
<h2>Cloud and DevOps roadmap</h2>
<p className="note">The path from containers to secure automated delivery. It covers skills I am building and applying, step by step.</p>
<ol className="path">
<li><h3>Docker and containers</h3><p>Dockerfiles, images, volumes, networks, Compose, Amazon ECR, multi-stage builds, health checks</p><a href="https://github.com/sherazgondal5212/aws-ecr-ec2-docker-deployment">See a related project</a></li>
<li><h3>Kubernetes</h3><p>Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, Helm, EKS, autoscaling, RBAC</p><span>Project coming soon</span></li>
<li><h3>Terraform</h3><p>Providers, variables, remote S3 state, modules, workspaces, plan and apply, drift detection</p><a href="https://github.com/sherazgondal5212/terraform-aws-ha-web-tier">See a related project</a></li>
<li><h3>AWS architecture</h3><p>VPC, subnets, NAT, IAM, EC2, S3, RDS, ALB, Auto Scaling, Route 53, HTTPS, CloudWatch, cost control</p><a href="https://github.com/sherazgondal5212/aws-alb-autoscaling-ec2">See a related project</a></li>
<li><h3>DevSecOps</h3><p>GitHub Actions, Jenkins, Trivy, SonarQube, Secrets Manager, least privilege, Kyverno or OPA policies</p><a href="https://github.com/sherazgondal5212/trivy-devsecops-pipeline">See a related project</a></li>
</ol>
</section>

<section id="projects">
<h2>Projects</h2>
<p className="note">These are self-directed portfolio projects, not paid client work.</p>
<div className="filters">
{filters.map((f) => (
<button key={f} type="button" aria-pressed={f === active} onClick={() => setActive(f)}>{f}</button>
))}
</div>
<div className="grid">
{shown.map(([, repo, title, text, tools]) => (
<article key={repo}>
<h3>{title}</h3>
<p>{text}</p>
<small>{tools}</small>
<a href={`https://github.com/sherazgondal5212/${repo}`} target="_blank" rel="noopener noreferrer">View code on GitHub</a>
</article>
))}
</div>
{active === "All" && (
<button type="button" id="more" onClick={() => setAll(!all)}>{all ? "Show fewer projects" : "Show all projects"}</button>
)}
</section>

<section id="skills">
<h2>Beyond cloud</h2>
<div className="skills">
<div><h3>Web and app development</h3><p>Business websites, web apps, HTML, CSS, JavaScript, React, Next.js, Python, WordPress, mobile apps with Flutter</p></div>
<div><h3>E-commerce</h3><p>Shopify, WooCommerce, store setup, Amazon FBA, Etsy and TikTok Shop management</p></div>
<div><h3>AI and automation</h3><p>AI chatbots and receptionists, workflow automation, n8n, Make.com, Zapier, Botpress, Voiceflow</p></div>
<div><h3>Marketing and SEO</h3><p>Technical and AI SEO, Google Business Profile, Meta, Google, TikTok and YouTube ads, social media, email marketing, analytics</p></div>
<div><h3>Design and content</h3><p>UI/UX, branding, graphic design, video design, copywriting</p></div>
</div>
</section>
<section id="experience">
<h2>Experience and education</h2>
<div className="skills">
<div><h3>Founder and CEO</h3><p>Gondal Digital Agency, January 2021 to present</p></div>
<div><h3>Cloud and DevOps Engineer</h3><p>June 2024 to present, Islamabad</p></div>
<div><h3>BS Information Technology</h3><p>Riphah International University, 2021 to 2025, CGPA 3.62</p></div>
<div><h3>Foundations of Project Management</h3><p>Google certificate, July 2026</p></div>
</div>
</section>
</div>

<footer><div className="wrap">
<h2>Have a project in mind?</h2>
<p>Email <a style={{ color: "#8fdbe8" }} href="mailto:info@gondaldigitalagency.com">info@gondaldigitalagency.com</a></p>
<a className="btn" href="https://github.com/sherazgondal5212">View GitHub profile</a>
<a className="btn alt" href="https://www.linkedin.com/in/sherazgondal">Connect on LinkedIn</a>
</div></footer>
    </div>
  );
}
