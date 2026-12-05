"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { menu } from "../../lib/data";
import { endDemoSession, getDemoSession } from "../../lib/demo-auth";
import { Arrow, BoxIcon, ClockIcon, PinIcon } from "../../components/Icons";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [pausedDays, setPausedDays] = useState({});
  const [swappedDays, setSwappedDays] = useState({});
  const router = useRouter();

  useEffect(() => {
    setUser(getDemoSession());
    setLoaded(true);
  }, []);

  function logOut() {
    endDemoSession();
    router.push("/");
  }

  if (!loaded) return <main className="inner-page dashboard-route"><p className="section-wrap">Loading your demo dashboard…</p></main>;

  if (!user) {
    return (
      <main className="inner-page dashboard-route">
        <section className="section-wrap dashboard-empty">
          <p className="eyebrow"><span className="eyebrow-line" /> MEMBER DASHBOARD</p>
          <h1>Your next box<br /><em>starts here.</em></h1>
          <p>Log in or create a demo profile to preview your meal schedule and account controls.</p>
          <div><a className="button button-orange" href="/login">Log in <span>→</span></a><a className="button button-outline" href="/signup">Create demo account <span>→</span></a></div>
        </section>
      </main>
    );
  }

  return (
    <main className="inner-page dashboard-route">
      <section className="section-wrap dashboard-page-head">
        <div><p className="eyebrow"><span className="eyebrow-line" /> MEMBER DASHBOARD · DEMO</p><h1>Your week,<br /><em>at a glance.</em></h1><p>Welcome, {user.name}. This is your local demo schedule—no live subscription is connected.</p></div>
        <button className="button button-dark" onClick={logOut}>Log out <span>→</span></button>
      </section>
      <section className="section-wrap dashboard">
        <aside className="dashboard-sidebar"><div className="dashboard-brand"><span className="brand-mark">L</span><span>LEANBOX<small>MEMBER PREVIEW</small></span></div><span className="side-label">YOUR ROUTINE</span><span className="side-link active"><span>▦</span> Upcoming boxes <b>06</b></span><a className="side-link" href="/plans"><span>◷</span> My subscription</a><a className="side-link" href="/delivery"><span>⌖</span> Delivery details</a><div className="sidebar-bottom"><span>DEMO MODE</span><small>Session only in this browser tab.</small></div></aside>
        <div className="dashboard-main">
          <div className="dashboard-toolbar"><div><h2>Next six days</h2></div><span className="week-pill">ACTIVE</span></div>
          <div className="schedule-list">{menu.map((meal, index) => { const swapped = Boolean(swappedDays[meal.day]); const paused = Boolean(pausedDays[meal.day]); return <div className={paused ? "schedule-row paused" : "schedule-row"} key={meal.day}><div className="schedule-date"><span>DAY</span><strong>0{meal.day}</strong></div><img src={meal.image} alt="" /><div className="schedule-meal"><strong>{swapped ? menu[(index + 1) % menu.length].name : meal.name}</strong><span>{paused ? "Paused in this demo" : "Lunch · sample delivery window"}</span></div><button className="swap-button" disabled={paused} onClick={() => setSwappedDays((old) => ({ ...old, [meal.day]: !old[meal.day] }))}>{swapped ? "Swapped" : "Swap meal"} →</button><button className={paused ? "pause-button paused-button" : "pause-button"} onClick={() => setPausedDays((old) => ({ ...old, [meal.day]: !old[meal.day] }))}>{paused ? "Resume" : "Pause"}</button></div>; })}</div>
          <p className="dashboard-note">Schedule changes stay in this browser and don’t modify or create a real order.</p>
        </div>
      </section>
    </main>
  );
}
