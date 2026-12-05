"use client";

import { useState } from "react";
import { goals } from "../../lib/data";

export default function MacroAiPage() {
  const [goal, setGoal] = useState("Maintenance");
  const [calories, setCalories] = useState(2000);
  const [protein, setProtein] = useState(140);
  const [weight, setWeight] = useState(72);
  const [activity, setActivity] = useState("Moderate");
  const [diet, setDiet] = useState("No preference");
  const [result, setResult] = useState(null);
  const recommendation = goal === "Fat loss" ? "cut" : goal === "Muscle gain" ? "bulk" : calories < 1700 ? "cut" : calories > 2400 || protein >= 170 || activity === "High" ? "bulk" : "recomp";
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Ask about the six-day wheel, sample macros, delivery zones or plan pricing.");

  function ask(event) {
    event.preventDefault();
    const message = question.toLowerCase();
    if (message.includes("delivery") || message.includes("zone") || message.includes("pin")) {
      setAnswer("Use the delivery-zone checker to search a Guwahati area or PIN. The listed areas and windows are sample previews that need confirmation.");
    } else if (message.includes("pause") || message.includes("sunday")) {
      setAnswer("The dashboard preview lets you try pausing a sample day. Live pause cutoffs and Sunday availability are not connected yet.");
    } else if (message.includes("macro") || message.includes("protein") || message.includes("menu")) {
      setAnswer("Each sample menu item shows estimated calories, protein, carbs, fats and allergen tags. Recipe nutrition still needs verification before launch.");
    } else {
      setAnswer("I can help you explore sample menu macros, the six-day wheel, sample plan pricing and Guwahati zone previews. What would you like to check?");
    }
    setQuestion("");
  }

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> MACRO AI · DEMO</p>
        <h1>Find your<br /><em>starting point.</em></h1>
        <p>Share your goal and a few preferences to preview a meal style. This rule-based demo is for meal discovery, not health advice.</p>
      </section>
      <section className="section-wrap macro-route-grid">
        <div className="matcher-card">
          <p className="control-label">YOUR SAMPLE PROFILE</p>
          <label className="form-label">PRIMARY GOAL<select value={goal} onChange={(event) => { setGoal(event.target.value); setResult(null); }}><option>Fat loss</option><option>Muscle gain</option><option>Maintenance</option></select></label>
          <div className="form-row"><label className="form-label">WEIGHT<input type="number" min="35" max="200" value={weight} onChange={(event) => setWeight(Number(event.target.value))} /><small>kg</small></label><label className="form-label">ACTIVITY<select value={activity} onChange={(event) => setActivity(event.target.value)}><option>Sedentary</option><option>Light</option><option>Moderate</option><option>High</option></select></label></div>
          <label className="form-label">FOOD PREFERENCE<select value={diet} onChange={(event) => setDiet(event.target.value)}><option>No preference</option><option>Vegetarian</option><option>Pescatarian</option><option>Egg-friendly</option></select></label>
          <label className="range-label" htmlFor="route-calories"><span>Daily calorie target</span><strong>{calories.toLocaleString("en-IN")} kcal</strong></label><input id="route-calories" className="route-range" type="range" min="1400" max="3000" step="50" value={calories} onChange={(event) => { setCalories(Number(event.target.value)); setResult(null); }} />
          <label className="range-label" htmlFor="route-protein"><span>Daily protein target</span><strong>{protein} g</strong></label><input id="route-protein" className="route-range" type="range" min="60" max="220" step="5" value={protein} onChange={(event) => { setProtein(Number(event.target.value)); setResult(null); }} />
          <button className="button button-orange auth-submit" onClick={() => setResult(recommendation)}>Find my meal style <span>→</span></button>
          {result && <div className="match-result" role="status"><span>YOUR STARTING POINT</span><strong>{goals[result].label}</strong><p>{goals[result].note} Profile saved only for this preview: {weight} kg, {activity.toLowerCase()}, {diet.toLowerCase()}.</p><a className="text-link" href="/signup">Load this plan →</a></div>}
          <p className="ai-safety-note">General meal discovery only. Not medical advice or a personalized nutrition prescription.</p>
        </div>
        <aside className="concierge-card route-concierge">
          <div className="concierge-top"><div className="concierge-brand"><span className="brand-mark">L</span><span>LEANBOX CONCIERGE<small>RULE-BASED PREVIEW</small></span></div><span className="demo-badge"><i /> DEMO</span></div>
          <div className="concierge-status"><span className="concierge-pulse" /> GUWAHATI / MEAL PREVIEW</div>
          <div className="route-ai-answer" aria-live="polite"><span>LEANBOX CONCIERGE</span><p>{answer}</p></div>
          <div className="quick-prompts">{["How do the macros work?", "Check delivery zones", "Can I pause a day?"].map((prompt) => <button key={prompt} onClick={() => { setQuestion(prompt); if (prompt.includes("delivery")) setAnswer("Use the delivery-zone checker to search a Guwahati area or PIN. Coverage is indicative and needs confirmation."); else if (prompt.includes("pause")) setAnswer("You can try pausing a sample day in the dashboard. Live cutoff rules aren’t connected yet."); else setAnswer("Sample meals display estimated calories, protein, carbs, fats and allergens. Values must be verified before launch."); }}>{prompt}</button>)}</div>
          <form className="chat-input" onSubmit={ask}><input aria-label="Ask the LeanBox concierge" placeholder="Ask a question..." value={question} onChange={(event) => setQuestion(event.target.value)} /><button aria-label="Send question">→</button></form>
          <p className="chat-disclaimer">Demo concierge · No live AI service connected.</p>
        </aside>
      </section>
    </main>
  );
}
