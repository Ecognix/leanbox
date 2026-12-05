"use client";

import { useState } from "react";
import { zones } from "../../lib/data";
import GoogleMap from "../../components/GoogleMap";
import { Arrow, CheckIcon } from "../../components/Icons";

export default function DeliveryPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  function checkZone(event) {
    event.preventDefault();
    const search = query.trim().toLowerCase();
    const match = zones.find((zone) => zone.area.toLowerCase() === search || zone.pin === search);
    setResult(match || { area: query.trim(), status: "Not listed", window: "Ask us to confirm your address" });
  }

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> GUWAHATI DELIVERY</p>
        <h1>Your city.<br /><em>Your drop.</em></h1>
        <p>Check indicative service coverage, then use Google Maps to locate our Uzanbazar starting point.</p>
      </section>
      <section className="section-wrap route-delivery-section">
        <div className="delivery-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SERVICE-AREA PREVIEW</p>
          <h2>Find your<br /><em>delivery zone.</em></h2>
          <p>Enter a Guwahati neighborhood or PIN to preview indicative coverage and a suggested window.</p>
          <form className="zone-checker" onSubmit={checkZone}>
            <label htmlFor="route-zone-query">YOUR AREA OR PIN CODE</label>
            <div><input id="route-zone-query" list="route-zone-options" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Uzanbazar or 781001" required /><datalist id="route-zone-options">{zones.map((zone) => <option key={zone.area} value={zone.area} />)}{zones.map((zone) => <option key={`${zone.pin}-${zone.area}`} value={zone.pin} />)}</datalist><button aria-label="Check delivery zone">→</button></div>
          </form>
          {result && <div className={result.status === "Active" ? "zone-result active" : "zone-result"} role="status"><span className="zone-result-icon">{result.status === "Active" ? "✓" : "i"}</span><div><strong>{result.status === "Active" ? `${result.area} is on the preview list` : `${result.area || "This area"} needs a quick check`}</strong><p>{result.status === "Active" ? `Indicative window: ${result.window} · PIN ${result.pin}` : result.window}</p></div></div>}
          <p className="coverage-note">Coverage and timing are indicative only. We’ll confirm your exact drop location before accepting orders.</p>
        </div>
        <GoogleMap className="route-map" />
      </section>
      <section className="section-wrap delivery-zone-list">
        <p className="eyebrow"><span className="eyebrow-line" /> AREAS IN THE SAMPLE ZONE LIST</p>
        <div>{zones.map((zone) => <article key={zone.area}><strong>{zone.area}</strong><span>{zone.pin}</span><small>{zone.status === "Active" ? zone.window : "Confirm with us"}</small></article>)}</div>
      </section>
    </main>
  );
}
