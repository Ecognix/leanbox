"use client";

import { useState } from "react";
import { planRates } from "../../lib/data";
import { Arrow } from "../../components/Icons";

const money = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function PlansPage() {
  const [mealsPerDay, setMealsPerDay] = useState(1);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [duration, setDuration] = useState(1);
  const meals = mealsPerDay * daysPerWeek * duration;
  const total = meals * planRates[duration];

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> PLANS & THE LEANBOX MODEL</p>
        <h1>Clear choices.<br /><em>No long pitch.</em></h1>
        <p>Estimate your meal count and sample upfront total before you start. No payment is collected on this preview.</p>
      </section>
      <section className="section-wrap route-plans-section">
        <div className="estimator-card">
          <div className="estimator-controls">
            <div className="control-group"><span className="control-label">MEALS PER DAY</span><div className="segmented">{[1, 2].map((value) => <button key={value} className={mealsPerDay === value ? "selected" : ""} aria-pressed={mealsPerDay === value} onClick={() => setMealsPerDay(value)}>{value} meal{value > 1 ? "s" : ""}</button>)}</div></div>
            <div className="control-group"><span className="control-label">DELIVERY DAYS / WEEK</span><div className="segmented">{[5, 6].map((value) => <button key={value} className={daysPerWeek === value ? "selected" : ""} aria-pressed={daysPerWeek === value} onClick={() => setDaysPerWeek(value)}>{value} days</button>)}</div></div>
            <div className="control-group"><span className="control-label">PLAN LENGTH</span><div className="duration-options">{[[1, "Weekly"], [2, "Bi-weekly"], [4, "Monthly"]].map(([value, label]) => <button key={value} className={duration === value ? "duration-option selected" : "duration-option"} aria-pressed={duration === value} onClick={() => setDuration(value)}><span>{label}</span><small>{money(planRates[value])} / meal</small>{value === 4 && <i>BEST VALUE</i>}</button>)}</div></div>
            <p className="estimate-note"><span>↗</span> Sample prices only. Live pricing and checkout are not enabled.</p>
          </div>
          <div className="estimate-summary">
            <span className="summary-label">YOUR PLAN PREVIEW</span><strong className="estimate-total">{money(total)}<small> upfront estimate</small></strong><div className="summary-rule" />
            <div className="summary-line"><span>Meals in cycle</span><b>{meals} meals</b></div>
            <div className="summary-line"><span>Average / meal</span><b>{money(planRates[duration])}</b></div>
            <div className="summary-line"><span>Estimated energy</span><b>{(meals * 620).toLocaleString("en-IN")} kcal</b></div>
            <div className="summary-line"><span>Estimated protein</span><b>{(meals * 48).toLocaleString("en-IN")} g</b></div>
            <a className="button button-orange estimate-cta" href="/signup">Continue to sign up <span>→</span></a>
          </div>
        </div>
        <p className="macro-estimate-note">Nutrition totals are rough sample estimates across meals in this cycle, not a daily target or individualized nutrition advice.</p>
        <div className="route-model-grid">
          <article><span>01 / ZERO-CAPEX</span><h2>Partner kitchens.<br /><em>Less idle spend.</em></h2><p>LeanBox’s partner-kitchen model avoids building a dedicated facility from scratch. Kitchen partners and fulfillment details must be confirmed before launch.</p></article>
          <article><span>02 / PREPAID CYCLES</span><h3>Upfront by choice</h3><p>Prepaid orders can support a negative-working-capital cycle when supplier terms and fulfillment timing align. Clear terms should always come before payment.</p></article>
          <article><span>03 / QUALITY CHECKS</span><h3>Consistency, on repeat</h3><p>Defined recipes, handling checks and a predictable delivery rhythm support reliable fulfillment.</p></article>
        </div>
      </section>
    </main>
  );
}
