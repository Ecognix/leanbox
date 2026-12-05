"use client";

import { useState } from "react";
import { comfortMeals, coreStaples, goals, menu, menuGallery } from "../../lib/data";
import { Arrow } from "../../components/Icons";

export default function MenuPage() {
  const [dayIndex, setDayIndex] = useState(0);
  const [goal, setGoal] = useState("recomp");
  const [dietTab, setDietTab] = useState("nonveg");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const meal = menu[dayIndex];
  const macros = meal.nutrition[goal];

  const filteredGallery =
    galleryFilter === "All"
      ? menuGallery
      : menuGallery.filter((item) => item.diet.toLowerCase() === galleryFilter.toLowerCase());

  return (
    <main className="inner-page">
      <section className="section-wrap inner-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> THE LEANBOX MENU</p>
        <h1>Three staples.<br /><em>Six fresh turns.</em></h1>
        <p>Explore the 3+1 menu, Veg &amp; Non-Veg comfort swaps, and our weekly rotating dishes.</p>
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

        <div className="goal-select-wrap">
          <label className="goal-select-label" htmlFor="route-goal-select">SELECT GOAL TRACK</label>
          <select
            id="route-goal-select"
            className="goal-select"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
          >
            {Object.entries(goals).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="route-menu-layout">
          <div className="wheel-days" role="group" aria-label="Select a menu day">
            {menu.map((item, index) => (
              <button
                key={item.day}
                className={dayIndex === index ? "wheel-day active" : "wheel-day"}
                aria-pressed={dayIndex === index}
                onClick={() => setDayIndex(index)}
              >
                <span>DAY</span>
                <strong>0{item.day}</strong>
              </button>
            ))}
          </div>
          <article className="menu-feature">
            <div className="menu-photo">
              <img src={meal.image} alt={meal.name} />
              <span className="menu-day-badge">DAY 0{meal.day} / 06</span>
              <span className="menu-special-badge">{meal.diet === "veg" ? "VEG" : "NON-VEG"} · CHEF SPECIAL</span>
            </div>
            <div className="menu-content">
              <span className="menu-kicker">{goals[goal].label} · MENU</span>
              <h2 className="route-meal-title">{meal.name}</h2>
              <p className="special-line"><span>CHEF&apos;S ROTATION</span><strong>{meal.special}</strong></p>
              <p className="ingredients">{meal.ingredients}</p>
              <div className="menu-macros">
                {[["Energy", macros.calories, " kcal"], ["Protein", macros.protein, "g"], ["Carbs", macros.carbs, "g"], ["Fats", macros.fats, "g"]].map(([label, value, unit]) => (
                  <div className="macro-stat" key={label}>
                    <strong>{value}<small>{unit}</small></strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <p className="menu-foot">ALLERGENS: {meal.allergens}</p>
            </div>
          </article>
        </div>

        {/* Veg / Non-Veg All-Time Comfort Replacement Meals */}
        <div className="comfort-section">
          <div className="comfort-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> ALL-TIME COMFORT REPLACEMENTS</p>
              <h2>Swap anytime.<br /><em>Veg &amp; Non-Veg classics.</em></h2>
            </div>
            <div className="diet-toggle" role="tablist" aria-label="Filter Veg or Non-Veg comfort meals">
              <button
                type="button"
                className={dietTab === "veg" ? "active" : ""}
                onClick={() => setDietTab("veg")}
              >
                <span className="diet-dot veg" /> Veg (5)
              </button>
              <button
                type="button"
                className={dietTab === "nonveg" ? "active" : ""}
                onClick={() => setDietTab("nonveg")}
              >
                <span className="diet-dot nonveg" /> Non-Veg (5)
              </button>
            </div>
          </div>

          <div className="comfort-grid">
            {comfortMeals[dietTab].map((item, idx) => (
              <article className="comfort-card" key={item.name}>
                <div className="comfort-photo">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="comfort-num">0{idx + 1}</span>
                </div>
                <div className="comfort-body">
                  <span className="comfort-macros">{item.macros}</span>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Weekly New Drops & Menu Photo Gallery */}
        <div className="gallery-section">
          <div className="comfort-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> MENU GALLERY &amp; WEEKLY DROPS</p>
              <h2>Fresh dishes added<br /><em>every week.</em></h2>
            </div>
            <div className="diet-toggle" role="group" aria-label="Filter menu gallery">
              {["All", "Veg", "Non-Veg"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={galleryFilter === filter ? "active" : ""}
                  onClick={() => setGalleryFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-gallery-grid">
            {filteredGallery.map((item) => (
              <article className="gallery-card" key={item.title}>
                <div className="gallery-photo">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="gallery-badge">{item.badge}</span>
                </div>
                <div className="gallery-body">
                  <span>{item.diet.toUpperCase()} · {item.macros}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <a className="button button-orange route-cta" href="/signup">Build my meal plan <Arrow /></a>
      </section>
    </main>
  );
}
