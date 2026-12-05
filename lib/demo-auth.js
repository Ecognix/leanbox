const SESSION_KEY = "leanbox-demo-session";

export function getDemoSession() {
  const rawSession = window.sessionStorage.getItem(SESSION_KEY);
  return rawSession ? JSON.parse(rawSession) : null;
}

export function startDemoSession({ name, email }) {
  const session = { name, email };
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function endDemoSession() {
  window.sessionStorage.removeItem(SESSION_KEY);
}
