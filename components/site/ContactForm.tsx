"use client";

import type { FormEvent } from "react";
import { Icon } from "./icons";
import { CONTACT_EMAIL } from "./contact";

/** Enquiry form that composes a pre-filled email. Nothing is sent to a server. */
export default function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const service = String(d.get("service"));
    const subject = "Codevolve enquiry — " + service;
    const body =
      "Hello Codevolve,\n\n" +
      d.get("message") +
      "\n\nName: " +
      d.get("name") +
      "\nEmail: " +
      d.get("email") +
      "\nService: " +
      service;
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=` + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required placeholder="Name" />
      </label>
      <label>
        Business email
        <input name="email" type="email" autoComplete="email" required placeholder="you@business.com" />
      </label>
      <label>
        I&apos;m interested in
        <select name="service" defaultValue="WhatsApp automation">
          <option>WhatsApp automation</option>
          <option>AI support agents</option>
          <option>Business workflows</option>
          <option>Other project</option>
        </select>
      </label>
      <label>
        Tell us a little more
        <textarea name="message" required placeholder="What would you like to automate?" />
      </label>
      <button type="submit" className="pill dark">
        Compose enquiry email <Icon name="arrow" />
      </button>
      <small>
        Opens your email app with the enquiry filled in. No form data is submitted to a server by this
        website.
      </small>
    </form>
  );
}
