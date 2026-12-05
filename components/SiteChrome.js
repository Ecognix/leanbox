"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { endDemoSession, getDemoSession } from "../lib/demo-auth";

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

export function SiteHeader() {
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setUser(getDemoSession());
  }, [pathname]);

  function logOut() {
    endDemoSession();
    setUser(null);
    router.push("/");
  }

  return (
    <>
      <div className="announcement">
        <span className="status-dot" />
        GUWAHATI, MEET YOUR NEW ROUTINE
        <a href="/#how-it-works">A better way to eat well <Arrow diagonal /></a>
      </div>
      <header className="site-header">
        <a className="brand" href="/" aria-label="LeanBox home">
          <BrandMark />
          <span>LEANBOX<small>@leanbox.meal</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/#how-it-works">How it works</a>
          <a href="/menu">6-day wheel</a>
          <a href="/plans">Plans & model</a>
          <a href="/macro-ai">Macro AI</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <div className="header-actions">
          <a className="city-pill" href="/delivery" aria-label="Check Guwahati delivery zones"><span /> Guwahati</a>
          {user ? (
            <>
              <a className="button button-outline button-small account-link" href="/dashboard">My box</a>
              <button className="button button-outline button-small logout-button" onClick={logOut}>Log out</button>
            </>
          ) : (
            <a className="header-login" href="/login">Log in</a>
          )}
          <a className="button button-orange button-small" href="/signup">Start subscription <Arrow /></a>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand"><a className="brand" href="/"><BrandMark /><span>LEANBOX<small>@leanbox.meal</small></span></a><p>Precision nutrition meets<br />everyday discipline.</p></div>
        <div className="footer-column"><span>EXPLORE</span><a href="/menu">6-day wheel</a><a href="/plans">Plans & model</a><a href="/macro-ai">Macro AI</a><a href="/delivery">Delivery zones</a></div>
        <div className="footer-column"><span>FIND US</span><p>19, Satya Bora Road,<br />Uzanbazar, Guwahati-781001</p><a href="tel:+918812862976">+91 88128 62976</a><a href="https://instagram.com/leanbox.meal" target="_blank" rel="noreferrer">@leanbox.meal <Arrow diagonal /></a></div>
        <div className="footer-callout"><span>GOOD FOOD. LESS FRICTION.</span><a href="/">BACK TO TOP <Arrow diagonal /></a></div>
      </div>
      <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} LEANBOX · GUWAHATI, ASSAM</span><span>MENU, NUTRITION & DELIVERY DETAILS SHOWN ARE SAMPLE PREVIEWS</span></div>
    </footer>
  );
}
