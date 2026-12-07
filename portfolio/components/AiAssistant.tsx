"use client";

import { useEffect, useRef, useState } from "react";
import Robot from "./Robot";
import RobotStage from "./RobotStage";
import { chatQA, site } from "@/data/site";

type Msg = { from: "bot" | "user"; text: string };

const WELCOME = `Welcome to Khaled's portfolio! I'm **Khaled PA**, your personal AI assistant. 👋

I'll guide you through everything this site has to offer:
• 🔍 **Explore projects** – See Khaled's work and case studies
• 💼 **Review skills** – Soft, core, and hard HR skills
• 📚 **Learn about experience** – From MBA to talent specialization
• 🤖 **Ask me anything** – Get answers about the portfolio, tools, or recruitment

Feel free to type a question or pick one below to get started!`;

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<number>>(new Set());
  const [userText, setUserText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const botSay = (text: string) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setTyping(false);
    }, 700);
  };

  const ask = (index: number) => {
    const qa = chatQA[index];
    if (!qa || asked.has(index)) return;
    setAsked((prev) => new Set(prev).add(index));
    setMessages((prev) => [...prev, { from: "user", text: qa.q }]);
    botSay(qa.a);
  };

  const submitFreeText = () => {
    const text = userText.trim();
    if (!text) return;
    setUserText("");
    setMessages((prev) => [...prev, { from: "user", text }]);
    const match = chatQA.find((qa) => text.toLowerCase().includes(qa.q.toLowerCase().split(" ")[0]));
    botSay(
      match
        ? match.a
        : `Good question! I'm a simple demo assistant. Try one of the quick questions below, or email ${site.email} directly.`
    );
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="ai-widget">
      <div className={`ai-chat ${open ? "open" : ""}`} role="dialog" aria-label="AI assistant chat" aria-hidden={!open}>
        <div className="ai-header">
          <div className="ai-header-info">
            <div className="ai-avatar">
              <Robot />
            </div>
            <div>
              <p className="ai-name">Khaled PA</p>
              <p className="ai-status">Online · AI Assistant</p>
            </div>
          </div>
          <button className="ai-close" onClick={() => setOpen(false)} aria-label="Close chat">
            ✕
          </button>
        </div>

        <div className="ai-messages" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="ai-msg bot">{WELCOME}</div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.from}`}>
                {m.text}
              </div>
            ))
          )}
          {typing ? (
            <div className="ai-msg bot">
              <span className="ai-typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          ) : null}
        </div>

        <div className="ai-questions">
          {chatQA.map((qa, i) => (
            <button key={qa.q} className="ai-q-btn" disabled={asked.has(i)} onClick={() => ask(i)}>
              {qa.q}
            </button>
          ))}
        </div>

        <div className="ai-input-row">
          <input
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submitFreeText()}
            placeholder="Ask me anything…"
            className="ai-input"
            aria-label="Type a question"
          />
          <button onClick={submitFreeText} className="ai-send" aria-label="Send message">
            ➤
          </button>
        </div>
      </div>

      <RobotStage open={open} onToggle={() => setOpen((v) => !v)} />
    </div>
  );
}
