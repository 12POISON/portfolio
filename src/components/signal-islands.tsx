"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { OWNER } from "@/lib/content";

// SIGNAL islands: Framer Motion territory (copy state, composer).
// GSAP never touches these nodes (ownership rule).

export function EmailCopy() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked, the mailto link still works */
    }
  };

  return (
    <div className="email-copy">
      <a className="email-link" data-hover href={`mailto:${OWNER.email}`}>
        {OWNER.email}
      </a>
      <motion.button
        type="button"
        className="email-btn"
        data-hover
        onClick={copy}
        whileTap={{ scale: 0.96 }}
        aria-live="polite"
      >
        {copied ? "Copied" : "Copy email"}
      </motion.button>
    </div>
  );
}

export function MailTo() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const href = `mailto:${OWNER.email}?subject=${encodeURIComponent(subject || "Signal from the Late Edition")}&body=${encodeURIComponent(body)}`;

  return (
    <form className="mailto" onSubmit={(e) => e.preventDefault()}>
      <label className="mailto-label" htmlFor="mailto-subject">
        Subject
      </label>
      <input
        id="mailto-subject"
        className="mailto-input"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Internship, build or question"
        maxLength={120}
      />
      <label className="mailto-label" htmlFor="mailto-body">
        Message
      </label>
      <textarea
        id="mailto-body"
        className="mailto-input"
        rows={4}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="No backend here. This opens your mail client with the message filled in."
        maxLength={2000}
      />
      <motion.a
        className="mailto-send"
        data-hover
        href={href}
        whileTap={{ scale: 0.97 }}
        aria-label="open email composer"
      >
        Compose email
      </motion.a>
    </form>
  );
}
