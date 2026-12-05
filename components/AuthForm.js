"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { startDemoSession } from "../lib/demo-auth";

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
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow"><span className="eyebrow-line" /> LEANBOX MEMBER ACCESS</p>
        <h1>{isSignup ? <>Start your<br /><em>LeanBox routine.</em></> : <>Good to<br /><em>see you.</em></>}</h1>
        <p className="auth-intro">{isSignup ? "Create a demo profile to preview your member dashboard." : "Sign in to preview your LeanBox dashboard."}</p>
        <form className="auth-form" onSubmit={submit}>
          {isSignup && <label className="form-label">YOUR NAME<input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" /></label>}
          <label className="form-label">EMAIL ADDRESS<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <label className="form-label">PASSWORD<input required type="password" autoComplete={isSignup ? "new-password" : "current-password"} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
          {isSignup && <label className="form-label">CONFIRM PASSWORD<input required type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your password" /></label>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="button button-orange auth-submit" type="submit">{isSignup ? "Create demo account" : "Log in to demo"}<span aria-hidden="true">→</span></button>
        </form>
        <p className="auth-switch">{isSignup ? "Already have a demo profile?" : "New to LeanBox?"} <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Create an account"}</Link></p>
        <aside className="demo-auth-note">
          <strong>Prototype sign-in only</strong>
          <p>There’s no live account service. Passwords are checked for form flow only, never stored or sent; any valid email and password can create a temporary session in this browser tab.</p>
        </aside>
      </section>
      <aside className="auth-aside">
        <span>LEANBOX / MEMBER PREVIEW</span>
        <strong>Your meals.<br />Your pace.</strong>
        <p>Explore your upcoming box, try a meal swap, or pause a sample delivery day.</p>
      </aside>
    </main>
  );
}
