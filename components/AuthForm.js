"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { startDemoSession } from "../lib/demo-auth";
import { Arrow } from "./Icons";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (isSignup && password !== confirmPassword) {
      setError("Those passwords don’t match. Please check and try again.");
      return;
    }

    startDemoSession({
      name: isSignup ? name.trim() : email.split("@")[0],
      email: email.trim().toLowerCase(),
    });
    router.push("/dashboard");
  }

  return (
    <main className="auth-fullscreen">
      <section className="auth-panel-left">
        <div className="auth-panel-inner">
          <p className="eyebrow">
            <span className="eyebrow-line" /> LEANBOX MEMBER ACCESS
          </p>
          <h1>
            {isSignup ? (
              <>
                Start your<br />
                <em>LeanBox routine.</em>
              </>
            ) : (
              <>
                Good to<br />
                <em>see you.</em>
              </>
            )}
          </h1>
          <p className="auth-intro">
            {isSignup
              ? "Set up your profile to access your 6-day meal wheel and delivery schedule."
              : "Sign in to manage your upcoming boxes, meal swaps, and delivery notes."}
          </p>

          <form className="auth-form" onSubmit={submit}>
            {isSignup && (
              <label className="form-label">
                YOUR NAME
                <input
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Full name"
                />
              </label>
            )}
            <label className="form-label">
              EMAIL ADDRESS
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label className="form-label">
              PASSWORD
              <input
                required
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
              />
            </label>
            {isSignup && (
              <label className="form-label">
                CONFIRM PASSWORD
                <input
                  required
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Re-enter your password"
                />
              </label>
            )}
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            <div className="auth-btn-row">
              <button className="button button-orange auth-submit" type="submit">
                {isSignup ? "Create account" : "Log in"} <Arrow />
              </button>
              <Link className="button button-dark" href={isSignup ? "/login" : "/signup"}>
                {isSignup ? "Log in" : "Sign up"}
              </Link>
            </div>
          </form>
        </div>
      </section>

      <aside className="auth-panel-right">
        <div className="auth-right-content">
          <span>LEANBOX · GUWAHATI</span>
          <strong>
            Your meals.<br />
            <em>Your pace.</em>
          </strong>
          <p>
            Manage your weekly 3+1 meal rhythm, swap chef specials, or pause a delivery day in seconds.
          </p>
          <div className="auth-metrics">
            <div>
              <strong>6 DAYS</strong>
              <span>Flavor wheel</span>
            </div>
            <div>
              <strong>48G+</strong>
              <span>Protein focus</span>
            </div>
            <div>
              <strong>ZERO</strong>
              <span>Prep friction</span>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}
