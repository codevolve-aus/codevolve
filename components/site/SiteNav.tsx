"use client";

import { useState } from "react";
import { Brand, Icon } from "./icons";

const links = [
  { href: "#services", label: "Services" },
  { href: "#solutions", label: "Use cases" },
  { href: "#approach", label: "Our approach" },
  { href: "#about", label: "About" },
];

/** Sticky pill navigation with a collapsible menu on small screens. */
export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-shell">
      <nav className="nav" aria-label="Main navigation">
        <Brand />
        <div className={open ? "navlinks open" : "navlinks"} id="navlinks">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="pill nav-cta">
          Talk to us <Icon name="arrow" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name="menu" />
        </button>
      </nav>
    </header>
  );
}
