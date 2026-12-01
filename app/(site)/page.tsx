import type { Metadata, Viewport } from "next";
import CopyrightYear from "@/components/CopyrightYear";
import ContactForm from "@/components/site/ContactForm";
import FeatureGrid from "@/components/site/FeatureGrid";
import InfoDialog from "@/components/site/InfoDialog";
import SiteNav from "@/components/site/SiteNav";
import WorkflowDemo from "@/components/site/WorkflowDemo";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/components/site/contact";
import { Brand, Icon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: { absolute: "Codevolve — WhatsApp Automation, AI Agents & Workflows" },
  description:
    "Codevolve builds WhatsApp automation, AI support agents and connected business workflows. Talk to us about automating orders, appointments and customer support.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Codevolve — Make work flow.",
    description: "WhatsApp automation, AI agents and intelligent workflows for your business.",
    type: "website",
    url: "/",
    siteName: "Codevolve",
  },
  other: { "facebook-domain-verification": "40676ihyyo0i8rd0riiry3ap6jhnb6" },
};

export const viewport: Viewport = { themeColor: "#f7f7f5" };

const services = [
  {
    icon: "bot" as const,
    title: "AI support agents",
    desc: "Assist customers using your own business knowledge, route complex requests to your team and connect AI to approved business actions.",
    cta: "Discuss an AI agent",
  },
  {
    icon: "flow" as const,
    title: "Connected workflows",
    desc: "Bring your apps, APIs, databases and daily operations together. Automate repetitive tasks, notifications and data movement.",
    cta: "Discuss a workflow",
  },
];

const steps = [
  { num: "STEP 01 — DISCOVER", title: "Understand your work.", desc: "Map your current process, customer needs and the repetitive tasks worth automating." },
  { num: "STEP 02 — BUILD", title: "Connect the pieces.", desc: "Design and test a workflow around your business rules, approved tools and integrations." },
  { num: "STEP 03 — IMPROVE", title: "Keep it evolving.", desc: "Review feedback, monitor outcomes and refine the automation as your business grows." },
];

/** Hero illustration: a WhatsApp message flowing through an AI agent to a reply. */
function HeroGraph() {
  return (
    <div
      className="hero-graph"
      aria-label="Example workflow: WhatsApp enquiry is routed to an AI agent, business tools and a customer response."
    >
      <svg viewBox="0 0 1050 264" role="img" aria-label="Connected automation workflow">
        <path
          className="edge"
          d="M134 126H215Q240 126 240 101V66H315M240 126V193H315M405 66H470Q490 66 490 91V126H545M405 193H470Q490 193 490 168V126H545M635 126H720M810 126H895"
        />
        <path
          className="pulse"
          d="M134 126H215Q240 126 240 101V66H315M405 66H470Q490 66 490 91V126H545M635 126H720M810 126H895"
        />
        <g transform="translate(44 81)">
          <rect className="nodebg" width="90" height="90" rx="17" />
          <svg x="24" y="24" width="42" height="42" viewBox="0 0 24 24" className="wa-icon">
            <use href="#i-wa" />
          </svg>
          <text className="node-label" x="45" y="112" textAnchor="middle">WhatsApp</text>
          <text className="node-sub" x="45" y="128" textAnchor="middle">NEW MESSAGE</text>
        </g>
        <g transform="translate(315 21)">
          <rect className="nodebg" width="90" height="90" rx="17" />
          <svg x="25" y="25" width="40" height="40" viewBox="0 0 24 24" className="node-icon">
            <use href="#i-bot" />
          </svg>
          <text className="node-label" x="45" y="110" textAnchor="middle">AI agent</text>
        </g>
        <g transform="translate(315 148)">
          <rect className="nodebg" width="90" height="90" rx="17" />
          <svg x="25" y="25" width="40" height="40" viewBox="0 0 24 24" className="node-icon">
            <use href="#i-flow" />
          </svg>
          <text className="node-label" x="45" y="110" textAnchor="middle">Business rules</text>
        </g>
        <g transform="translate(545 81)">
          <rect className="nodebg" width="90" height="90" rx="17" />
          <g className="node-icon" transform="translate(24 22)">
            <ellipse cx="21" cy="8" rx="17" ry="7" />
            <path d="M4 8v28c0 9 34 9 34 0V8M4 22c0 9 34 9 34 0" />
          </g>
          <text className="node-label" x="45" y="112" textAnchor="middle">Business data</text>
          <text className="node-sub" x="45" y="128" textAnchor="middle">LOOK UP</text>
        </g>
        <g transform="translate(720 81)">
          <rect className="nodebg" width="90" height="90" rx="17" />
          <g className="node-icon" transform="translate(24 24)">
            <rect x="4" y="4" width="34" height="34" rx="8" />
            <path d="m12 21 7 7 13-14" />
          </g>
          <text className="node-label" x="45" y="112" textAnchor="middle">Validate action</text>
          <text className="node-sub" x="45" y="128" textAnchor="middle">CONFIRM</text>
        </g>
        <g transform="translate(895 81)">
          <rect className="nodebg done" width="90" height="90" rx="17" />
          <svg x="24" y="24" width="42" height="42" viewBox="0 0 24 24" className="wa-icon">
            <use href="#i-wa" />
          </svg>
          <text className="node-label" x="45" y="112" textAnchor="middle">Send reply</text>
          <text className="node-sub" x="45" y="128" textAnchor="middle">CUSTOMER</text>
        </g>
      </svg>
    </div>
  );
}

/** Organisation details for search engines and business verification (schema.org). */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Codevolve",
  legalName: "Codevolve Pty Ltd",
  url: "https://codevolve.com.au/",
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE_HREF.replace("tel:", ""),
  address: { "@type": "PostalAddress", addressCountry: "AU" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <SiteNav />

      <main id="main">
        <section className="hero dot-grid" id="home">
          <div className="wrap">
            <div className="eyebrow mono">
              <span className="status-dot" /> WhatsApp · AI · Automation
            </div>
            <h1>
              Less manual work.<span>More meaningful work.</span>
            </h1>
            <p className="lead">
              We build WhatsApp automations, intelligent support agents and connected workflows that help
              your business run better.
            </p>
            <div className="actions">
              <a className="pill" href="#contact">
                Let&apos;s automate <Icon name="arrow" />
              </a>
              <a className="pill secondary" href="#solutions">
                Explore use cases
              </a>
            </div>
            <HeroGraph />
            <div className="graph-caption mono">
              <span className="status-dot" /> Example workflow · from message to action
            </div>
          </div>
        </section>

        <section className="section wrap" id="services">
          <div className="section-heading">
            <span className="mono">01 / What we build</span>
            <h2>
              Automation that fits
              <br />
              the way you work.
            </h2>
            <p>
              From a simple customer enquiry to a complete connected business process, we design around
              the outcome you need.
            </p>
          </div>
          <div className="services">
            <article className="service featured">
              <div className="service-icon">
                <Icon name="wa" />
              </div>
              <div className="mono">Our core focus</div>
              <h3>WhatsApp automation</h3>
              <p>
                Turn everyday conversations into orders, bookings and helpful responses. Build rule-based
                menus, interactive buttons and business-specific AI experiences using the WhatsApp
                Business Platform.
              </p>
              <a href="#solutions">
                Explore WhatsApp use cases <Icon name="arrow" />
              </a>
            </article>
            {services.map((s) => (
              <article key={s.title} className="service">
                <div className="service-icon">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <a href="#contact">
                  {s.cta} <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="solutions" style={{ paddingTop: 18 }}>
          <div className="section-heading">
            <span className="mono">02 / See it in action</span>
            <h2>
              One conversation.
              <br />
              Many possibilities.
            </h2>
            <p>Explore interactive examples of the workflows we can build for your business.</p>
          </div>
          <WorkflowDemo />
        </section>

        <section className="section wrap" id="approach">
          <div className="section-heading">
            <span className="mono">03 / Our approach</span>
            <h2>Built for real businesses.</h2>
            <p>Thoughtful automation combines clear rules, useful AI and people who stay in control.</p>
          </div>
          <FeatureGrid />
          <div className="process">
            {steps.map((s) => (
              <article key={s.num} className="step">
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="about" style={{ paddingTop: 0 }}>
          <div className="section-heading" style={{ marginBottom: 0 }}>
            <span className="mono">04 / About Codevolve</span>
            <h2>Technology with a purpose.</h2>
            <p>
              Codevolve Pty Ltd is an Australian AI and automation business focused on practical software
              solutions. We help
              businesses explore and implement WhatsApp automation, AI support agents and workflows that
              connect their everyday tools.
            </p>
          </div>
        </section>

        <section className="wrap contact-section" id="contact">
          <div className="contact">
            <div>
              <span className="mono">05 / Let&apos;s talk</span>
              <h2>What would you like to automate?</h2>
              <p>
                Tell us about your business and the process you want to improve. We&apos;ll explore what an
                automation could look like.
              </p>
              <div className="contact-links">
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  <Icon name="mail" />
                  {CONTACT_EMAIL}
                </a>
                <a href={CONTACT_PHONE_HREF}>
                  <Icon name="phone" />
                  {CONTACT_PHONE}
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <Brand />
              <p>
                AI agents. WhatsApp automation.
                <br />
                Connected business workflows.
              </p>
              <p className="legal-name">Codevolve Pty Ltd</p>
            </div>
            <div className="foot-col">
              <h3>Explore</h3>
              <a href="#services">Services</a>
              <a href="#solutions">Use cases</a>
              <a href="#about">About Codevolve</a>
              <InfoDialog label="Website privacy notice" title="Website privacy notice">
                <p>
                  This website is operated by Codevolve Pty Ltd (“Codevolve”). It provides information
                  about Codevolve&apos;s services. It does not include
                  analytics trackers, advertising cookies or a server-side enquiry form.
                </p>
                <p>
                  If you contact us by email or phone, we receive the information you choose to share to
                  respond to your enquiry. The website hosting provider may collect standard technical
                  access logs.
                </p>
                <p>
                  For questions about personal information, access, correction or deletion requests,
                  contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </p>
                <p>Specific project or service data handling arrangements will be provided separately as applicable.</p>
              </InfoDialog>
            </div>
            <div className="foot-col">
              <h3>Contact</h3>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
              <a href="https://codevolve.com.au/">codevolve.com.au</a>
              <InfoDialog label="Data enquiries" title="Data enquiries">
                <p>
                  For questions or requests concerning information you have shared with Codevolve, email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Data%20enquiry`}>{CONTACT_EMAIL}</a> with the
                  subject “Data enquiry”. Please do not include sensitive information unnecessarily.
                </p>
                <p>For any integrated service, the relevant project-specific data handling terms will apply.</p>
              </InfoDialog>
            </div>
          </div>
          <div className="foot-bottom">
            <span>
              © <CopyrightYear /> Codevolve Pty Ltd. All rights reserved.
            </span>
            <span>Independent automation services. Not affiliated with or endorsed by Meta.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
