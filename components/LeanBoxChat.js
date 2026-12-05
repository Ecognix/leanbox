"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, CheckIcon } from "./Icons";

const SESSIONS_KEY = "leanbox-ai-sessions-v1";
const uid = () => Math.random().toString(36).slice(2, 10);
const makeSession = () => ({ id: uid(), title: "New chat", updatedAt: Date.now(), messages: [] });
const getTitle = (messages) => messages.find((m) => m.role === "user")?.content?.trim().slice(0, 48) || "New chat";

const SUGGESTIONS = [
  { t: "Best plan for fat loss", p: "Which LeanBox track and calorie range is best for fat loss?" },
  { t: "Muscle gain macros", p: "What are the calories and protein in the Lean Bulk track?" },
  { t: "How the 6-day wheel works", p: "Explain how the 3+1 menu and 6-day flavor wheel work." },
  { t: "Guwahati delivery zones", p: "Which areas in Guwahati do you deliver to, and what are the time windows?" },
  { t: "Weekly vs monthly pricing", p: "Compare Weekly, Bi-weekly, and Monthly meal pricing." },
  { t: "Swapping & pausing meals", p: "How do I swap a dish or pause a delivery day?" },
];

function renderFormattedText(text) {
  const paragraphs = text.split(/\n{2,}/);
  return paragraphs.map((block, i) => {
    const lines = block.split("\n").filter(Boolean);
    if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
      return (
        <ul key={i} className="lbc-list">
          {lines.map((l, j) => (
            <li key={j}>{renderInlineBold(l.replace(/^[-*]\s+/, ""))}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="lbc-p">
        {lines.map((l, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {renderInlineBold(l)}
          </span>
        ))}
      </p>
    );
  });
}

function renderInlineBold(line) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={idx}>{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
}

export default function LeanBoxChat({ onClose = null }) {
  const [sessions, setSessions] = useState([makeSession()]);
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SESSIONS_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        setSessions(saved);
        setActiveId(saved[0].id);
        return;
      }
    } catch {}
    setActiveId((prev) => prev || sessions[0]?.id);
  }, []);

  useEffect(() => {
    if (!activeId && sessions[0]) setActiveId(sessions[0].id);
  }, [activeId, sessions]);

  useEffect(() => {
    try {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions.slice(0, 20)));
    } catch {}
  }, [sessions]);

  const current = sessions.find((s) => s.id === activeId) || sessions[0];
  const messages = current?.messages || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, busy]);

  const startNewChat = useCallback(() => {
    const fresh = makeSession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setHistoryOpen(false);
    inputRef.current?.focus();
  }, []);

  const sendMessage = useCallback(
    async (overrideText) => {
      const text = (overrideText ?? input).trim();
      if (!text || busy || !current) return;

      const userMsg = { id: uid(), role: "user", content: text };
      const nextMessages = [...messages, userMsg];
      setSessions((prev) =>
        prev.map((s) =>
          s.id === current.id
            ? { ...s, title: getTitle(nextMessages), updatedAt: Date.now(), messages: nextMessages }
            : s
        )
      );
      if (!overrideText) setInput("");
      setBusy(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const answerText = res.ok ? await res.text() : "Could not reach LeanBox AI right now. Please try again.";
        const botMsg = { id: uid(), role: "assistant", content: answerText };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === current.id
              ? { ...s, updatedAt: Date.now(), messages: [...nextMessages, botMsg] }
              : s
          )
        );
      } catch {
        const botMsg = {
          id: uid(),
          role: "assistant",
          content: "Network error reaching LeanBox AI. Please check your connection and try again.",
        };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === current.id
              ? { ...s, updatedAt: Date.now(), messages: [...nextMessages, botMsg] }
              : s
          )
        );
      } finally {
        setBusy(false);
      }
    },
    [busy, current, input, messages]
  );

  function copyMessage(id, content) {
    navigator.clipboard?.writeText(content).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    });
  }

  return (
    <div className={`lbc-root ${onClose ? "lbc-overlay" : ""}`}>
      <div className="lbc-topbar">
        <div className="lbc-brand">
          <span className="brand-mark" aria-hidden="true">L</span>
          <div>
            <strong>LEANBOX AI</strong>
            <span>Macro &amp; Meal Assistant · Guwahati</span>
          </div>
        </div>
        <div className="lbc-top-actions">
          <button type="button" className="lbc-icon-btn" onClick={() => setHistoryOpen(!historyOpen)}>
            History ({sessions.length})
          </button>
          <button type="button" className="lbc-icon-btn" onClick={startNewChat}>
            + New chat
          </button>
          {onClose && (
            <button type="button" className="lbc-close-btn" onClick={onClose} aria-label="Close AI chat">
              ×
            </button>
          )}
        </div>
      </div>

      {historyOpen && (
        <div className="lbc-history-drawer">
          <div className="lbc-history-head">
            <strong>Recent chats</strong>
            <button type="button" onClick={() => setHistoryOpen(false)}>×</button>
          </div>
          <div className="lbc-history-list">
            {sessions.map((s) => (
              <button
                key={s.id}
                type="button"
                className={s.id === current?.id ? "active" : ""}
                onClick={() => {
                  setActiveId(s.id);
                  setHistoryOpen(false);
                }}
              >
                <strong>{s.title}</strong>
                <span>{s.messages.length} messages</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="lbc-scroll" ref={scrollRef}>
        <div className="lbc-col">
          {messages.length === 0 ? (
            <div className="lbc-empty">
              <span className="lbc-badge">LEANBOX AI · TORQE ENGINE</span>
              <h1>Ask anything about<br /><em>your macros &amp; meals.</em></h1>
              <p>
                Get instant guidance on Cut, Recomp, or Bulk tracks, the 6-day menu wheel, or Guwahati delivery windows.
              </p>
              <div className="lbc-sug-grid">
                {SUGGESTIONS.map((item) => (
                  <button key={item.t} type="button" onClick={() => sendMessage(item.p)}>
                    <span>{item.t}</span>
                    <Arrow diagonal />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="lbc-msg-user">
                  {msg.content}
                </div>
              ) : (
                <div key={msg.id} className="lbc-msg-bot">
                  <span className="brand-mark lbc-bot-mark" aria-hidden="true">L</span>
                  <div className="lbc-bot-body">
                    <div className="lbc-bot-content">{renderFormattedText(msg.content)}</div>
                    <div className="lbc-bot-actions">
                      <button type="button" onClick={() => copyMessage(msg.id, msg.content)}>
                        {copiedId === msg.id ? <><CheckIcon /> Copied</> : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>
              )
            )
          )}

          {busy && (
            <div className="lbc-msg-bot">
              <span className="brand-mark lbc-bot-mark" aria-hidden="true">L</span>
              <div className="lbc-dots" aria-label="Thinking">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>
      </div>

      <form
        className="lbc-composer"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <div className="lbc-composer-inner">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask LeanBox AI about macros, menu, plans, or Guwahati delivery..."
            aria-label="Message LeanBox AI"
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
            <Arrow />
          </button>
        </div>
      </form>
    </div>
  );
}
