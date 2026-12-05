"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, CheckIcon, HistoryIcon, TrashIcon } from "./Icons";

const SESSIONS_KEY = "leanbox-ai-sessions-v2";
const uid = () => Math.random().toString(36).slice(2, 10);
const makeSession = () => ({ id: uid(), title: "New chat", updatedAt: Date.now(), messages: [] });
const getTitle = (messages) => messages.find((m) => m.role === "user")?.content?.trim().slice(0, 50) || "New chat";

const SUGGESTIONS = [
  { t: "Best plan for fat loss", p: "Which LeanBox track and calorie range is best for fat loss?" },
  { t: "Muscle gain macros", p: "What are the calories and protein in the Lean Bulk track?" },
  { t: "Veg & Non-Veg comfort swaps", p: "Tell me about the all-time comfort replacement meals for Veg and Non-Veg." },
  { t: "How the 6-day wheel works", p: "Explain how the 3+1 menu and 6-day flavor wheel work." },
  { t: "Guwahati delivery zones", p: "Which areas in Guwahati do you deliver to, and what are the time windows?" },
  { t: "Weekly vs monthly pricing", p: "Compare Weekly, Bi-weekly, and Monthly meal pricing." },
];

function formatTime(ts) {
  if (!ts) return "Just now";
  const d = new Date(ts);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function renderFormattedText(text) {
  const paragraphs = text.split(/\n{2,}/);
  return paragraphs.map((block, i) => {
    const lines = block.split("\n").filter(Boolean);
    if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
      return (
        <ul key={i}>
          {lines.map((l, j) => (
            <li key={j}>{renderInlineBold(l.replace(/^[-*]\s+/, ""))}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i}>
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
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions.slice(0, 25)));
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

  const deleteSession = useCallback(
    (id, e) => {
      e.stopPropagation();
      setSessions((prev) => {
        const filtered = prev.filter((s) => s.id !== id);
        if (!filtered.length) {
          const fresh = makeSession();
          setActiveId(fresh.id);
          return [fresh];
        }
        if (id === activeId) setActiveId(filtered[0].id);
        return filtered;
      });
    },
    [activeId]
  );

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
    <div className={`tc ${onClose ? "tc-overlay" : ""}`}>
      <div className="tc-widget-head">
        <span className="brand-mark" aria-hidden="true">L</span>
        <div>
          <h2>Diet Assistant AI</h2>
          <p>LeanBox Nutrition &amp; Guwahati Delivery Desk</p>
        </div>
        <div className="tc-widget-actions">
          <button
            type="button"
            className="tc-ibtn tc-history-btn"
            onClick={() => setHistoryOpen(!historyOpen)}
            aria-label="Toggle chat history"
            title="Chat history"
          >
            <HistoryIcon />
            <span>History</span>
          </button>
          <button
            type="button"
            className="tc-ibtn"
            onClick={startNewChat}
            aria-label="New chat"
            title="New chat"
          >
            <span>+</span>
          </button>
          {onClose && (
            <button
              type="button"
              className="tc-ibtn tc-close-btn"
              onClick={onClose}
              aria-label="Close Diet Assistant AI"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {historyOpen && (
        <div className="tc-history-backdrop" onClick={() => setHistoryOpen(false)}>
          <aside className="tc-history" onClick={(e) => e.stopPropagation()}>
            <div className="tc-history-title">
              <div>
                <h2>Chat History</h2>
                <p>{sessions.length} saved conversation{sessions.length > 1 ? "s" : ""}</p>
              </div>
              <button type="button" className="tc-ibtn" onClick={() => setHistoryOpen(false)} aria-label="Close history">
                ×
              </button>
            </div>

            <div className="tc-history-list">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  role="button"
                  tabIndex={0}
                  className={`tc-history-item ${s.id === current?.id ? "active" : ""}`}
                  onClick={() => {
                    setActiveId(s.id);
                    setHistoryOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setActiveId(s.id);
                      setHistoryOpen(false);
                    }
                  }}
                >
                  <div className="tc-history-item-top">
                    <strong>{s.title}</strong>
                    <button
                      type="button"
                      className="tc-history-del"
                      onClick={(e) => deleteSession(s.id, e)}
                      aria-label="Delete chat"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <span>{formatTime(s.updatedAt)} · {s.messages.length} msgs</span>
                </div>
              ))}
            </div>

            <button type="button" className="tc-history-new" onClick={startNewChat}>
              + Start new chat
            </button>
          </aside>
        </div>
      )}

      <div className="tc-scroll" ref={scrollRef}>
        <div className="tc-col">
          {messages.length === 0 ? (
            <div className="tc-empty">
              <span className="brand-mark tc-empty-mark" aria-hidden="true">L</span>
              <h1>What are your macro goals today?</h1>
              <p>
                Ask about Cut, Recomp, or Bulk tracks, Veg &amp; Non-Veg comfort swaps, or Guwahati delivery windows.
              </p>
              <div className="tc-sug">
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
                <div key={msg.id} className="tc-user">
                  {msg.content}
                </div>
              ) : (
                <div key={msg.id} className="tc-bot">
                  <span className="brand-mark tc-av" aria-hidden="true">L</span>
                  <div className="tc-body">
                    <div className="tc-md">{renderFormattedText(msg.content)}</div>
                    <div className="tc-actions">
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
            <div className="tc-bot">
              <span className="brand-mark tc-av" aria-hidden="true">L</span>
              <div className="tc-dots" aria-label="Thinking">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>
      </div>

      <form
        className="tc-composer"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <div className="tc-box">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Ask Diet Assistant AI about macros, menu, or Guwahati delivery..."
            aria-label="Ask Diet Assistant AI"
          />
          <button className="tc-send" type="submit" disabled={busy || !input.trim()} aria-label="Send message">
            <Arrow />
          </button>
        </div>
        <p className="tc-note">LeanBox Diet Assistant AI · Guwahati Nutrition Desk</p>
      </form>
    </div>
  );
}
