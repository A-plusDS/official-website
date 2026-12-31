"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const DISCIPLINES = [
  "Brand Strategy & Creative",
  "UI/UX & Product Design",
  "Frontend / Web Engineering",
  "Software & AI Systems",
  "Strategy & Consulting",
] as const;

type Discipline = (typeof DISCIPLINES)[number];

interface FieldErrors {
  name?: string;
  email?: string;
  discipline?: string;
  portfolioUrl?: string;
  note?: string;
}

const INPUT_CLASS =
  "mt-1.5 h-12 w-full rounded-xl border border-[#7F8681] bg-soft px-4 text-base text-pine shadow-none transition-colors placeholder:text-[#424845] focus-visible:border-fresh focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fresh aria-[invalid=true]:border-[#B91C1C] md:text-[0.95rem]";

const TEXTAREA_CLASS = `${INPUT_CLASS} h-auto min-h-32 resize-y py-3 leading-relaxed`;

function isValidPortfolioUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(
      /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    );
    return /\.[a-z\d-]{2,}$/i.test(parsed.hostname);
  } catch {
    return false;
  }
}

export default function CareersApplicationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [discipline, setDiscipline] = useState<Discipline>(DISCIPLINES[0]);
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedUrl = portfolioUrl.trim();
    const trimmedNote = note.trim();

    if (!trimmedName) {
      next.name = "Tell us your name.";
    } else if (trimmedName.length > 120) {
      next.name = "Keep your name under 120 characters.";
    }

    if (!trimmedEmail) {
      next.email = "Add an email address so we can reply.";
    } else if (trimmedEmail.length > 254) {
      next.email = "That email address is too long.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = "Check your email address. It should look like name@example.com.";
    }

    if (!DISCIPLINES.includes(discipline)) {
      next.discipline = "Choose your discipline.";
    }

    if (trimmedUrl.length > 500) {
      next.portfolioUrl = "That link is too long.";
    } else if (trimmedUrl && !isValidPortfolioUrl(trimmedUrl)) {
      next.portfolioUrl = "Check the link. It should look like https://example.com.";
    }

    if (trimmedNote.length < 10) {
      next.note = "Tell us a little more, in at least 10 characters.";
    } else if (trimmedNote.length > 5000) {
      next.note = "Keep your note under 5,000 characters.";
    }

    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(false);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          discipline,
          portfolioUrl: portfolioUrl.trim(),
          note: note.trim(),
          website: honeypotRef.current?.value ?? "",
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (!response.ok || !result?.ok) {
        setSubmitError(true);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div role="status">
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="display-md outline-none"
        >
          Thank you. We have your application.
        </h3>
        <p className="mt-3 max-w-md text-[#424845]">
          We&apos;ll be in touch at the email address you gave if there&apos;s a
          strong fit.
        </p>
      </div>
    );
  }

  return (
    <>
      <h3 className="display-md mb-6">Send an Open Application</h3>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="relative grid gap-5"
      >
        <div className="grid gap-5 md:grid-cols-2 md:gap-4">
          <div>
            <label
              htmlFor="application-name"
              className="block text-sm font-medium"
            >
              Full name
            </label>
            <input
              id="application-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "application-name-error" : undefined}
              className={INPUT_CLASS}
            />
            {errors.name && (
              <p
                id="application-name-error"
                className="mt-1.5 text-sm text-[#B91C1C]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="application-email"
              className="block text-sm font-medium"
            >
              Email address
            </label>
            <input
              id="application-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "application-email-error" : undefined}
              className={INPUT_CLASS}
            />
            {errors.email && (
              <p
                id="application-email-error"
                className="mt-1.5 text-sm text-[#B91C1C]"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="application-discipline"
              className="block text-sm font-medium"
            >
              Discipline
            </label>
            <div className="relative">
              <select
                id="application-discipline"
                name="discipline"
                value={discipline}
                onChange={(e) => {
                  setDiscipline(e.target.value as Discipline);
                  if (errors.discipline) {
                    setErrors((prev) => ({ ...prev, discipline: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.discipline)}
                aria-describedby={
                  errors.discipline ? "application-discipline-error" : undefined
                }
                className={`${INPUT_CLASS} appearance-none pr-10`}
              >
                {DISCIPLINES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 size-4 text-[#424845]"
              />
            </div>
            {errors.discipline && (
              <p
                id="application-discipline-error"
                className="mt-1.5 text-sm text-[#B91C1C]"
              >
                {errors.discipline}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="application-portfolio"
              className="block text-sm font-medium"
            >
              Portfolio or LinkedIn URL
              <span className="font-normal text-[#424845]"> (optional)</span>
            </label>
            <input
              id="application-portfolio"
              name="portfolioUrl"
              type="url"
              autoComplete="url"
              placeholder="https://"
              value={portfolioUrl}
              onChange={(e) => {
                setPortfolioUrl(e.target.value);
                if (errors.portfolioUrl) {
                  setErrors((prev) => ({ ...prev, portfolioUrl: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.portfolioUrl)}
              aria-describedby={
                errors.portfolioUrl ? "application-portfolio-error" : undefined
              }
              className={INPUT_CLASS}
            />
            {errors.portfolioUrl && (
              <p
                id="application-portfolio-error"
                className="mt-1.5 text-sm text-[#B91C1C]"
              >
                {errors.portfolioUrl}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="application-note"
            className="block text-sm font-medium"
          >
            Tell us about your work
          </label>
          <textarea
            id="application-note"
            name="note"
            rows={4}
            placeholder="Share a brief note on what you build and what draws you to Otherkind."
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              if (errors.note) setErrors((prev) => ({ ...prev, note: undefined }));
            }}
            aria-invalid={Boolean(errors.note)}
            aria-describedby={errors.note ? "application-note-error" : undefined}
            className={TEXTAREA_CLASS}
          />
          {errors.note && (
            <p
              id="application-note-error"
              className="mt-1.5 text-sm text-[#B91C1C]"
            >
              {errors.note}
            </p>
          )}
        </div>

        {/* Honeypot anti-spam field */}
        <div aria-hidden="true" className="absolute -left-[200vw]">
          <label htmlFor="application-website">Leave this field empty</label>
          <input
            ref={honeypotRef}
            id="application-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {submitError && (
          <p
            role="alert"
            className="rounded-xl border border-[#B91C1C] p-4 text-[0.95rem] text-pine"
          >
            Your application wasn&apos;t sent. Please try again, or email us at{" "}
            <a
              href="mailto:otherkindtechnologies@gmail.com"
              className="break-all underline underline-offset-4"
            >
              otherkindtechnologies@gmail.com
            </a>
            .
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pine px-7 text-sm font-medium tracking-[0.01em] text-soft transition-colors duration-300 hover:bg-pine/90 disabled:pointer-events-none disabled:opacity-60"
          >
            <span>{submitting ? "Sending…" : "Submit application"}</span>
            {!submitting && (
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            )}
          </button>
        </div>
      </form>
    </>
  );
}
