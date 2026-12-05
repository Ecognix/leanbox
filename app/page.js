"use client";

import { useMemo, useState } from "react";
import { coreStaples, faqs, goals, menu, planRates, zones } from "../lib/data";
import GoogleMap from "../components/GoogleMap";

const money = (value) => `₹${value.toLocaleString("en-IN")}`;

function Arrow({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="icon-arrow">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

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
      text: "Hey, I’m your LeanBox meal concierge preview. Tell me your goal and I’ll help you find a starting point.",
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
    setZoneResult(result || { area: zoneQuery.trim(), status: "Not listed", window: "Ask us to confirm your address" });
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

  function sendMessage(text = chatInput) {
    const question = text.trim();
    if (!question) return;
    const normalized = question.toLowerCase();
    let response = "I can help with menu choices, sample macros, plan pricing, pauses and Guwahati delivery. What would you like to know?";
    if (normalized.includes("cut") || normalized.includes("fat loss") || normalized.includes("protein")) {
      response = "For a lighter, protein-forward starting point, explore Lean Cut on the 6-day wheel. Sample meals show their estimated macros; tell us about allergies before ordering. This preview isn’t medical advice.";
    } else if (normalized.includes("wheel") || normalized.includes("rotation") || normalized.includes("menu")) {
      response = "The wheel gives you six delivery days: three familiar protein-led staples anchor the routine, with a rotating chef special to keep the menu fresh. Tap any day in the menu section to preview it.";
    } else if (normalized.includes("pause") || normalized.includes("sunday")) {
      response = "You can try pausing a sample day in the dashboard preview. Live pause cutoffs and Sunday availability still need to be confirmed before subscriptions open.";
    } else if (normalized.includes("delivery") || normalized.includes("zone") || /\b781\d{3}\b/.test(normalized)) {
      response = "Try your Guwahati area or PIN code in the zone checker. Coverage and time windows shown are indicative and need confirmation for your exact address.";
    } else if (normalized.includes("price") || normalized.includes("plan") || normalized.includes("cost")) {
      response = "Use the estimator to choose one or two meals a day, five or six delivery days, and a weekly, bi-weekly or monthly cycle. Prices are sample estimates; checkout isn’t live yet.";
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
            <p className="eyebrow"><span className="eyebrow-line" /> PRECISION NUTRITION. ZERO PREP.</p>
            <h1>Your macros.<br /><em>On repeat.</em></h1>
            <p className="hero-description">
              Real food, dialled-in portions and a routine that takes the prep out of progress. Made for your week in Guwahati.
            </p>
            <div className="hero-actions">
              <button className="button button-orange" onClick={() => openSignup()}>
                Build my meal plan <Arrow />
              </button>
              <a className="button button-outline" href="#menu">Explore the menu <Arrow diagonal /></a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true"><span>L</span><span>B</span><span>+</span></div>
              <p><strong>A little more discipline. A lot less friction.</strong><small>Built around the way Guwahati eats and moves.</small></p>
            </div>
            <div className="hero-stats">
              <div><strong>3<span>+1</span></strong><small>Simple menu structure</small></div>
              <div><strong>6<span> days</span></strong><small>A fresh flavor wheel</small></div>
              <div><strong>0</strong><small>Meal prep on your plate</small></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=90"
                alt="Freshly prepared meal bowl with vegetables and grains"
              />
              <div className="photo-shade" />
              <div className="photo-caption"><span>THE EVERYDAY STANDARD</span><strong>Eat well.<br />Keep moving.</strong></div>
              <div className="hero-meal-card">
                <div className="mini-card-top"><span><i /> DAY 01 · RECOMP</span><b>01 / 06</b></div>
                <h3>Smoky chicken<br />& herbed rice</h3>
                <div className="hero-card-macros"><span><b>650</b> kcal</span><span><b>51g</b> protein</span><Arrow diagonal /></div>
              </div>
              <div className="image-index">01 — 06 <span>THE FLAVOR WHEEL</span></div>
            </div>
            <div className="hero-note"><span className="note-icon">↗</span><span>Good food, already<br />waiting for you.</span></div>
          </div>
          <a className="scroll-cue" href="#how-it-works"><span /> SCROLL TO FIND YOUR FLOW</a>
        </section>

        <div className="ticker" aria-label="LeanBox meal service highlights">
          <div>
            <span>YOUR GOALS, ON THE MENU</span><i>✳</i><span>NO PREP. NO GUESSWORK.</span><i>✳</i><span>BUILT FOR GUWAHATI</span><i>✳</i>
            <span>YOUR GOALS, ON THE MENU</span><i>✳</i><span>NO PREP. NO GUESSWORK.</span><i>✳</i><span>BUILT FOR GUWAHATI</span><i>✳</i>
          </div>
        </div>

        <section className="section-wrap intro-section" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> THE LEANBOX ROUTINE</p>
            <h2>One less thing<br />to <em>think about.</em></h2>
          </div>
          <div className="intro-body">
            <p>Training takes focus. Work takes time. Your food routine shouldn’t take over the rest of your day.</p>
            <p className="muted-copy">LeanBox pairs dependable, protein-led staples with a rotating chef special. Pick your plan, choose your delivery rhythm and get back to the things you care about.</p>
            <a className="text-link" href="#plans">See the simple model <Arrow /></a>
          </div>
          <div className="steps-grid">
            {[
              ["01", "Pick your rhythm", "Choose meals per day, delivery days and a cycle that suits your week."],
              ["02", "Set your preferences", "Tell us your goal, area and food notes. We’ll show a plan preview."],
              ["03", "Make room for life", "Preview the menu, swap a meal or pause a sample day in your dashboard."],
            ].map(([number, title, copy]) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}<span> / 03</span></span>
                <span className="step-arrow"><Arrow diagonal /></span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-wrap">
            <div className="menu-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> THE 6-DAY FLAVOR WHEEL</p>
                <h2>Same routine.<br /><em>Fresh reasons.</em></h2>
              </div>
              <p>Three dependable core staples stay on the menu. One chef special rotates through six delivery days. Pick a day, check sample macros, and see what’s cooking.</p>
            </div>
            <div className="core-staples-wrap">
              <span className="control-label">3 CORE STAPLES · EVERY DAY</span>
              <div className="core-staples">
                {coreStaples.map((staple, index) => (
                  <article className="core-staple" key={staple.name}>
                    <span className="core-staple-index">0{index + 1}</span>
                    <div><small>{staple.type}</small><strong>{staple.name}</strong><p>{staple.detail}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="goal-tabs" role="group" aria-label="Choose a nutrition goal">
              {Object.entries(goals).map(([key, item]) => (
                <button key={key} className={goal === key ? "goal-tab active" : "goal-tab"} onClick={() => setGoal(key)} aria-pressed={goal === key}>
                  <span>{item.label}</span><Arrow />
                </button>
              ))}
            </div>
            <div className="wheel-layout">
              <div className="wheel-days" aria-label="Choose a menu day">
                {menu.map((item, index) => (
                  <button
                    className={dayIndex === index ? "wheel-day active" : "wheel-day"}
                    key={item.day}
                    onClick={() => setDayIndex(index)}
                    aria-pressed={dayIndex === index}
                  >
                    <span>DAY</span><strong>0{item.day}</strong><i><Arrow diagonal /></i>
                  </button>
                ))}
                <div className="wheel-note"><span>THE 3+1 FORMULA</span><p>Three core staples keep it familiar. One chef special keeps it interesting.</p></div>
              </div>
              <article className="menu-feature">
                <div className="menu-photo">
                  <img key={selectedMeal.image} src={selectedMeal.image} alt={selectedMeal.name} />
                  <span className="menu-day-badge">DAY 0{selectedMeal.day} / 06</span>
                  <span className="menu-special-badge"><i /> CHEF SPECIAL ROTATION</span>
                </div>
                <div className="menu-content">
                  <div className="menu-name-row"><div><span className="menu-kicker">{goals[goal].label} · SAMPLE MENU</span><h3>{selectedMeal.name}</h3></div><span className="menu-arrow"><Arrow diagonal /></span></div>
                  <p className="special-line"><span>CHEF'S ROTATION</span><strong>{selectedMeal.special}</strong></p>
                  <p className="ingredients">{selectedMeal.ingredients}</p>
                  <div className="menu-macros">
                    <MacroStat label="Energy" value={macros.calories} unit=" kcal" />
                    <MacroStat label="Protein" value={macros.protein} unit="g" />
                    <MacroStat label="Carbs" value={macros.carbs} unit="g" />
                    <MacroStat label="Fats" value={macros.fats} unit="g" />
                  </div>
                  <div className="menu-foot"><span>ALLERGENS: {selectedMeal.allergens}</span><span>ESTIMATES FOR SAMPLE RECIPES</span></div>
                </div>
              </article>
            </div>
            <p className="menu-disclaimer">Menu and nutrition values are illustrative placeholders, not verified product specifications. Final recipes, portions and allergen handling must be confirmed before launch.</p>
          </div>
        </section>

        <section className="section-wrap plans-section" id="plans">
          <div className="plans-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> PLANS THAT MAKE SENSE</p>
              <h2>Clear choices.<br /><em>No long pitch.</em></h2>
            </div>
            <p>Choose the rhythm that fits. The estimator shows a sample prepaid total, so you can see your commitment before you begin.</p>
          </div>
          <div className="estimator-card">
            <div className="estimator-controls">
              <div className="control-group">
                <span className="control-label">MEALS PER DAY</span>
                <div className="segmented">
                  {[1, 2].map((value) => <button key={value} className={mealsPerDay === value ? "selected" : ""} onClick={() => setMealsPerDay(value)} aria-pressed={mealsPerDay === value}>{value} meal{value > 1 ? "s" : ""}</button>)}
                </div>
              </div>
              <div className="control-group">
                <span className="control-label">DELIVERY DAYS / WEEK</span>
                <div className="segmented">
                  {[5, 6].map((value) => <button key={value} className={daysPerWeek === value ? "selected" : ""} onClick={() => setDaysPerWeek(value)} aria-pressed={daysPerWeek === value}>{value} days</button>)}
                </div>
              </div>
              <div className="control-group">
                <span className="control-label">PLAN LENGTH</span>
                <div className="duration-options">
                  {[[1, "Weekly"], [2, "Bi-weekly"], [4, "Monthly"]].map(([value, label]) => (
                    <button className={duration === value ? "duration-option selected" : "duration-option"} key={value} onClick={() => setDuration(value)} aria-pressed={duration === value}>
                      <span>{label}</span><small>{money(planRates[value])} / meal</small>
                      {value === 4 && <i>BEST VALUE</i>}
                    </button>
                  ))}
                </div>
              </div>
              <p className="estimate-note"><span>↗</span> Sample prices only. Subscription checkout is not live yet.</p>
            </div>
            <div className="estimate-summary">
              <span className="summary-label">YOUR PLAN PREVIEW</span>
              <strong className="estimate-total">{money(totalCost)}<small> upfront estimate</small></strong>
              <div className="summary-rule" />
              <div className="summary-line"><span>Meals in cycle</span><b>{mealCount} meals</b></div>
              <div className="summary-line"><span>Average / meal</span><b>{money(planRates[duration])}</b></div>
              <div className="summary-line"><span>Est. energy across meals</span><b>{totalCalories.toLocaleString("en-IN")} kcal</b></div>
              <div className="summary-line"><span>Est. protein across meals</span><b>{totalProtein.toLocaleString("en-IN")} g</b></div>
              <button className="button button-orange estimate-cta" onClick={() => openSignup()}>
                Continue with this plan <Arrow />
              </button>
            </div>
          </div>
          <p className="macro-estimate-note">Nutrition totals are rough sample estimates across meals in the selected cycle, not a daily target or individualized nutrition advice.</p>
          <div className="model-grid">
            <article className="model-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> DISCIPLINE BEHIND THE BOX</p>
              <h2>Lean ops.<br /><em>Better focus.</em></h2>
              <p>Partner with vetted commercial kitchens instead of building idle infrastructure. Standardized batch prep and clear checks keep the operation focused on consistent meals.</p>
            </article>
            {[
              ["01", "Zero kitchen capex", "A partner-kitchen model means less capital tied up in a dedicated facility."],
              ["02", "Prepaid by choice", "Prepaid orders can support a negative-working-capital cycle when supplier terms and fulfilment timing align. Clear terms should always come before payment."],
              ["03", "Quality, on repeat", "Defined recipes, handling checks and a consistent delivery rhythm support reliability."],
            ].map(([num, title, text]) => <article className="model-card" key={num}><span>{num} / THE MODEL</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="ai-section" id="macro-ai">
          <div className="section-wrap ai-layout">
            <div className="ai-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> THE MACRO MATCHER</p>
              <h2>Start with a goal.<br /><em>Find your fit.</em></h2>
              <p>Set a rough calorie and protein target to preview a meal style. This simple demo is a starting point, not a personalized diet prescription.</p>
              <div className="matcher-card">
                <div className="profile-fields">
                  <label className="range-label">Primary goal
                    <select aria-label="Primary fitness goal" value={goalFocus} onChange={(event) => { setGoalFocus(event.target.value); setMatched(false); }}><option>Fat loss</option><option>Muscle gain</option><option>Maintenance</option></select>
                  </label>
                  <label className="range-label">Body weight
                    <span className="profile-input"><input aria-label="Body weight in kilograms" type="number" min="35" max="200" value={weightKg} onChange={(event) => { setWeightKg(Number(event.target.value)); setMatched(false); }} /><b>kg</b></span>
                  </label>
                  <label className="range-label">Activity level
                    <select aria-label="Activity level" value={activityLevel} onChange={(event) => { setActivityLevel(event.target.value); setMatched(false); }}><option>Sedentary</option><option>Light</option><option>Moderate</option><option>High</option></select>
                  </label>
                  <label className="range-label profile-diet">Food preference
                    <select aria-label="Dietary preference" value={dietaryPreference} onChange={(event) => { setDietaryPreference(event.target.value); setMatched(false); }}><option>No preference</option><option>Vegetarian</option><option>Pescatarian</option><option>Egg-friendly</option></select>
                  </label>
                </div>
                <label className="range-label" htmlFor="calories"><span>Daily calorie target</span><strong>{Number(calorieTarget).toLocaleString("en-IN")} kcal</strong></label>
                <input id="calories" type="range" min="1400" max="3000" step="50" value={calorieTarget} onChange={(event) => { setCalorieTarget(Number(event.target.value)); setMatched(false); }} />
                <label className="range-label" htmlFor="protein"><span>Daily protein target</span><strong>{proteinTarget} g</strong></label>
                <input id="protein" type="range" min="60" max="220" step="5" value={proteinTarget} onChange={(event) => { setProteinTarget(Number(event.target.value)); setMatched(false); }} />
                <button className="button button-orange matcher-button" onClick={findMatch}>Find my meal style <Arrow /></button>
                {matched && (
                  <div className="match-result" role="status">
                    <span>YOUR STARTING POINT</span>
                    <strong>{goals[matchedGoal].label}</strong>
                    <p>{goals[matchedGoal].note} Your {goalFocus.toLowerCase()} goal shaped this starting point. Profile noted: {weightKg} kg, {activityLevel.toLowerCase()} activity, food preference: {dietaryPreference.toLowerCase()}. Check available menu choices before subscribing.</p>
                    <button className="text-link" onClick={() => openSignup(matchedGoal)}>Load this plan <Arrow /></button>
                  </div>
                )}
              </div>
              <p className="ai-safety-note">For general meal discovery only. Targets and suggestions aren’t medical advice; consult a qualified professional for individual health needs.</p>
            </div>
            <div className="concierge-card">
              <div className="concierge-top"><div className="concierge-brand"><BrandMark /><span>LEANBOX CONCIERGE<small>MEAL & SUBSCRIPTION PREVIEW</small></span></div><span className="demo-badge"><i /> DEMO</span></div>
              <div className="concierge-status"><span className="concierge-pulse" /> YOUR ROUTINE, ON THE MENU <span>GUWAHATI / IN</span></div>
              <div className="chat-preview">
                <div className="chat-avatar"><BrandMark /></div>
                <div className="chat-bubble">
                  <small>LEANBOX CONCIERGE · NOW</small>
                  <p>Looking for a high-protein cut plan? I can help you explore sample meals and check delivery coverage.</p>
                </div>
              </div>
              <div className="quick-prompts">
                {["High-protein cut plan", "How does the 6-day wheel work?", "Check Guwahati delivery"].map((prompt) => (
                  <button key={prompt} onClick={() => { setChatOpen(true); setTimeout(() => sendMessage(prompt), 0); }}>{prompt}<Arrow diagonal /></button>
                ))}
              </div>
              <div className="concierge-foot"><span>RULE-BASED PREVIEW</span><span>LIVE AI NOT CONNECTED</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap delivery-section" id="delivery">
          <div className="delivery-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> DELIVERED AROUND YOUR DAY</p>
            <h2>Guwahati,<br /><em>we’ve got you.</em></h2>
            <p>Check a neighborhood or PIN to preview indicative coverage and a suggested delivery window.</p>
            <form className="zone-checker" onSubmit={checkZone}>
              <label htmlFor="zone-query">YOUR AREA OR PIN CODE</label>
              <div><input id="zone-query" list="zone-options" placeholder="Try Uzanbazar or 781001" value={zoneQuery} onChange={(event) => setZoneQuery(event.target.value)} required /><datalist id="zone-options">{zones.map((zone) => <option key={zone.area} value={zone.area} />)}{zones.map((zone) => <option key={zone.pin + zone.area} value={zone.pin} />)}</datalist><button aria-label="Check delivery zone"><Arrow /></button></div>
            </form>
            {zoneResult && (
              <div className={zoneResult.status === "Active" ? "zone-result active" : "zone-result"} role="status">
                <span className="zone-result-icon">{zoneResult.status === "Active" ? "✓" : "i"}</span>
                <div><strong>{zoneResult.status === "Active" ? `${zoneResult.area} is on the preview list` : `${zoneResult.area || "This area"} needs a quick check`}</strong><p>{zoneResult.status === "Active" ? `Indicative window: ${zoneResult.window} · PIN ${zoneResult.pin}` : zoneResult.window}</p></div>
              </div>
            )}
            <p className="coverage-note">Coverage is a sample preview. We’ll confirm your exact drop location and timings before launch.</p>
          </div>
          <GoogleMap />
        </section>

        <section className="dashboard-section">
          <div className="section-wrap">
            <div className="dashboard-head">
              <div><p className="eyebrow"><span className="eyebrow-line" /> YOUR BOX, YOUR CALL</p><h2>A little more<br /><em>in your hands.</em></h2></div>
              <p>Try the subscriber dashboard preview: pause a day, swap a dish or update your delivery note.</p>
            </div>
            <div className="dashboard">
              <aside className="dashboard-sidebar">
                <div className="dashboard-brand"><BrandMark /><span>LEANBOX<small>MEMBER PREVIEW</small></span></div>
                <span className="side-label">YOUR ROUTINE</span>
                <a className="side-link active" href="#schedule"><span>▦</span> Upcoming boxes <b>06</b></a>
                <a className="side-link" href="#plans"><span>◷</span> My subscription</a>
                <a className="side-link" href="#delivery"><span>⌖</span> Delivery details</a>
                <div className="sidebar-bottom"><span>PREVIEW MODE</span><small>No account or live orders connected.</small></div>
              </aside>
              <div className="dashboard-main" id="schedule">
                <div className="dashboard-toolbar"><div><span>YOUR WEEK, AT A GLANCE</span><h3>The next six days</h3></div><span className="week-pill"><i /> SAMPLE SCHEDULE</span></div>
                <div className="schedule-list">
                  {menu.map((item, index) => {
                    const isSwapped = Boolean(swappedDays[item.day]);
                    return (
                      <div className={pausedDays[item.day] ? "schedule-row paused" : "schedule-row"} key={item.day}>
                        <div className="schedule-date"><span>DAY</span><strong>0{item.day}</strong></div>
                        <img src={item.image} alt="" />
                        <div className="schedule-meal"><strong>{isSwapped ? menu[(index + 1) % menu.length].name : item.name}</strong><span>{pausedDays[item.day] ? "Delivery paused in preview" : "Lunch · 11:30 AM–1:30 PM"}</span></div>
                        <button className="swap-button" onClick={() => swapMeal(item.day)} disabled={pausedDays[item.day]}>{isSwapped ? "Swapped" : "Swap meal"} <Arrow diagonal /></button>
                        <button className={pausedDays[item.day] ? "pause-button paused-button" : "pause-button"} onClick={() => togglePaused(item.day)} aria-label={pausedDays[item.day] ? `Resume day ${item.day}` : `Pause day ${item.day}`}>{pausedDays[item.day] ? "Resume" : "Pause"}</button>
                      </div>
                    );
                  })}
                </div>
                <form className="address-editor" onSubmit={(event) => { event.preventDefault(); setSavedAddress(addressDraft); setAddressSaved(true); }}>
                  <div><span>DROP-OFF ADDRESS</span><strong>{savedAddress}</strong></div>
                  <input aria-label="Edit delivery address" required value={addressDraft} onChange={(event) => { setAddressDraft(event.target.value); setAddressSaved(false); }} />
                  <button className="text-link" type="submit">{addressSaved ? "Address saved" : "Update address"} <Arrow /></button>
                </form>
              </div>
            </div>
            <p className="dashboard-note">Dashboard actions are saved only in this browser preview and do not change a real order.</p>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-heading"><p className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</p><h2>Before you<br /><em>dig in.</em></h2><p>Still have a question? Give the concierge a try or get in touch.</p><a className="text-link" href="tel:+918812862976">Call +91 88128 62976 <Arrow /></a></div>
          <div className="faq-list">{faqs.map((faq, index) => <details key={faq.question}><summary><span>0{index + 1}</span>{faq.question}<b>+</b></summary><p>{faq.answer}</p></details>)}</div>
        </section>

        <section className="final-cta">
          <div className="section-wrap final-cta-inner">
            <p className="eyebrow"><span className="eyebrow-line" /> READY WHEN YOU ARE</p>
            <h2>Make room for<br /><em>what moves you.</em></h2>
            <p>Build your LeanBox preview and find a routine that fits your week.</p>
            <button className="button button-light" onClick={() => openSignup()}>Build your plan <Arrow /></button>
          </div>
          <div className="cta-image"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85" alt="Colorful balanced meal prepared with fresh ingredients" /></div>
        </section>
      </main>

      <button className="floating-chat" onClick={() => setChatOpen(true)} aria-label="Open LeanBox meal concierge"><span>LB</span><i /></button>

      {chatOpen && (
        <section className="chat-window" aria-label="LeanBox meal concierge">
          <div className="chat-window-head"><div className="concierge-brand"><BrandMark /><span>LEANBOX CONCIERGE<small>FRONT-END PREVIEW</small></span></div><button onClick={() => setChatOpen(false)} aria-label="Close chat">×</button></div>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => <div className={`chat-message ${message.role}`} key={`${index}-${message.role}`}><span>{message.role === "assistant" ? "LB" : "YOU"}</span><p>{message.text}</p></div>)}
          </div>
          <form className="chat-input" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}><input aria-label="Ask the LeanBox concierge" placeholder="Ask about meals or delivery..." value={chatInput} onChange={(event) => setChatInput(event.target.value)} /><button aria-label="Send message"><Arrow /></button></form>
          <p className="chat-disclaimer">Rule-based demo · Not a live AI or medical service.</p>
        </section>
      )}

      {signupOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSignupOpen(false); }}>
          <section className="signup-modal" role="dialog" aria-modal="true" aria-labelledby="signup-title">
            <button className="modal-close" onClick={() => setSignupOpen(false)} aria-label="Close subscription preview">×</button>
            {confirmed ? (
              <div className="confirmation">
                <span className="confirmation-check">✓</span><p className="eyebrow"><span className="eyebrow-line" /> PREVIEW COMPLETE</p>
                <h2>You’re on<br /><em>the right track.</em></h2>
                <p>Thanks, {signup.name || "there"}. Your {goals[goal].label.toLowerCase()} plan preview for {signup.area} is ready. This demo hasn’t placed an order or taken payment.</p>
                <div className="confirmation-summary"><span>PLAN ESTIMATE</span><strong>{money(totalCost)} <small>· {mealCount} meals</small></strong><span>WE’LL BE IN TOUCH AT</span><strong>{signup.phone}</strong></div>
                <button className="button button-orange" onClick={() => { setSignupOpen(false); setConfirmed(false); }}>Back to LeanBox <Arrow /></button>
              </div>
            ) : (
              <>
                <div className="modal-brand"><BrandMark /><span>LEANBOX<small>SUBSCRIPTION PREVIEW</small></span><span className="step-indicator">0{signupStep} / 03</span></div>
                <div className="progress-track"><span style={{ width: `${signupStep * 33.333}%` }} /></div>
                <form onSubmit={handleSignupSubmit}>
                  {signupStep === 1 && <>
                    <p className="eyebrow"><span className="eyebrow-line" /> FIRST, YOUR ROUTINE</p><h2 id="signup-title">Build your<br /><em>starting point.</em></h2>
                        <p className="zone-inline-note">Your daily menu follows the LeanBox 3+1 format: three core staples and a rotating chef special.</p>
                    <label className="form-label">WHAT ARE YOU WORKING TOWARDS?</label>
                    <div className="signup-goals">{Object.entries(goals).map(([key, item]) => <button type="button" className={goal === key ? "signup-goal selected" : "signup-goal"} key={key} onClick={() => setGoal(key)}><strong>{item.label}</strong><span>{goal === key ? "SELECTED" : "CHOOSE"} <Arrow /></span></button>)}</div>
                    <div className="form-row"><label className="form-label">MEALS PER DAY<select value={mealsPerDay} onChange={(event) => setMealsPerDay(Number(event.target.value))}><option value={1}>1 meal / day</option><option value={2}>2 meals / day</option></select></label><label className="form-label">DELIVERY DAYS<select value={daysPerWeek} onChange={(event) => setDaysPerWeek(Number(event.target.value))}><option value={5}>5 days / week</option><option value={6}>6 days / week</option></select></label></div>
                    <label className="form-label">BILLING CYCLE<select value={duration} onChange={(event) => setDuration(Number(event.target.value))}><option value={1}>Weekly</option><option value={2}>Bi-weekly</option><option value={4}>Monthly</option></select></label>
                    <label className="form-label">DIETARY PREFERENCE<select value={signup.dietaryPreference} onChange={(event) => setSignup({ ...signup, dietaryPreference: event.target.value })}><option>No preference</option><option>Vegetarian</option><option>Pescatarian</option><option>Egg-friendly</option></select></label>
                    <p className="zone-inline-note">Preferences are noted in this preview; final menu availability and ingredient suitability need confirmation.</p>
                    <button className="button button-orange modal-submit">Continue to delivery <Arrow /></button>
                  </>}
                  {signupStep === 2 && <>
                    <p className="eyebrow"><span className="eyebrow-line" /> DELIVERY & DETAILS</p><h2 id="signup-title">Where should<br />we <em>find you?</em></h2>
                    <label className="form-label">YOUR NAME<input required autoComplete="name" placeholder="Full name" value={signup.name} onChange={(event) => setSignup({ ...signup, name: event.target.value })} /></label>
                    <label className="form-label">MOBILE NUMBER<input required type="tel" autoComplete="tel" pattern="[+]?[0-9 ]{10,16}" placeholder="+91 00000 00000" value={signup.phone} onChange={(event) => setSignup({ ...signup, phone: event.target.value })} /></label>
                    <label className="form-label">DELIVERY ADDRESS<input required autoComplete="street-address" placeholder="House, street and landmark" value={signup.address} onChange={(event) => setSignup({ ...signup, address: event.target.value })} /></label>
                    <div className="form-row"><label className="form-label">AREA<select value={signup.area} onChange={(event) => setSignup({ ...signup, area: event.target.value })}>{zones.map((zone) => <option key={zone.area} value={zone.area}>{zone.area}</option>)}</select></label><label className="form-label">PREFERRED DROP<select value={signup.deliveryWindow} onChange={(event) => setSignup({ ...signup, deliveryWindow: event.target.value })}><option>Morning</option><option>Lunch</option><option>Evening</option></select></label></div>
                    <label className="form-label">FOOD NOTES<input placeholder="Allergies, spice, preferences" value={signup.notes} onChange={(event) => setSignup({ ...signup, notes: event.target.value })} /></label>
                    <p className="zone-inline-note">{currentZone?.status === "Active" ? `Indicative zone window: ${currentZone.window}. Your preference is a request; final availability will be confirmed.` : "This area needs confirmation before launch."}</p>
                    <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setSignupStep(1)}>Back</button><button className="button button-orange">Review your plan <Arrow /></button></div>
                  </>}
                  {signupStep === 3 && <>
                    <p className="eyebrow"><span className="eyebrow-line" /> YOUR PREVIEW SUMMARY</p><h2 id="signup-title">One last<br /><em>look.</em></h2>
                    <div className="review-summary"><span>GOAL</span><strong>{goals[goal].label}</strong><span>FOOD</span><strong>{signup.dietaryPreference}</strong><span>DELIVERY</span><strong>{signup.area} · {signup.deliveryWindow} · {signup.address}</strong><span>PLAN</span><strong>{mealsPerDay} meal/day · {daysPerWeek} days/week · {duration === 1 ? "Weekly" : duration === 2 ? "Bi-weekly" : "Monthly"}</strong><span>ESTIMATED TOTAL</span><strong>{money(totalCost)} <small>· {mealCount} sample meals</small></strong></div>
                    <label className="terms-check"><input type="checkbox" required checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} /><span>I understand this is a preview only. No order or payment will be submitted.</span></label>
                    <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setSignupStep(2)}>Back</button><button className="button button-orange">Finish preview <Arrow /></button></div>
                  </>}
                </form>
                <p className="modal-footnote">No payment collected. We’ll confirm real pricing, coverage and terms before launch.</p>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
