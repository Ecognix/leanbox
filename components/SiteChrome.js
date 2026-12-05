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

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "6-day wheel" },
  { href: "/plans", label: "Plans & model" },
  { href: "/macro-ai", label: "Macro AI" },
  { href: "/delivery", label: "Delivery zones" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setUser(getDemoSession());
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function logOut() {
    endDemoSession();
    setUser(null);
    setMenuOpen(false);
    router.push("/");
  }

  return (
    <>
      <div className="announcement">
        <span className="status-dot" />
        <span>GUWAHATI, MEET YOUR NEW ROUTINE</span>
        <a href="/#how-it-works">A better way to eat well <Arrow diagonal /></a>
      </div>

      <header className={`site-header ${menuOpen ? "is-menu-open" : ""}`}>
        <a className="brand" href="/" aria-label="LeanBox home">
          <BrandMark />
          <span>LEANBOX<small>@leanbox.meal</small></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navLinks.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="city-pill" href="/delivery" aria-label="Check Guwahati delivery zones">
            <span /> Guwahati
          </a>
          {user ? (
            <>
              <a className="button button-outline button-small account-link" href="/dashboard">My box</a>
              <button className="button button-outline button-small logout-button" onClick={logOut}>Log out</button>
            </>
          ) : (
            <a className="header-login" href="/login">Log in</a>
          )}
          <a className="button button-orange button-small header-cta" href="/signup">
            Start subscription <Arrow />
          </a>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-nav-drawer">
          <div className="mobile-drawer-inner">
            <p className="mobile-drawer-label">PRECISION NUTRITION · GUWAHATI</p>
            <nav className="mobile-nav-links" aria-label="Mobile navigation">
              {navLinks.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={pathname === item.href ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  <small>0{idx + 1}</small>
                  <span>{item.label}</span>
                  <Arrow />
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-actions">
              <a
                className="button button-orange mobile-drawer-cta"
                href="/signup"
                onClick={() => setMenuOpen(false)}
              >
                Start subscription <Arrow />
              </a>
              {user ? (
                <div className="mobile-auth-row">
                  <a className="button button-outline" href="/dashboard" onClick={() => setMenuOpen(false)}>
                    My box
                  </a>
                  <button type="button" className="button button-outline" onClick={logOut}>
                    Log out
                  </button>
                </div>
              ) : (
                <a className="button button-outline mobile-drawer-login" href="/login" onClick={() => setMenuOpen(false)}>
                  Member log in
                </a>
              )}
            </div>

            <div className="mobile-drawer-foot">
              <p>19, Satya Bora Road, Uzanbazar, Guwahati-781001</p>
              <a href="tel:+918812862976">+91 88128 62976</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <a className="brand" href="/">
            <BrandMark />
            <span>LEANBOX<small>@leanbox.meal</small></span>
          </a>
          <p>Precision nutrition meets<br />everyday discipline.</p>
        </div>
        <div className="footer-column">
          <span>EXPLORE</span>
          <a href="/menu">6-day wheel</a>
          <a href="/plans">Plans & model</a>
          <a href="/macro-ai">Macro AI</a>
          <a href="/delivery">Delivery zones</a>
          <a href="/contact">Contact us</a>
        </div>
        <div className="footer-column">
          <span>FIND US</span>
          <p>19, Satya Bora Road,<br />Uzanbazar, Guwahati-781001</p>
          <a href="tel:+918812862976">+91 88128 62976</a>
          <a href="https://instagram.com/leanbox.meal" target="_blank" rel="noreferrer">@leanbox.meal <Arrow diagonal /></a>
        </div>
        <div className="footer-callout">
          <span>GOOD FOOD. LESS FRICTION.</span>
          <a href="#">BACK TO TOP <Arrow diagonal /></a>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        <span>© {new Date().getFullYear()} LEANBOX · GUWAHATI, ASSAM</span>
        <span>MENU, NUTRITION & DELIVERY DETAILS SHOWN ARE SAMPLE PREVIEWS</span>
      </div>
    </footer>
  );
}
