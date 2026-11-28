"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import avatarImage from "@/assets/avatar.png";

type Message = { role: "user" | "assistant"; content: string };

const openingMessage = "Hey, ask me anything — I’m open to freelance opportunities.";

function MessageContent({ content }: { content: string }) {
  const parts = content.split(/(https?:\\?\/\/[^\s]+)/g);
  return <>{parts.map((part, index) => {
    const match = part.match(/^https?:\\?\/\//);
    if (!match) return <span key={index}>{part}</span>;
    const href = part.replaceAll("\\", "");
    return <a key={index} href={href} target="_blank" rel="noreferrer">{href}</a>;
  })}</>;
}

export function AvatarAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: openingMessage }]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const playVoice = async (audioBase64?: string) => {
    if (!audioBase64) return;
    audioRef.current?.pause();
    const audio = new Audio(`data:audio/wav;base64,${audioBase64}`);
    audioRef.current = audio;
    setSpeaking(true);
    audio.onended = () => setSpeaking(false);
    audio.onerror = () => setSpeaking(false);
    await audio.play().catch(() => setSpeaking(false));
  };

  const ask = async (event: FormEvent) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    setInput("");
    setMessages((current) => [...current, { role: "user", content: question }]);
    setLoading(true);
    try {
      const response = await fetch("/api/avatar/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const raw = await response.text();
      let data: { answer?: string; audio?: string; error?: string } = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error("The assistant is temporarily unavailable. Please try again in a moment.");
      }
      if (!response.ok) throw new Error(data.error || "Unable to answer right now.");
      const answer = data.answer || "The assistant is temporarily unavailable. Please try again in a moment.";
      setMessages((current) => [...current, { role: "assistant", content: answer }]);
      await playVoice(data.audio);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", content: error instanceof Error ? error.message : "I’m offline right now — hit me on X." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return <div className="avatar-launcher-wrap"><span className="avatar-launcher-hint">ASK ATHARV</span><button className="avatar-launcher" onClick={() => setOpen(true)} aria-label="Open Atharv assistant"><Image src={avatarImage} alt="Atharv" width={76} height={76} /></button></div>;
  }

  return <aside className={`avatar-assistant glass ${speaking ? "is-speaking" : ""}`} aria-label="Ask Atharv">
    <div className="avatar-assistant-head">
      <div className="avatar-portrait"><Image src={avatarImage} alt="Atharv avatar" width={64} height={64} priority /></div>
      <div><p className="mono accent">ATHARV // ONLINE</p><p className="avatar-status">{speaking ? "Speaking..." : loading ? "Thinking..." : "Ask me anything"}</p></div>
      <button className="avatar-close" onClick={() => setOpen(false)} aria-label="Minimize assistant">×</button>
    </div>
    <div className="avatar-messages">
      {messages.map((message, index) => <div className={`avatar-message ${message.role}`} key={`${message.role}-${index}`}><MessageContent content={message.content} /></div>)}
      {loading && <div className="avatar-message assistant">...</div>}
    </div>
    <form className="avatar-form" onSubmit={ask}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about my work..." aria-label="Ask Atharv a question" /><button type="submit" disabled={loading || !input.trim()}>SEND</button></form>
  </aside>;
}
