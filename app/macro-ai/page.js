"use client";

import { useState } from "react";
import { goals } from "../../lib/data";
import { Arrow } from "../../components/Icons";

export default function MacroAiPage() {
  const [goal, setGoal] = useState("Maintenance");
  const [calories, setCalories] = useState(2000);
  const [protein, setProtein] = useState(140);
  const [weight, setWeight] = useState(72);
  const [activity, setActivity] = useState("Moderate");
  const [diet, setDiet] = useState("No preference");
  const [result, setResult] = useState(null);
  const recommendation =
    goal === "Fat loss"
      ? "cut"
      : goal === "Muscle gain"
        ? "bulk"
        : calories < 1700
          ? "cut"
          : calories > 2400 || protein >= 170 || activity === "High"
            ? "bulk"
            : "recomp";
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "Ask about the six-day wheel, macros, Guwahati delivery zones, or subscription pricing."
  );

  function ask(event) {
    event.preventDefault();
    const message = question.toLowerCase();
    if (message.includes("delivery") || message.includes("zone") || message.includes("pin")) {
      setAnswer(
        "Use our Delivery Zones checker to search your Guwahati area or PIN code across Lunch and Dinner windows."
      );
    } else if (message.includes("pause") || message.includes("sunday")) {
      setAnswer(
        "You can pause any upcoming delivery day or swap dishes directly from your member dashboard."
      );
    } else if (message.includes("macro") || message.includes("protein") || message.includes("menu")) {
      setAnswer(
        "Every LeanBox meal is calibrated for Cut, Recomp, or Bulk targets with full calorie, protein, carb, and fat breakdowns."
      );
    } else {
      setAnswer(
        "I can help you match a meal style, explore the 6-day flavor wheel, or check Guwahati coverage. What would you like to know?"
      );
    }
    setQuestion("");
  }

  return (
    <main className="macro-ai-fullscreen">
      <section className="macro-ai-left">
        <div className="macro-ai-left-inner">
          <p className="eyebrow">
            <span className="eyebrow-line" /> MACRO AI MATCHER
          </p>
          <h1>
            Find your<br />
            <em>starting point.</em>
          </h1>
          <p className="macro-ai-lead">
            Dial in your daily calorie and protein targets to match your LeanBox track.
          </p>

          <div className="macro-ai-form">
            <div className="macro-ai-grid">
              <label className="form-label">
                PRIMARY GOAL
                <select
                  value={goal}
                  onChange={(event) => {
                    setGoal(event.target.value);
                    setResult(null);
                  }}
                >
                  <option>Fat loss</option>
                  <option>Muscle gain</option>
                  <option>Maintenance</option>
                </select>
              </label>
              <label className="form-label">
                BODY WEIGHT (KG)
                <input
                  type="number"
                  min="35"
                  max="200"
                  value={weight}
                  onChange={(event) => setWeight(Number(event.target.value))}
                />
              </label>
              <label className="form-label">
                ACTIVITY LEVEL
                <select
                  value={activity}
                  onChange={(event) => setActivity(event.target.value)}
                >
                  <option>Sedentary</option>
                  <option>Light</option>
                  <option>Moderate</option>
                  <option>High</option>
                </select>
              </label>
              <label className="form-label">
                FOOD PREFERENCE
                <select
                  value={diet}
                  onChange={(event) => setDiet(event.target.value)}
                >
                  <option>No preference</option>
                  <option>Vegetarian</option>
                  <option>Pescatarian</option>
                  <option>Egg-friendly</option>
                </select>
              </label>
            </div>

            <div className="macro-sliders">
              <div>
                <label className="range-label" htmlFor="route-calories">
                  <span>Daily calorie target</span>
                  <strong>{calories.toLocaleString("en-IN")} kcal</strong>
                </label>
                <input
                  id="route-calories"
                  className="route-range"
                  type="range"
                  min="1400"
                  max="3000"
                  step="50"
                  value={calories}
                  onChange={(event) => {
                    setCalories(Number(event.target.value));
                    setResult(null);
                  }}
                />
              </div>

              <div>
                <label className="range-label" htmlFor="route-protein">
                  <span>Daily protein target</span>
                  <strong>{protein} g</strong>
                </label>
                <input
                  id="route-protein"
                  className="route-range"
                  type="range"
                  min="60"
                  max="220"
                  step="5"
                  value={protein}
                  onChange={(event) => {
                    setProtein(Number(event.target.value));
                    setResult(null);
                  }}
                />
              </div>
            </div>

            <div className="macro-ai-actions">
              <button
                className="button button-orange"
                onClick={() => setResult(recommendation)}
              >
                Find my meal style <Arrow />
              </button>
              <a className="button button-dark" href="/menu">
                View 6-day wheel
              </a>
            </div>

            {result && (
              <div className="match-result" role="status">
                <span>RECOMMENDED TRACK</span>
                <strong>{goals[result].label}</strong>
                <p>
                  {goals[result].note} ({weight} kg · {activity.toLowerCase()} · {diet.toLowerCase()})
                </p>
                <a className="text-link" href="/signup">
                  Continue with this plan <Arrow />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <aside className="macro-ai-right">
        <div className="macro-ai-right-inner">
          <div className="concierge-top">
            <div className="concierge-brand">
              <span className="brand-mark">L</span>
              <span>
                LEANBOX CONCIERGE
                <small>MEAL & MACRO ASSISTANT</small>
              </span>
            </div>
            <span className="demo-badge">LIVE DESK</span>
          </div>

          <div className="route-ai-answer" aria-live="polite">
            <span>CONCIERGE RESPONSE</span>
            <p>{answer}</p>
          </div>

          <div className="quick-prompts">
            {["How do the macros work?", "Check delivery zones", "Can I pause a day?"].map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  setQuestion(prompt);
                  if (prompt.includes("delivery")) {
                    setAnswer(
                      "Use the Delivery Zones checker to search your Guwahati area or PIN across Lunch and Dinner slots."
                    );
                  } else if (prompt.includes("pause")) {
                    setAnswer(
                      "You can pause any upcoming delivery day or swap meals directly inside your dashboard."
                    );
                  } else {
                    setAnswer(
                      "Each meal tracks calories, protein, carbs, and fats tailored for Cut, Recomp, or Bulk goals."
                    );
                  }
                }}
              >
                {prompt} <Arrow diagonal />
              </button>
            ))}
          </div>

          <form className="chat-input dark-chat-input" onSubmit={ask}>
            <input
              aria-label="Ask the LeanBox concierge"
              placeholder="Ask about meals, macros, or Guwahati delivery..."
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
            <button aria-label="Send question">
              <Arrow />
            </button>
          </form>
        </div>
      </aside>
    </main>
  );
}
