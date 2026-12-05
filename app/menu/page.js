"use client";

import { useState } from "react";
import { coreStaples, goals, menu } from "../../lib/data";

export default function MenuPage() {
  const [dayIndex, setDayIndex] = useState(0);
  const [goal, setGoal] = useState("recomp");
  const meal = menu[dayIndex];
  const macros = meal.nutrition[goal];

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> THE LEANBOX MENU</p>
        <h1>Three staples.<br /><em>Six fresh turns.</em></h1>
        <p>Explore the 3+1 menu: three dependable core dishes, plus a chef special rotating through the six-day wheel.</p>
      </section>
      <section className="section-wrap route-menu-section">
        <p className="control-label">3 CORE STAPLES · EVERY DAY</p>
        <div className="core-staples">
          {coreStaples.map((staple, index) => (
            <article className="core-staple" key={staple.name}>
              <span className="core-staple-index">0{index + 1}</span>
              <div><small>{staple.type}</small><strong>{staple.name}</strong><p>{staple.detail}</p></div>
            </article>
          ))}
        </div>
        <div className="goal-tabs" role="group" aria-label="Select sample menu goal">
          {Object.entries(goals).map(([key, item]) => <button key={key} className={goal === key ? "goal-tab active" : "goal-tab"} aria-pressed={goal === key} onClick={() => setGoal(key)}>{item.label}<span>→</span></button>)}
        </div>
        <div className="route-menu-layout">
          <div className="wheel-days" role="group" aria-label="Select a menu day">
            {menu.map((item, index) => <button key={item.day} className={dayIndex === index ? "wheel-day active" : "wheel-day"} aria-pressed={dayIndex === index} onClick={() => setDayIndex(index)}><span>DAY</span><strong>0{item.day}</strong></button>)}
          </div>
          <article className="menu-feature">
            <div className="menu-photo"><img src={meal.image} alt={meal.name} /><span className="menu-day-badge">DAY 0{meal.day} / 06</span><span className="menu-special-badge"><i /> CHEF SPECIAL ROTATION</span></div>
            <div className="menu-content">
              <span className="menu-kicker">{goals[goal].label} · SAMPLE MENU</span>
              <h2 className="route-meal-title">{meal.name}</h2>
              <p className="special-line"><span>CHEF'S ROTATION</span><strong>{meal.special}</strong></p>
              <p className="ingredients">{meal.ingredients}</p>
              <div className="menu-macros">
                {[["Energy", macros.calories, " kcal"], ["Protein", macros.protein, "g"], ["Carbs", macros.carbs, "g"], ["Fats", macros.fats, "g"]].map(([label, value, unit]) => <div className="macro-stat" key={label}><strong>{value}<small>{unit}</small></strong><span>{label}</span></div>)}
              </div>
              <p className="menu-foot">ALLERGENS: {meal.allergens}</p>
            </div>
          </article>
        </div>
        <p className="menu-disclaimer">Sample meals and nutrition estimates only. Final recipes, portions and allergen handling must be confirmed before launch.</p>
        <a className="button button-orange route-cta" href="/signup">Build my meal plan <span>→</span></a>
      </section>
    </main>
  );
}
