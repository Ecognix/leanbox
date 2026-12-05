"use client";

import { useState } from "react";
import GoogleMap from "../../components/GoogleMap";
import {
  googleMapsSearchUrl,
  leanboxAddress,
  leanboxInstagram,
  leanboxPhone,
  leanboxPhoneRaw,
} from "../../lib/location";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    area: "",
    topic: "Subscription inquiry",
    message: "",
  });
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const text = `Hello LeanBox Guwahati,\n\nName: ${form.name}\nPhone: ${form.phone}\nArea / PIN: ${form.area || "Guwahati"}\nInquiry: ${form.topic}\n\nMessage:\n${form.message}`;
    setBrief(text);
    setCopied(false);
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const whatsappUrl = brief
    ? `https://wa.me/${leanboxPhoneRaw}?text=${encodeURIComponent(brief)}`
    : `https://wa.me/${leanboxPhoneRaw}?text=${encodeURIComponent("Hello LeanBox, I would like to inquire about a meal subscription in Guwahati.")}`;

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> CONTACT LEANBOX
        </p>
        <h1>
          Questions, catering,<br />
          <em>or custom plans.</em>
        </h1>
        <p>
          Reach our Uzanbazar kitchen team directly for subscription support, corporate meal drops, or delivery zone confirmation in Guwahati.
        </p>
      </section>

      <section className="section-wrap contact-page-grid">
        <div className="contact-info-card">
          <p className="eyebrow">
            <span className="eyebrow-line" /> DIRECT CHANNELS
          </p>
          <h2>Talk to our kitchen desk.</h2>
          <p className="muted-copy">
            Prefer a quick call or WhatsApp message? Connect directly with our Guwahati operations desk.
          </p>

          <div className="contact-details-list">
            <div>
              <span>PHONE & WHATSAPP</span>
              <a href={`tel:${leanboxPhoneRaw.startsWith("+") ? leanboxPhoneRaw : `+${leanboxPhoneRaw}`}`}>
                {leanboxPhone}
              </a>
            </div>
            <div>
              <span>KITCHEN ADDRESS</span>
              <p>{leanboxAddress}</p>
            </div>
            <div>
              <span>INSTAGRAM</span>
              <a href={leanboxInstagram} target="_blank" rel="noreferrer">
                @leanbox.meal ↗
              </a>
            </div>
          </div>

          <div className="contact-action-row">
            <a className="button button-orange" href={whatsappUrl} target="_blank" rel="noreferrer">
              Message on WhatsApp →
            </a>
            <a className="button button-outline" href={googleMapsSearchUrl} target="_blank" rel="noreferrer">
              Directions ↗
            </a>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <p className="eyebrow">
            <span className="eyebrow-line" /> PREPARE YOUR MESSAGE
          </p>
          <div className="contact-form-fields">
            <label>
              <span>YOUR NAME</span>
              <input
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              <span>PHONE NUMBER</span>
              <input
                required
                type="tel"
                placeholder="+91 98..."
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            <label>
              <span>GUWAHATI AREA / PIN</span>
              <input
                placeholder="e.g. Uzanbazar / 781001"
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
              />
            </label>
            <label>
              <span>TOPIC</span>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              >
                <option>Subscription inquiry</option>
                <option>Delivery zone confirmation</option>
                <option>Custom macro or dietary note</option>
                <option>Corporate / gym bulk boxes</option>
              </select>
            </label>
            <label className="full-span">
              <span>HOW CAN WE HELP?</span>
              <textarea
                required
                rows={4}
                placeholder="Share your goal, preferred lunch/dinner window, or questions..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
          </div>
          <button type="submit" className="button button-orange contact-submit-btn">
            Prepare WhatsApp / Email Brief →
          </button>

          {brief && (
            <div className="contact-brief-preview" role="status">
              <div className="contact-brief-head">
                <strong>Ready to send</strong>
                <button type="button" onClick={copyBrief}>
                  {copied ? "Copied ✓" : "Copy text"}
                </button>
              </div>
              <pre>{brief}</pre>
              <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer">
                Open in WhatsApp with this message ↗
              </a>
            </div>
          )}
        </form>
      </section>

      <section className="section-wrap contact-map-section">
        <div className="contact-map-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" /> FIND US ON THE MAP
            </p>
            <h2>
              Uzanbazar,<br />
              <em>Guwahati.</em>
            </h2>
          </div>
          <p className="muted-copy">
            19, Satya Bora Road, Uzanbazar, Guwahati-781001 — our central dispatch point for daily meal drops across the city.
          </p>
        </div>
        <GoogleMap className="contact-page-map" />
      </section>
    </main>
  );
}
