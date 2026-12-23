"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BrandLogo from "./BrandLogo";

const TOPIC_LABELS: Record<string, string> = {
  "start-project": "Start a Project",
  "co-build": "Product / Technology Co-Build",
  "brand-design": "Brand & Design",
  consulting: "Consulting & Product Advisory",
  "private-portfolio": "Private Portfolio Access",
  general: "General Enquiry",
};

const TOPIC_ALIAS_MAP: Record<string, string> = {
  "start-project": "start-project",
  web: "start-project",
  wordpress: "start-project",
  websites: "start-project",
  "co-build": "co-build",
  partnership: "co-build",
  partnerships: "co-build",
  software: "co-build",
  "digital-products": "co-build",
  "brand-design": "brand-design",
  branding: "brand-design",
  design: "brand-design",
  consulting: "consulting",
  discovery: "consulting",
  qa: "consulting",
  "private-portfolio": "private-portfolio",
  private: "private-portfolio",
  general: "general",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "fallback" | null;
    text?: string;
    mailtoUrl?: string;
  }>({ type: null });

  useEffect(() => {
    const rawTopic = searchParams.get("topic");
    if (rawTopic) {
      const mapped = TOPIC_ALIAS_MAP[rawTopic] || rawTopic;
      if (TOPIC_LABELS[mapped]) {
        setTopic(mapped);
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedEmail || !topic || !trimmedMsg) {
      form.reportValidity();
      return;
    }

    const topicText = TOPIC_LABELS[topic] || "Project Enquiry";
    const subject = encodeURIComponent(`A+ Enquiry (${topicText}) | ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nReply Email: ${trimmedEmail}\nEnquiry Type: ${topicText}\n\n${trimmedMsg}`
    );
    const fallbackHref = `mailto:Aplusdigitalsolutions.tech@gmail.com?subject=${subject}&body=${body}`;

    setSubmitting(true);
    setStatus({ type: null });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service: topicText,
          message: trimmedMsg,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;

      if (res.ok && data?.ok) {
        setStatus({
          type: "success",
          text: `Thank you, ${trimmedName}. Your enquiry has been sent. Our team will reply shortly.`,
        });
        setName("");
        setEmail("");
        setTopic("");
        setMessage("");
      } else {
        setStatus({ type: "fallback", mailtoUrl: fallbackHref });
      }
    } catch {
      setStatus({ type: "fallback", mailtoUrl: fallbackHref });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="contactForm" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="c-name">Your Name</label>
          <input
            id="c-name"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="c-email">Email Address</label>
          <input
            id="c-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="c-topic">What are you looking to do?</label>
        <select
          id="c-topic"
          name="topic"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="start-project">Start a Project</option>
          <option value="co-build">Product / Technology Co-Build</option>
          <option value="brand-design">Brand &amp; Design</option>
          <option value="consulting">Consulting &amp; Product Advisory</option>
          <option value="private-portfolio">Private Portfolio Access</option>
          <option value="general">General Enquiry</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="c-msg">Tell us about your project</label>
        <textarea
          id="c-msg"
          name="message"
          rows={4}
          placeholder="A few words about what you’re looking to build…"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="btn-pill-dark"
        disabled={submitting}
        aria-busy={submitting ? "true" : undefined}
        style={{ width: "100%", justifyContent: "center" }}
      >
        {submitting ? "Sending Enquiry…" : "Send Your Enquiry →"}
      </button>

      {status.type === "success" && (
        <div className="form-success" id="c-success" role="status" aria-live="polite">
          ✓ {status.text}
        </div>
      )}

      {status.type === "fallback" && status.mailtoUrl && (
        <div className="form-success" id="c-success" role="status" aria-live="polite">
          We couldn&apos;t send automatically right now.{" "}
          <a
            href={status.mailtoUrl}
            style={{ color: "#091A14", fontWeight: 700, textDecoration: "underline" }}
          >
            Open in email app →
          </a>{" "}
          (Aplusdigitalsolutions.tech@gmail.com)
        </div>
      )}
    </form>
  );
}

export default function HomeContactBand() {
  return (
    <section className="conversation-band" id="contact">
      <div className="container-wide">
        <div className="conversation-card">
          <div className="contact-grid">
            <div className="contact-left">
              <div className="eyebrow-dark" style={{ color: "#9BB0A8" }}>
                <BrandLogo mode="light" variant="mark" className="h-3 w-auto" />
                <span>Start a Conversation</span>
              </div>
              <h2>Bring the vision. We shape the brand and build.</h2>
              <p>
                Tell us what you’re looking to build. Our team will take it from there.
              </p>
              <div className="response-promise">
                <span>●</span>
                <span>Direct response from our studio leads</span>
              </div>

              <div className="direct-channels">
                <a
                  href="mailto:Aplusdigitalsolutions.tech@gmail.com"
                  className="channel-row-dark"
                >
                  <strong>Aplusdigitalsolutions.tech@gmail.com</strong>
                  <span>Email Directly →</span>
                </a>
                <a
                  href="https://wa.me/2347039034353"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row-dark"
                >
                  <strong>+234 703 903 4353</strong>
                  <span>WhatsApp →</span>
                </a>
              </div>
            </div>

            <div className="contact-form-card">
              <Suspense fallback={null}>
                <ContactFormInner />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
