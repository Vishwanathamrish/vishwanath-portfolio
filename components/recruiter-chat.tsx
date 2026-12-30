"use client";

import dynamic from "next/dynamic";

import { useState } from "react";

const RecruiterChatPanel = dynamic(() => import("@/components/recruiter-chat-panel"), {
  loading: () => <div className="recruiter-chat-loading" role="status">Opening assistant…</div>
});

export function RecruiterChat() {
  const [open, setOpen] = useState(false);
  return (
    <div className="recruiter-chat-shell">
      {open ? <RecruiterChatPanel onClose={() => setOpen(false)} /> : null}
      <button
        type="button"
        className="recruiter-chat-launcher"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="recruiter-chat-panel"
        aria-label={open ? "Close portfolio assistant" : "Ask about Vishwanath"}          title={open ? "Close" : "Ask about Vishwanath"}
      >
        <svg aria-hidden="true" className="chat-robot" viewBox="0 0 96 112" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="chatRobotBody" x1="28" y1="58" x2="68" y2="92" gradientUnits="userSpaceOnUse"><stop stopColor="#2563eb" /><stop offset="1" stopColor="#06b6d4" /></linearGradient></defs><circle cx="48" cy="7" r="5" fill="#22d3ee" stroke="#2563eb" strokeWidth="2.5" /><path d="M48 12v7" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" /><rect x="13" y="32" width="9" height="18" rx="4.5" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" /><rect x="74" y="32" width="9" height="18" rx="4.5" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" /><rect x="21" y="19" width="54" height="40" rx="15" fill="#eff6ff" stroke="#2563eb" strokeWidth="3" /><rect x="29" y="27" width="38" height="23" rx="11" fill="#0b1e3a" /><circle cx="41" cy="37" r="3.6" fill="#22d3ee" /><circle cx="55" cy="37" r="3.6" fill="#22d3ee" /><path d="M42 45c2 2 10 2 12 0" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" /><path d="M31 68c-7 2-11 8-12 15" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" /><path d="M65 68c7 2 11 8 12 15" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" /><rect x="29" y="61" width="38" height="31" rx="11" fill="url(#chatRobotBody)" stroke="#1d4ed8" strokeWidth="2.5" /><circle cx="48" cy="75" r="7" fill="#ecfeff" /><circle cx="48" cy="75" r="3.4" fill="#06b6d4" /><path d="M40 84h16" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round" /><path d="M40 92v9M56 92v9" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" /><ellipse cx="38" cy="105" rx="9" ry="4.5" fill="#0b1e3a" /><ellipse cx="58" cy="105" rx="9" ry="4.5" fill="#0b1e3a" /></svg>
        <span aria-hidden="true" className="chat-robot-label">{open ? "Close" : "Ask about Vishwanath"}</span>
      </button>
    </div>
  );
}
