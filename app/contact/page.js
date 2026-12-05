"use client";

import { useState } from "react";
import GoogleMap from "../../components/GoogleMap";
import { Arrow, InstagramIcon, WhatsAppIcon } from "../../components/Icons";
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
    email: "",
    phone: "",
    topic: "Subscription inquiry",
    area: "",
    goal: "Body recomposition",
    message: "",
  });
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  function makeBrief(event) {
    event.preventDefault();
    const text = `Hello LeanBox Guwahati,\n\nName: ${form.name}\nEmail: ${form.email || "Not provided"}\nPhone: ${form.phone}\nTopic: ${form.topic}\nArea / PIN: ${form.area || "Guwahati"}\nGoal focus: ${form.goal}\n\nMessage:\n${form.message}`;
    setBrief(text);
    setStatus("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Brief copied! Paste it into WhatsApp or email to LeanBox.");
    } catch {
      setStatus("Could not copy automatically. Please select and copy the text below.");
    }
  }

  const whatsappUrl = brief
    ? `https://wa.me/${leanboxPhoneRaw}?text=${encodeURIComponent(brief)}`
    : `https://wa.me/${leanboxPhoneRaw}?text=${encodeURIComponent("Hello LeanBox Guwahati, I would like to inquire about a meal subscription.")}`;

  return (
    <main className="inner-page">
      <section className="section-wrap contact-section">
        <div className="contact-grid">
          <div className="contact-left">
            <p className="eyebrow">
              <span className="eyebrow-line" /> INITIATE A CONSULTATION
            </p>
            <h2>
              Tell us about<br />
              <em>your routine &amp; goals.</em>
            </h2>
            <p className="contact-copy">
              Share your daily schedule, Guwahati delivery neighborhood, and nutrition preferences so our kitchen desk can help tailor your meal subscription.
            </p>

            <div className="contact-note">
              <span>DIRECT KITCHEN LINE</span>
              <p>Prefer an immediate telephone or WhatsApp conversation with our Guwahati team? Reach us at {leanboxPhone}.</p>
              <div className="contact-social-buttons">
                <a href={whatsappUrl} className="contact-whatsapp" target="_blank" rel="noreferrer">
                  <WhatsAppIcon />
                  <span>CONNECT ON WHATSAPP</span>
                  <Arrow />
                </a>
                <a href={leanboxInstagram} className="contact-instagram" target="_blank" rel="noreferrer">
                  <InstagramIcon />
                  <span>@leanbox.meal</span>
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <form className="contact-form editorial-contact-form" onSubmit={makeBrief}>
              <div className="form-grid">
                <label>
                  Your name
                  <input
                    required
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label>
                  Phone number
                  <input
                    required
                    type="tel"
                    placeholder="Phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  Inquiry type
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
                <label>
                  Guwahati area / PIN
                  <input
                    placeholder="e.g. Uzanbazar / 781001"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                  />
                </label>
                <label>
                  Goal focus
                  <select
                    value={form.goal}
                    onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  >
                    <option>Body recomposition</option>
                    <option>Fat loss (Cut)</option>
                    <option>Muscle gain (Bulk)</option>
                    <option>Daily balanced routine</option>
                  </select>
                </label>
                <label className="form-wide">
                  Tell us about your requirements
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your preferred delivery window (Lunch / Dinner), dietary preferences, or questions..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
              </div>
              <button className="form-button" type="submit">
                PREPARE YOUR INQUIRY BRIEF <Arrow />
              </button>
            </form>

            {brief && (
              <div className="brief-box" role="status">
                <div className="brief-head">
                  <h3>Your Prepared Inquiry</h3>
                  <button type="button" onClick={copyBrief}>
                    Copy brief text
                  </button>
                </div>
                <pre>{brief}</pre>
                <div className="brief-actions">
                  <a className="contact-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                    <WhatsAppIcon />
                    <span>SEND ON WHATSAPP</span>
                    <Arrow />
                  </a>
                </div>
                {status && <p className="brief-status">{status}</p>}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-wrap location-section">
        <div className="location-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" /> VISIT OUR KITCHEN HUB
            </p>
            <h2>
              Find us in<br />
              <em>Uzanbazar, Guwahati.</em>
            </h2>
            <p className="location-address">{leanboxAddress}</p>
            <a
              className="text-link location-map-cta"
              href={googleMapsSearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <Arrow />
            </a>
            <p className="map-note">
              Central batch-prep kitchen and dispatch hub serving Guwahati neighborhoods across Lunch and Dinner windows.
            </p>
          </div>
          <GoogleMap className="contact-page-map" />
        </div>
      </section>
    </main>
  );
}
