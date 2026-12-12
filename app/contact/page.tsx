"use client";

import { Suspense, useEffect, useRef, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubpageReturn from "@/components/SubpageReturn";
import "./contact.css";

/* --- CONTACT CONFIGURATION (SINGLE SOURCE OF TRUTH) --- */
const CONTACT_CONFIG = {
  email: "Aplusdigitalsolutions.tech@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/Aplusdigitalsolutions.tech@gmail.com",
  // DEMO PLACEHOLDER ONLY — Replace with verified A+ phone number and set isPhoneDemoPlaceholder: false before launch
  phoneDisplay: "+234 800 000 0000",
  phoneTelHref: "tel:+2348000000000",
  phoneWhatsAppHref: "https://wa.me/2348000000000",
  isPhoneDemoPlaceholder: true,
};

const TOPIC_OPTIONS = [
  { value: "brand-graphic-design", label: "Brand & Graphic Design" },
  { value: "ui-ux-design", label: "UI/UX & Product Design" },
  { value: "website-development", label: "Website Development" },
  { value: "wordpress-studio", label: "WordPress Studio" },
  { value: "web-mobile-apps", label: "Web & Mobile Applications" },
  { value: "saas-custom-software", label: "SaaS & Custom Software" },
  { value: "consulting-qa", label: "Consulting & QA" },
  { value: "not-sure-yet", label: "Not Sure Yet" },
];

const TOPIC_ALIAS_MAP: Record<string, string> = {
  "brand-graphic-design": "brand-graphic-design",
  branding: "brand-graphic-design",
  "brand-design": "brand-graphic-design",
  "ui-ux-design": "ui-ux-design",
  design: "ui-ux-design",
  "website-development": "website-development",
  web: "website-development",
  websites: "website-development",
  "start-project": "website-development",
  "wordpress-studio": "wordpress-studio",
  wordpress: "wordpress-studio",
  "web-mobile-apps": "web-mobile-apps",
  "saas-custom-software": "saas-custom-software",
  software: "saas-custom-software",
  "co-build": "saas-custom-software",
  partnership: "saas-custom-software",
  partnerships: "saas-custom-software",
  "digital-products": "saas-custom-software",
  "consulting-qa": "consulting-qa",
  consulting: "consulting-qa",
  discovery: "consulting-qa",
  qa: "consulting-qa",
  "not-sure-yet": "not-sure-yet",
  general: "not-sure-yet",
  private: "not-sure-yet",
  "private-portfolio": "not-sure-yet",
};

function ContactFormContent() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: boolean;
    email?: boolean;
    topic?: boolean;
    msg?: boolean;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | null;
    text?: string;
    mailtoHref?: string;
  }>({ type: null });
  const [demoNotice, setDemoNotice] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const rawTopic = searchParams.get("topic");
    if (rawTopic) {
      const mapped = TOPIC_ALIAS_MAP[rawTopic] || rawTopic;
      if (TOPIC_OPTIONS.some((opt) => opt.value === mapped)) {
        setTopic(mapped);
      }
    }
  }, [searchParams]);

  const handleDemoPhoneClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    channel: "call" | "whatsapp"
  ) => {
    if (!CONTACT_CONFIG.isPhoneDemoPlaceholder) return;
    e.preventDefault();
    const label = channel === "whatsapp" ? "WhatsApp" : "Call";
    setDemoNotice(
      `${label} link is inactive while ${CONTACT_CONFIG.phoneDisplay} is a demo placeholder. Please use the enquiry form above or email ${CONTACT_CONFIG.email}.`
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    const nextErrors = {
      name: !cleanName,
      email: !cleanEmail || !emailValid,
      topic: !topic,
      msg: !cleanMsg,
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.topic || nextErrors.msg) {
      setFeedback({
        type: "error",
        text: "Please complete all required fields highlighted above before sending.",
      });
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.topic) topicRef.current?.focus();
      else if (nextErrors.msg) msgRef.current?.focus();
      return;
    }

    const topicText =
      TOPIC_OPTIONS.find((opt) => opt.value === topic)?.label || topic;
    const subject = `A+ Enquiry (${topicText}) | ${cleanName}`;
    const mailtoFallback = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\nService: ${topicText}\n\n${cleanMsg}`
    )}`;

    setSubmitting(true);
    setFeedback({ type: null });

    const controller =
      typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller
      ? setTimeout(() => controller.abort(), 8000)
      : null;

    try {
      const res = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: "POST",
        signal: controller ? controller.signal : undefined,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          service: topicText,
          message: cleanMsg,
          _subject: subject,
          _template: "table",
          _captcha: "false",
        }),
      });

      let data: { success?: boolean | string; message?: string } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok && data && (data.success === true || data.success === "true")) {
        setFeedback({
          type: "success",
          text: `Thank you, ${cleanName}. Your enquiry has been sent to ${CONTACT_CONFIG.email}. Our team will reply shortly.`,
        });
        setName("");
        setEmail("");
        setTopic("");
        setMessage("");
      } else {
        const reason = data?.message ? ` (${data.message})` : "";
        throw new Error(`Delivery endpoint returned status ${res.status}${reason}`);
      }
    } catch {
      setFeedback({
        type: "error",
        mailtoHref: mailtoFallback,
      });
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-alabaster-hero">
      <div className="container-wide">
        <SubpageReturn theme="light" />

        <div className="contact-hero-head">
          <div className="eyebrow-dark">
            <svg
              viewBox="0 0 100 84"
              style={{ height: "12px", width: "auto", display: "block", flexShrink: 0 }}
              aria-hidden="true"
            >
              <path
                d="M 10 76 L 42 8 L 74 76"
                fill="none"
                stroke="#091A14"
                strokeWidth={3.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="24"
                y1="48"
                x2="92"
                y2="48"
                stroke="#091A14"
                strokeWidth={3.8}
                strokeLinecap="round"
              />
              <line
                x1="78"
                y1="34"
                x2="78"
                y2="62"
                stroke="#091A14"
                strokeWidth={3.8}
                strokeLinecap="round"
              />
            </svg>
            <span>A+ DIGITAL SOLUTIONS · LET’S TALK</span>
          </div>
          <h1>Have something in mind?</h1>
          <p>Tell us a little about it. We’ll take it from there.</p>
        </div>

        <div className="contact-two-col-grid">
          {/* LEFT COLUMN (~60%): ENQUIRY FORM */}
          <div className="contact-form-card" id="contact-form">
            <form id="contactForm" noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="c-name">Your Name</label>
                  <input
                    ref={nameRef}
                    id="c-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                    value={name}
                    aria-invalid={errors.name ? "true" : "false"}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: false }));
                    }}
                    required
                  />
                  <span
                    className={`field-error-text${errors.name ? " visible" : ""}`}
                    id="err-name"
                  >
                    Please enter your name.
                  </span>
                </div>
                <div className="form-field">
                  <label htmlFor="c-email">Email Address</label>
                  <input
                    ref={emailRef}
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    value={email}
                    aria-invalid={errors.email ? "true" : "false"}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: false }));
                    }}
                    required
                  />
                  <span
                    className={`field-error-text${errors.email ? " visible" : ""}`}
                    id="err-email"
                  >
                    Please enter a valid email address.
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="c-topic">What Do You Need Help With?</label>
                <select
                  ref={topicRef}
                  id="c-topic"
                  name="service"
                  value={topic}
                  aria-invalid={errors.topic ? "true" : "false"}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    if (errors.topic) setErrors((p) => ({ ...p, topic: false }));
                  }}
                  required
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {TOPIC_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <span
                  className={`field-error-text${errors.topic ? " visible" : ""}`}
                  id="err-topic"
                >
                  Please select what you need help with.
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="c-msg">Tell Us About Your Project</label>
                <textarea
                  ref={msgRef}
                  id="c-msg"
                  name="message"
                  rows={4}
                  placeholder="A few words about what you’re looking to build…"
                  value={message}
                  aria-invalid={errors.msg ? "true" : "false"}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.msg) setErrors((p) => ({ ...p, msg: false }));
                  }}
                  required
                />
                <span
                  className={`field-error-text${errors.msg ? " visible" : ""}`}
                  id="err-msg"
                >
                  Please tell us a little about your project.
                </span>
              </div>

              <button
                type="submit"
                id="c-submit"
                className="btn-pill-dark form-submit-btn"
                disabled={submitting}
                aria-busy={submitting ? "true" : undefined}
              >
                {submitting ? "Sending Enquiry…" : "Send Your Enquiry →"}
              </button>

              <div
                className={`form-feedback${
                  feedback.type === "success"
                    ? " is-success"
                    : feedback.type === "error"
                    ? " is-error"
                    : ""
                }`}
                id="c-feedback"
                role="status"
                aria-live="polite"
              >
                {feedback.text}
                {feedback.mailtoHref && (
                  <>
                    We couldn’t send your enquiry automatically right now.{" "}
                    <a href={feedback.mailtoHref}>
                      Send directly via your email app →
                    </a>{" "}
                    or write to{" "}
                    <a href={`mailto:${CONTACT_CONFIG.email}`}>
                      {CONTACT_CONFIG.email}
                    </a>
                    .
                  </>
                )}
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN (~40%): DIRECT CONTACT OPTIONS */}
          <aside
            className="direct-contact-card"
            aria-label="Direct contact options"
          >
            <h2 className="direct-contact-heading">
              Prefer to reach us directly?
            </h2>

            <div className="direct-contact-stack">
              <div className="direct-method-box">
                <div>
                  <div className="direct-method-top">
                    <span className="direct-method-label">Email</span>
                  </div>
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="direct-method-value"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </div>
                <div className="direct-action-row">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="direct-action-link"
                  >
                    Send Email →
                  </a>
                </div>
              </div>

              {/* DEMO PLACEHOLDER PHONE: Replace +234 800 000 0000 and set CONTACT_CONFIG.isPhoneDemoPlaceholder = false before launch */}
              <div className="direct-method-box" data-demo-placeholder="true">
                <div>
                  <div className="direct-method-top">
                    <span className="direct-method-label">
                      Call or WhatsApp
                    </span>
                    <span className="demo-placeholder-tag">
                      Demo Placeholder
                    </span>
                  </div>
                  <span
                    className="direct-method-value"
                    id="direct-phone-display"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </span>
                  <p className="demo-phone-caption">
                    Placeholder number only — replace with verified A+ business number before launch.
                  </p>
                </div>
                <div className="direct-action-row">
                  <a
                    id="direct-call-link"
                    href={CONTACT_CONFIG.phoneTelHref}
                    data-placeholder-phone="true"
                    onClick={(e) => handleDemoPhoneClick(e, "call")}
                    className="direct-action-link"
                  >
                    Call
                  </a>
                  <a
                    id="direct-whatsapp-link"
                    href={CONTACT_CONFIG.phoneWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-placeholder-phone="true"
                    onClick={(e) => handleDemoPhoneClick(e, "whatsapp")}
                    className="direct-action-link"
                  >
                    WhatsApp
                  </a>
                </div>
                <div
                  className={`demo-phone-notice${demoNotice ? " visible" : ""}`}
                  id="demo-phone-notice"
                  role="status"
                  aria-live="polite"
                >
                  {demoNotice}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div id="top" className="contact-page">
      <Header />
      <Suspense fallback={null}>
        <ContactFormContent />
      </Suspense>
      <Footer />
    </div>
  );
}
