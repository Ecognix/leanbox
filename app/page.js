"use client";

import { useMemo, useState } from "react";
import { comfortMeals, coreStaples, goals, menu, planRates, zones } from "../lib/data";
import GoogleMap from "../components/GoogleMap";
import LeanBoxChat from "../components/LeanBoxChat";
import { Arrow, BoxIcon, CheckIcon, ClockIcon, PinIcon, SparkIcon } from "../components/Icons";

const money = (value) => `₹${value.toLocaleString("en-IN")}`;

const heroSlides = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=90",
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true">L</span>;
}

function MacroStat({ label, value, unit }) {
  return (
    <div className="macro-stat">
      <strong>{value}<small>{unit}</small></strong>
      <span>{label}</span>
    </div>
  );
}

export default function Home() {
  const [dayIndex, setDayIndex] = useState(0);
  const [goal, setGoal] = useState("recomp");
  const [dietTab, setDietTab] = useState("nonveg");
  const [mealsPerDay, setMealsPerDay] = useState(1);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [duration, setDuration] = useState(1);
  const [zoneQuery, setZoneQuery] = useState("");
  const [zoneResult, setZoneResult] = useState(null);
  const [calorieTarget, setCalorieTarget] = useState(2000);
  const [proteinTarget, setProteinTarget] = useState(140);
  const [weightKg, setWeightKg] = useState(72);
  const [activityLevel, setActivityLevel] = useState("Moderate");
  const [dietaryPreference, setDietaryPreference] = useState("No preference");
  const [goalFocus, setGoalFocus] = useState("Maintenance");
  const [matched, setMatched] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey, I’m your LeanBox meal concierge. Tell me your goal and I’ll match a plan.",
    },
  ]);
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [signup, setSignup] = useState({
    name: "",
    phone: "",
    address: "",
    area: "Uzanbazar",
    deliveryWindow: "Lunch",
    dietaryPreference: "No preference",
    notes: "",
  });
  const [pausedDays, setPausedDays] = useState({});
  const [swappedDays, setSwappedDays] = useState({});
  const [savedAddress, setSavedAddress] = useState("19, Satya Bora Road, Uzanbazar");
  const [addressDraft, setAddressDraft] = useState("19, Satya Bora Road, Uzanbazar");
  const [addressSaved, setAddressSaved] = useState(false);

  const selectedMeal = menu[dayIndex];
  const macros = selectedMeal.nutrition[goal];
  const mealCount = mealsPerDay * daysPerWeek * duration;
  const totalCost = mealCount * planRates[duration];
  const totalCalories = mealCount * 620;
  const totalProtein = mealCount * 48;
  const matchedGoal = goalFocus === "Fat loss"
    ? "cut"
    : goalFocus === "Muscle gain"
      ? "bulk"
      : calorieTarget < 1700
        ? "cut"
        : calorieTarget > 2400 || proteinTarget >= 170 || activityLevel === "High"
          ? "bulk"
          : "recomp";
  const currentZone = useMemo(() => zones.find((zone) => zone.area === signup.area), [signup.area]);

  function openSignup(nextGoal = goal) {
    setGoal(nextGoal);
    setSignupOpen(true);
    setSignupStep(1);
    setConfirmed(false);
    setAcceptedTerms(false);
  }

  function checkZone(event) {
    event.preventDefault();
    const query = zoneQuery.trim().toLowerCase();
    const result = zones.find(
      (zone) => zone.area.toLowerCase() === query || zone.pin === query
    );
    setZoneResult(result || { area: zoneQuery.trim(), status: "Not listed", window: "Confirm address with our kitchen desk" });
  }

  function handleSignupSubmit(event) {
    event.preventDefault();
    if (signupStep === 1) {
      setSignupStep(2);
      return;
    }
    if (signupStep === 2) {
      setSignupStep(3);
      return;
    }
    setConfirmed(true);
  }

  function sendMessage(promptText) {
    const question = (promptText || chatInput).trim();
    if (!question) return;
    const lower = question.toLowerCase();
    let response = "Tell me your fitness goal or Guwahati area and I’ll point you to the right 3+1 meal plan.";
    if (lower.includes("cut") || lower.includes("fat")) {
      response = "The Cut track runs ~430–490 kcal per box with ~42g protein—ideal for lean fat loss without starving.";
    } else if (lower.includes("bulk") || lower.includes("gain")) {
      response = "The Bulk track delivers ~760–810 kcal and ~54g+ protein per meal to fuel strength gains.";
    } else if (lower.includes("wheel") || lower.includes("6-day") || lower.includes("menu")) {
      response = "Our 3+1 format pairs 3 reliable high-protein staples with 1 rotating chef special across a 6-day flavor wheel.";
    } else if (lower.includes("delivery") || lower.includes("guwahati") || lower.includes("zone")) {
      response = "We deliver across Uzanbazar, Panbazar, Zoo Road, GS Road, Beltola & more in Lunch and Dinner windows.";
    }

    setMessages((items) => [
      ...items,
      { role: "user", text: question },
      { role: "assistant", text: response },
    ]);
    setChatInput("");
  }

  function findMatch() {
    setGoal(matchedGoal);
    setDayIndex(0);
    setSignup((previous) => ({ ...previous, dietaryPreference }));
    setMatched(true);
  }

  function togglePaused(day) {
    setPausedDays((previous) => ({ ...previous, [day]: !previous[day] }));
  }

  function swapMeal(day) {
    setSwappedDays((previous) => ({ ...previous, [day]: !previous[day] }));
  }

  return (
    <>
      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> PRECISION NUTRITION · GUWAHATI</p>
            <h1>Your macros.<br /><em>On repeat.</em></h1>
            <p className="hero-description">
              Chef-prepared, high-protein meals with dialled-in macros delivered daily across Guwahati.
            </p>
            <div className="hero-actions">
              <button className="button button-orange" onClick={() => openSignup()}>
                Build my meal plan <Arrow />
              </button>
              <a className="button button-dark" href="/menu">
                Explore 6-day wheel <Arrow diagonal />
              </a>
            </div>
            <div className="hero-stats">
              <div><strong>3<span>+1</span></strong><small>Menu format</small></div>
              <div><strong>6<span> days</span></strong><small>Flavor wheel</small></div>
              <div><strong>48g<span>+</span></strong><small>Protein / box</small></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              {heroSlides.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  className={`hero-meal-slide hero-meal-slide-${idx + 1}`}
                  alt={idx === 0 ? "High-protein gourmet meal bowl by LeanBox" : ""}
                />
              ))}
              <div className="photo-shade" />
              <div className="photo-caption">
                <span>THE EVERYDAY STANDARD</span>
                <strong>Eat well.<br />Keep moving.</strong>
              </div>
              <div className="hero-meal-card">
                <div className="mini-card-top">
                  <span>DAY 01 · RECOMP</span>
                  <b>01 / 06</b>
                </div>
                <h3>Smoky chicken<br />&amp; herbed rice</h3>
                <div className="hero-card-macros">
                  <span><b>650</b> kcal</span>
                  <span><b>51g</b> protein</span>
                  <Arrow diagonal />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="LeanBox highlights">
          <div>
            <span>YOUR GOALS, ON THE MENU</span><SparkIcon /><span>NO PREP. NO GUESSWORK.</span><SparkIcon /><span>BUILT FOR GUWAHATI</span><SparkIcon />
            <span>YOUR GOALS, ON THE MENU</span><SparkIcon /><span>NO PREP. NO GUESSWORK.</span><SparkIcon /><span>BUILT FOR GUWAHATI</span><SparkIcon />
          </div>
        </div>

        <section className="section-wrap intro-section" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> THE LEANBOX ROUTINE</p>
            <h2>One less thing<br />to <em>think about.</em></h2>
          </div>
          <div className="intro-body">
            <p>Training takes focus. Work takes time. Your food routine shouldn’t take over your day.</p>
            <a className="button button-dark" href="/plans">See plans &amp; model <Arrow /></a>
          </div>
          <div className="steps-grid">
            {[
              ["01", "Pick your rhythm", "Choose 1 or 2 meals daily, 5 or 6 days a week."],
              ["02", "Match your macros", "Select Cut, Recomp, or Bulk portions tailored to your goal."],
              ["03", "Swap or pause anytime", "Adjust dishes or pause delivery days straight from your box."],
            ].map(([number, title, copy]) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-wrap">
            <div className="menu-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> THE 6-DAY WHEEL</p>
                <h2>Six days of flavor.<br /><em>Built to repeat.</em></h2>
              </div>
              <a className="button button-dark" href="/menu">Full 6-day menu <Arrow /></a>
            </div>

            <div className="core-staples-wrap">
              <div className="core-staples">
                {coreStaples.map((item) => (
                  <article className="core-staple" key={item.id}>
                    <span className="core-staple-index">{item.id}</span>
                    <div>
                      <small>{item.tag}</small>
                      <strong>{item.name}</strong>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="goal-select-wrap">
              <label className="goal-select-label" htmlFor="home-goal-select">SELECT GOAL TRACK</label>
              <select
                id="home-goal-select"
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

            <div className="wheel-layout">
              <div className="wheel-days" role="tablist" aria-label="Days 1 to 6">
                {menu.map((item, idx) => (
                  <button
                    key={item.day}
                    role="tab"
                    aria-selected={dayIndex === idx}
                    className={dayIndex === idx ? "wheel-day active" : "wheel-day"}
                    onClick={() => setDayIndex(idx)}
                  >
                    <span>DAY</span>
                    <strong>0{item.day}</strong>
                  </button>
                ))}
              </div>

              <div className="menu-feature">
                <div className="menu-photo">
                  <img src={selectedMeal.image} alt={selectedMeal.name} />
                </div>
                <div className="menu-content">
                  <span className="menu-special-badge">{selectedMeal.tag}</span>
                  <div className="menu-name-row">
                    <h3>{selectedMeal.name}</h3>
                    <span className="menu-goal-tag">{goals[goal].label}</span>
                  </div>
                  <p className="menu-desc">{selectedMeal.description}</p>
                  <div className="menu-macros">
                    <MacroStat label="CALORIES" value={macros.calories} unit="kcal" />
                    <MacroStat label="PROTEIN" value={macros.protein} unit="g" />
                    <MacroStat label="CARBS" value={macros.carbs} unit="g" />
                    <MacroStat label="FATS" value={macros.fats} unit="g" />
                  </div>
                  <div className="menu-actions-row">
                    <button className="button button-orange" onClick={() => openSignup(goal)}>
                      Start with {goals[goal].label} <Arrow />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Veg / Non-Veg All-Time Comfort Replacement Meals */}
            <div className="comfort-section home-comfort-section">
              <div className="comfort-head">
                <div>
                  <p className="eyebrow"><span className="eyebrow-line" /> ALL-TIME COMFORT REPLACEMENTS</p>
                  <h3>Veg &amp; Non-Veg classics.<br /><em>Swap anytime.</em></h3>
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
                      <h4>{item.name}</h4>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="plans-section section-wrap" id="plans">
          <div className="plans-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> PLANS &amp; PRICING</p>
              <h2>Clear choices.<br /><em>No long pitch.</em></h2>
            </div>
            <a className="button button-dark" href="/plans">Compare plans <Arrow /></a>
          </div>

          <div className="estimator-card">
            <div className="estimator-controls">
              <div className="control-group">
                <span className="control-label">MEALS PER DAY</span>
                <div className="segmented">
                  {[1, 2].map((value) => (
                    <button
                      key={value}
                      className={mealsPerDay === value ? "selected" : ""}
                      onClick={() => setMealsPerDay(value)}
                    >
                      {value} meal{value > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>
              <div className="control-group">
                <span className="control-label">DELIVERY DAYS / WEEK</span>
                <div className="segmented">
                  {[5, 6].map((value) => (
                    <button
                      key={value}
                      className={daysPerWeek === value ? "selected" : ""}
                      onClick={() => setDaysPerWeek(value)}
                    >
                      {value} days
                    </button>
                  ))}
                </div>
              </div>
              <div className="control-group">
                <span className="control-label">PLAN LENGTH</span>
                <div className="duration-options">
                  {[[1, "Weekly"], [2, "Bi-weekly"], [4, "Monthly"]].map(([value, label]) => (
                    <button
                      className={duration === value ? "duration-option selected" : "duration-option"}
                      key={value}
                      onClick={() => setDuration(value)}
                    >
                      <span>{label}</span>
                      <small>{money(planRates[value])} / meal</small>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="estimate-summary">
              <span className="summary-label">ESTIMATED CYCLE</span>
              <strong className="estimate-total">{money(totalCost)}<small> total</small></strong>
              <div className="summary-line"><span>Meals in cycle</span><b>{mealCount} meals</b></div>
              <div className="summary-line"><span>Per meal</span><b>{money(planRates[duration])}</b></div>
              <div className="summary-line"><span>Est. energy</span><b>{totalCalories.toLocaleString("en-IN")} kcal</b></div>
              <div className="summary-line"><span>Est. protein</span><b>{totalProtein.toLocaleString("en-IN")} g</b></div>
              <button className="button button-orange estimate-cta" onClick={() => openSignup()}>
                Continue with this plan <Arrow />
              </button>
            </div>
          </div>

          <div className="model-grid">
            <article className="model-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> THE LEANBOX MODEL</p>
              <h2>Lean ops.<br /><em>Better food.</em></h2>
            </article>
            {[
              ["01", "Partner kitchens", "Zero idle facility overhead—more budget goes straight into fresh protein."],
              ["02", "Prepaid simplicity", "Lock in your weekly or monthly rhythm with zero daily ordering friction."],
              ["03", "Consistent portions", "Standardized macro weights and temperature-sealed drops every day."],
            ].map(([num, title, text]) => (
              <article className="model-card" key={num}>
                <span>{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ai-section dark-dots" id="macro-ai">
          <div className="section-wrap ai-layout">
            <div className="ai-copy">
              <p className="eyebrow light"><span className="eyebrow-line" /> MACRO AI</p>
              <h2>Start with a goal.<br /><em>Find your fit.</em></h2>
              <p>Dial in your daily calorie and protein targets or open the full-screen AI workspace.</p>
              <div className="ai-cta-row">
                <a className="button button-orange" href="/macro-ai">
                  Open Full-Screen Macro AI <Arrow />
                </a>
                <button className="button button-dark" onClick={findMatch}>
                  Quick match now
                </button>
              </div>
              {matched && (
                <div className="match-result" role="status">
                  <span>RECOMMENDED TRACK</span>
                  <strong>{goals[matchedGoal].label}</strong>
                  <p>{goals[matchedGoal].note}</p>
                  <button className="text-link" onClick={() => openSignup(matchedGoal)}>
                    Start this plan <Arrow />
                  </button>
                </div>
              )}
            </div>

            <div className="matcher-card">
              <div className="profile-fields">
                <label className="range-label">Primary goal
                  <select aria-label="Primary fitness goal" value={goalFocus} onChange={(event) => { setGoalFocus(event.target.value); setMatched(false); }}><option>Fat loss</option><option>Muscle gain</option><option>Maintenance</option></select>
                </label>
                <label className="range-label">Body weight (kg)
                  <input aria-label="Body weight in kilograms" type="number" min="35" max="200" value={weightKg} onChange={(event) => { setWeightKg(Number(event.target.value)); setMatched(false); }} />
                </label>
                <label className="range-label">Activity
                  <select aria-label="Activity level" value={activityLevel} onChange={(event) => { setActivityLevel(event.target.value); setMatched(false); }}><option>Sedentary</option><option>Light</option><option>Moderate</option><option>High</option></select>
                </label>
                <label className="range-label">Preference
                  <select aria-label="Dietary preference" value={dietaryPreference} onChange={(event) => { setDietaryPreference(event.target.value); setMatched(false); }}><option>No preference</option><option>Vegetarian</option><option>Pescatarian</option><option>Egg-friendly</option></select>
                </label>
              </div>
              <label className="range-label" htmlFor="calories"><span>Calories</span><strong>{Number(calorieTarget).toLocaleString("en-IN")} kcal</strong></label>
              <input id="calories" type="range" min="1400" max="3000" step="50" value={calorieTarget} onChange={(event) => { setCalorieTarget(Number(event.target.value)); setMatched(false); }} />
              <label className="range-label" htmlFor="protein"><span>Protein</span><strong>{proteinTarget} g</strong></label>
              <input id="protein" type="range" min="60" max="220" step="5" value={proteinTarget} onChange={(event) => { setProteinTarget(Number(event.target.value)); setMatched(false); }} />
            </div>
          </div>
        </section>

        <section className="section-wrap delivery-section" id="delivery">
          <div className="delivery-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> GUWAHATI COVERAGE</p>
            <h2>Guwahati,<br /><em>we’ve got you.</em></h2>
            <p>Check your area or PIN code for Lunch and Dinner delivery windows.</p>
            <form className="zone-checker" onSubmit={checkZone}>
              <label htmlFor="zone-query">YOUR AREA OR PIN CODE</label>
              <div>
                <input id="zone-query" list="zone-options" placeholder="Try Uzanbazar or 781001" value={zoneQuery} onChange={(event) => setZoneQuery(event.target.value)} required />
                <datalist id="zone-options">
                  {zones.map((zone) => <option key={zone.area} value={zone.area} />)}
                  {zones.map((zone) => <option key={zone.pin + zone.area} value={zone.pin} />)}
                </datalist>
                <button aria-label="Check delivery zone"><Arrow /></button>
              </div>
            </form>
            {zoneResult && (
              <div className={zoneResult.status === "Active" ? "zone-result active" : "zone-result"} role="status">
                <span className="zone-result-icon">{zoneResult.status === "Active" ? <CheckIcon /> : "!"}</span>
                <div>
                  <strong>{zoneResult.status === "Active" ? `${zoneResult.area} is covered` : `${zoneResult.area || "This area"} needs a quick check`}</strong>
                  <p>{zoneResult.status === "Active" ? `${zoneResult.window} · PIN ${zoneResult.pin}` : zoneResult.window}</p>
                </div>
              </div>
            )}
          </div>
          <GoogleMap />
        </section>

        <section className="dashboard-section">
          <div className="section-wrap">
            <div className="dashboard-head">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> FLEXIBLE SCHEDULE</p>
                <h2>Control every<br /><em>delivery day.</em></h2>
              </div>
              <a className="button button-dark" href="/dashboard">Open dashboard <Arrow /></a>
            </div>
            <div className="dashboard">
              <aside className="dashboard-sidebar">
                <div className="dashboard-brand"><BrandMark /><span>LEANBOX<small>MEMBER</small></span></div>
                <a className="side-link active" href="#schedule"><BoxIcon /> Upcoming boxes <b>06</b></a>
                <a className="side-link" href="#plans"><ClockIcon /> My subscription</a>
                <a className="side-link" href="#delivery"><PinIcon /> Delivery details</a>
              </aside>
              <div className="dashboard-main" id="schedule">
                <div className="schedule-list">
                  {menu.map((item, index) => {
                    const isSwapped = Boolean(swappedDays[item.day]);
                    return (
                      <div className={pausedDays[item.day] ? "schedule-row paused" : "schedule-row"} key={item.day}>
                        <div className="schedule-date"><span>DAY</span><strong>0{item.day}</strong></div>
                        <img src={item.image} alt="" />
                        <div className="schedule-meal">
                          <strong>{isSwapped ? menu[(index + 1) % menu.length].name : item.name}</strong>
                          <span>{pausedDays[item.day] ? "Delivery paused" : "Lunch · 11:30 AM–1:30 PM"}</span>
                        </div>
                        <button className="swap-button" onClick={() => swapMeal(item.day)} disabled={pausedDays[item.day]}>
                          {isSwapped ? "Swapped" : "Swap meal"} <Arrow diagonal />
                        </button>
                        <button className={pausedDays[item.day] ? "pause-button paused-button" : "pause-button"} onClick={() => togglePaused(item.day)}>
                          {pausedDays[item.day] ? "Resume" : "Pause"}
                        </button>
                      </div>
                    );
                  })}
                </div>
                <form className="address-editor" onSubmit={(event) => { event.preventDefault(); setSavedAddress(addressDraft); setAddressSaved(true); }}>
                  <div><span>DROP-OFF ADDRESS</span><strong>{savedAddress}</strong></div>
                  <input aria-label="Edit delivery address" required value={addressDraft} onChange={(event) => { setAddressDraft(event.target.value); setAddressSaved(false); }} />
                  <button className="button button-dark button-small" type="submit">{addressSaved ? "Saved" : "Update"}</button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta dark-dots">
          <div className="section-wrap final-cta-inner">
            <p className="eyebrow light"><span className="eyebrow-line" /> READY WHEN YOU ARE</p>
            <h2>Make room for<br /><em>what moves you.</em></h2>
            <p>Start your LeanBox weekly or monthly plan in Guwahati.</p>
            <div className="final-cta-actions">
              <button className="button button-orange" onClick={() => openSignup()}>
                Build your plan <Arrow />
              </button>
              <a className="button button-dark" href="/contact">
                Contact kitchen desk <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="cta-image">
            <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85" alt="Fresh balanced meal by LeanBox" />
          </div>
        </section>
      </main>

      <button className="floating-chat" onClick={() => setChatOpen(true)} aria-label="Open Diet Assistant AI">
        <SparkIcon />
        <span>Diet Assistant AI</span>
      </button>

      {chatOpen && <LeanBoxChat onClose={() => setChatOpen(false)} />}

      {signupOpen && (
        <div className="onboarding-fullscreen" role="dialog" aria-modal="true" aria-labelledby="signup-title">
          <div className="onboarding-topbar">
            <div className="modal-brand">
              <BrandMark />
              <span>LEANBOX<small>ONBOARDING</small></span>
            </div>
            <div className="onboarding-top-right">
              <span className="step-indicator">STEP 0{signupStep} / 03</span>
              <button className="modal-close" onClick={() => setSignupOpen(false)} aria-label="Close onboarding">×</button>
            </div>
          </div>
          <div className="progress-track"><span style={{ width: `${signupStep * 33.333}%` }} /></div>

          <div className="onboarding-body">
            {confirmed ? (
              <div className="confirmation">
                <span className="confirmation-check"><CheckIcon /></span>
                <p className="eyebrow"><span className="eyebrow-line" /> ALL SET</p>
                <h2>You’re on<br /><em>the right track.</em></h2>
                <p>Thanks, {signup.name || "there"}. Your {goals[goal].label.toLowerCase()} plan for {signup.area} is ready.</p>
                <div className="confirmation-summary">
                  <span>PLAN ESTIMATE</span><strong>{money(totalCost)} <small>· {mealCount} meals</small></strong>
                  <span>CONTACT</span><strong>{signup.phone}</strong>
                </div>
                <button className="button button-orange" onClick={() => { setSignupOpen(false); setConfirmed(false); }}>
                  Back to LeanBox <Arrow />
                </button>
              </div>
            ) : (
              <form className="onboarding-form" onSubmit={handleSignupSubmit}>
                {signupStep === 1 && (
                  <>
                    <p className="eyebrow"><span className="eyebrow-line" /> STEP 01 · YOUR ROUTINE</p>
                    <h2 id="signup-title">Build your<br /><em>starting point.</em></h2>
                    <label className="form-label">SELECT GOAL TRACK</label>
                    <div className="signup-goals">
                      {Object.entries(goals).map(([key, item]) => (
                        <button type="button" className={goal === key ? "signup-goal selected" : "signup-goal"} key={key} onClick={() => setGoal(key)}>
                          <strong>{item.label}</strong>
                          <span>{goal === key ? "SELECTED" : "CHOOSE"} <Arrow /></span>
                        </button>
                      ))}
                    </div>
                    <div className="form-row">
                      <label className="form-label">MEALS PER DAY<select value={mealsPerDay} onChange={(event) => setMealsPerDay(Number(event.target.value))}><option value={1}>1 meal / day</option><option value={2}>2 meals / day</option></select></label>
                      <label className="form-label">DELIVERY DAYS<select value={daysPerWeek} onChange={(event) => setDaysPerWeek(Number(event.target.value))}><option value={5}>5 days / week</option><option value={6}>6 days / week</option></select></label>
                    </div>
                    <div className="form-row">
                      <label className="form-label">BILLING CYCLE<select value={duration} onChange={(event) => setDuration(Number(event.target.value))}><option value={1}>Weekly</option><option value={2}>Bi-weekly</option><option value={4}>Monthly</option></select></label>
                      <label className="form-label">DIETARY PREFERENCE<select value={signup.dietaryPreference} onChange={(event) => setSignup({ ...signup, dietaryPreference: event.target.value })}><option>No preference</option><option>Vegetarian</option><option>Pescatarian</option><option>Egg-friendly</option></select></label>
                    </div>
                    <button className="button button-orange modal-submit">Continue to delivery <Arrow /></button>
                  </>
                )}

                {signupStep === 2 && (
                  <>
                    <p className="eyebrow"><span className="eyebrow-line" /> STEP 02 · DELIVERY</p>
                    <h2 id="signup-title">Where should<br />we <em>find you?</em></h2>
                    <div className="form-row">
                      <label className="form-label">YOUR NAME<input required autoComplete="name" placeholder="Full name" value={signup.name} onChange={(event) => setSignup({ ...signup, name: event.target.value })} /></label>
                      <label className="form-label">MOBILE NUMBER<input required type="tel" autoComplete="tel" pattern="[+]?[0-9 ]{10,16}" placeholder="+91 00000 00000" value={signup.phone} onChange={(event) => setSignup({ ...signup, phone: event.target.value })} /></label>
                    </div>
                    <label className="form-label">DELIVERY ADDRESS<input required autoComplete="street-address" placeholder="House, street and landmark" value={signup.address} onChange={(event) => setSignup({ ...signup, address: event.target.value })} /></label>
                    <div className="form-row">
                      <label className="form-label">AREA<select value={signup.area} onChange={(event) => setSignup({ ...signup, area: event.target.value })}>{zones.map((zone) => <option key={zone.area} value={zone.area}>{zone.area}</option>)}</select></label>
                      <label className="form-label">PREFERRED DROP<select value={signup.deliveryWindow} onChange={(event) => setSignup({ ...signup, deliveryWindow: event.target.value })}><option>Morning</option><option>Lunch</option><option>Evening</option></select></label>
                    </div>
                    <label className="form-label">FOOD NOTES<input placeholder="Allergies, spice level, preferences" value={signup.notes} onChange={(event) => setSignup({ ...signup, notes: event.target.value })} /></label>
                    <p className="zone-inline-note">{currentZone?.status === "Active" ? `Window: ${currentZone.window}` : "We will confirm your area before dispatch."}</p>
                    <div className="modal-actions">
                      <button type="button" className="button button-dark" onClick={() => setSignupStep(1)}>Back</button>
                      <button className="button button-orange">Review plan <Arrow /></button>
                    </div>
                  </>
                )}

                {signupStep === 3 && (
                  <>
                    <p className="eyebrow"><span className="eyebrow-line" /> STEP 03 · SUMMARY</p>
                    <h2 id="signup-title">One last<br /><em>look.</em></h2>
                    <div className="review-summary">
                      <span>GOAL</span><strong>{goals[goal].label}</strong>
                      <span>FOOD</span><strong>{signup.dietaryPreference}</strong>
                      <span>DELIVERY</span><strong>{signup.area} · {signup.deliveryWindow} · {signup.address}</strong>
                      <span>PLAN</span><strong>{mealsPerDay} meal/day · {daysPerWeek} days/week · {duration === 1 ? "Weekly" : duration === 2 ? "Bi-weekly" : "Monthly"}</strong>
                      <span>TOTAL</span><strong>{money(totalCost)} <small>· {mealCount} meals</small></strong>
                    </div>
                    <label className="terms-check">
                      <input type="checkbox" required checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} />
                      <span>Confirm preview details for Guwahati delivery scheduling.</span>
                    </label>
                    <div className="modal-actions">
                      <button type="button" className="button button-dark" onClick={() => setSignupStep(2)}>Back</button>
                      <button className="button button-orange">Finish <Arrow /></button>
                    </div>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
