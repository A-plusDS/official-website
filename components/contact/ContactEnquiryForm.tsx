"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const ENQUIRY_TYPES = [
  "Start a Project",
  "Explore a Partnership",
  "General Enquiries",
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number];

const ABOUT_PARAM_MAP: Record<string, EnquiryType> = {
  project: "Start a Project",
  "start-project": "Start a Project",
  partnership: "Explore a Partnership",
  partnerships: "Explore a Partnership",
  "co-build": "Explore a Partnership",
  general: "General Enquiries",
  "not-sure-yet": "General Enquiries",
  private: "General Enquiries",
};

interface FieldErrors {
  enquiryType?: string;
  name?: string;
  email?: string;
  organisation?: string;
  message?: string;
}

const NAME_PLACEHOLDERS = [
  "Other Kind",
  "Your full name",
] as const;

const EMAIL_PLACEHOLDERS = [
  "otherkindtechnologies@gmail.com",
  "you@domain.com",
] as const;

const ORG_PLACEHOLDERS = [
  "Otherkind Technologies",
  "Studio or company name",
  "Early-stage product team",
] as const;

const MESSAGE_PLACEHOLDERS_DEFAULT = [
  "What are you working on, or thinking about?",
  "We're launching a new brand and digital product...",
  "Looking for a team to design and ship our platform...",
  "Tell us about your goals, timeline, and scope...",
] as const;

const MESSAGE_PLACEHOLDERS_BY_TYPE: Record<EnquiryType, readonly string[]> = {
  "Start a Project": [
    "We're launching a new brand and digital product...",
    "Looking for product design, engineering, and QA...",
    "What are you working on, and what's your timeline?",
  ],
  "Explore a Partnership": [
    "We'd like to collaborate on a venture or client build...",
    "Exploring a joint build combining design and engineering...",
    "Tell us about the partnership idea and scope...",
  ],
  "General Enquiries": MESSAGE_PLACEHOLDERS_DEFAULT,
};

function DynamicFieldOverlay({
  phrases,
  hasValue,
  staggerMs = 0,
  multiline = false,
}: {
  phrases: readonly string[];
  hasValue: boolean;
  staggerMs?: number;
  multiline?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out" | "enter">("in");

  useEffect(() => {
    setIndex(0);
    setPhase("in");
  }, [phrases]);

  useEffect(() => {
    if (hasValue || phrases.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    let enterRaf = 0;

    const scheduleCycle = (delay: number) => {
      holdTimer = setTimeout(() => {
        setPhase("out");
        swapTimer = setTimeout(() => {
          setIndex((prev) => (prev + 1) % phrases.length);
          setPhase("enter");
          enterRaf = requestAnimationFrame(() => {
            enterRaf = requestAnimationFrame(() => {
              setPhase("in");
              scheduleCycle(1900);
            });
          });
        }, 320);
      }, delay);
    };

    scheduleCycle(1900 + staggerMs);

    return () => {
      if (holdTimer) clearTimeout(holdTimer);
      if (swapTimer) clearTimeout(swapTimer);
      if (enterRaf) cancelAnimationFrame(enterRaf);
    };
  }, [hasValue, phrases, staggerMs]);

  const active = !hasValue && phase === "in";
  const hiddenTransform =
    phase === "out"
      ? "translate3d(0, -4px, 0)"
      : "translate3d(0, 4px, 0)";

  return (
    <span
      aria-hidden="true"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? "translate3d(0, 0, 0)" : hiddenTransform,
      }}
      className={`pointer-events-none select-none text-base text-[#7F8681] peer-focus:text-[#7F8681]/65 peer-[:not(:placeholder-shown)]:!opacity-0 md:text-[0.95rem] ${
        phase === "enter"
          ? "transition-none"
          : "transition-[opacity,transform] duration-300 ease-soft"
      } ${
        multiline
          ? "absolute inset-x-4 top-3 line-clamp-3 leading-relaxed"
          : "absolute inset-y-0 left-4 right-4 flex items-center truncate"
      }`}
    >
      {phrases[index] ?? phrases[0]}
    </span>
  );
}

const INPUT_CLASS =
  "peer h-12 w-full rounded-xl border border-[#7F8681] bg-soft px-4 text-base text-pine shadow-none transition-colors placeholder:text-transparent focus-visible:border-fresh focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fresh aria-[invalid=true]:border-[#B91C1C] md:text-[0.95rem]";

const TEXTAREA_CLASS = `${INPUT_CLASS} h-auto min-h-32 resize-y py-3 leading-relaxed`;

export default function ContactEnquiryForm() {
  const searchParams = useSearchParams();

  const [enquiryType, setEnquiryType] = useState<EnquiryType | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const aboutParam =
      searchParams.get("about") ?? searchParams.get("topic") ?? "";
    const mapped = ABOUT_PARAM_MAP[aboutParam.toLowerCase()];
    if (mapped) {
      setEnquiryType(mapped);
    } else if (aboutParam) {
      // Any specific service topic query defaults cleanly to Start a Project
      setEnquiryType("Start a Project");
    }
  }, [searchParams]);

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organisation.trim();
    const trimmedMessage = message.trim();

    if (
      !enquiryType ||
      !ENQUIRY_TYPES.includes(enquiryType as EnquiryType)
    ) {
      next.enquiryType = "Choose what your enquiry is about.";
    }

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

    if (trimmedOrg.length > 160) {
      next.organisation = "Keep the organisation under 160 characters.";
    }

    if (trimmedMessage.length < 10) {
      next.message = "Tell us a little more, in at least 10 characters.";
    } else if (trimmedMessage.length > 5000) {
      next.message = "Keep your message under 5,000 characters.";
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
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organisation: organisation.trim(),
          enquiryType,
          message: message.trim(),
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

  const handleReset = () => {
    setName("");
    setEmail("");
    setOrganisation("");
    setMessage("");
    setEnquiryType("");
    setErrors({});
    setSubmitError(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div role="status">
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="display-lg outline-none"
        >
          Thank you. Your message is with us.
        </h2>
        <p className="lede mt-5 max-w-lg">
          We&apos;ll read it properly and reply to the email address you gave.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 inline-flex h-10 items-center justify-center rounded-full border border-[#7F8681] bg-transparent px-6 text-sm font-medium text-pine transition-colors duration-300 hover:border-pine hover:bg-soft"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="relative grid gap-6">
      <fieldset
        aria-describedby={errors.enquiryType ? "enquiry-type-error" : undefined}
      >
        <legend className="text-sm font-medium">What&apos;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {ENQUIRY_TYPES.map((option) => {
            const isSelected = enquiryType === option;
            return (
              <label
                key={option}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-fresh ${
                  isSelected
                    ? "border-pine bg-pine text-soft"
                    : "border-[#7F8681] bg-soft hover:border-pine"
                }`}
              >
                <input
                  type="radio"
                  name="enquiryType"
                  value={option}
                  checked={isSelected}
                  onChange={() => {
                    setEnquiryType(option);
                    if (errors.enquiryType) {
                      setErrors((prev) => ({ ...prev, enquiryType: undefined }));
                    }
                  }}
                  className="sr-only"
                />
                {option}
              </label>
            );
          })}
        </div>
        {errors.enquiryType && (
          <p
            id="enquiry-type-error"
            className="mt-3 text-[0.95rem] text-[#B91C1C]"
          >
            {errors.enquiryType}
          </p>
        )}
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2 md:gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium">
            Name
          </label>
          <div className="relative mt-1.5">
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder=" "
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "enquiry-name-error" : undefined}
              className={INPUT_CLASS}
            />
            <DynamicFieldOverlay
              phrases={NAME_PLACEHOLDERS}
              hasValue={name.length > 0}
              staggerMs={0}
            />
          </div>
          {errors.name && (
            <p
              id="enquiry-name-error"
              className="mt-1.5 text-sm text-[#B91C1C]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium">
            Email
          </label>
          <div className="relative mt-1.5">
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder=" "
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "enquiry-email-error" : undefined}
              className={INPUT_CLASS}
            />
            <DynamicFieldOverlay
              phrases={EMAIL_PLACEHOLDERS}
              hasValue={email.length > 0}
              staggerMs={450}
            />
          </div>
          {errors.email && (
            <p
              id="enquiry-email-error"
              className="mt-1.5 text-sm text-[#B91C1C]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-organisation"
          className="block text-sm font-medium"
        >
          Organisation
          <span className="font-normal text-[#424845]"> (optional)</span>
        </label>
        <div className="relative mt-1.5">
          <input
            id="enquiry-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder=" "
            value={organisation}
            onChange={(e) => {
              setOrganisation(e.target.value);
              if (errors.organisation) {
                setErrors((prev) => ({ ...prev, organisation: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={
              errors.organisation ? "enquiry-organisation-error" : undefined
            }
            className={INPUT_CLASS}
          />
          <DynamicFieldOverlay
            phrases={ORG_PLACEHOLDERS}
            hasValue={organisation.length > 0}
            staggerMs={900}
          />
        </div>
        {errors.organisation && (
          <p
            id="enquiry-organisation-error"
            className="mt-1.5 text-sm text-[#B91C1C]"
          >
            {errors.organisation}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium">
          Message
        </label>
        <div className="relative mt-1.5">
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            placeholder=" "
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "enquiry-message-error" : undefined
            }
            className={TEXTAREA_CLASS}
          />
          <DynamicFieldOverlay
            phrases={
              enquiryType
                ? MESSAGE_PLACEHOLDERS_BY_TYPE[enquiryType]
                : MESSAGE_PLACEHOLDERS_DEFAULT
            }
            hasValue={message.length > 0}
            staggerMs={1350}
            multiline
          />
        </div>
        {errors.message && (
          <p
            id="enquiry-message-error"
            className="mt-1.5 text-sm text-[#B91C1C]"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot anti-spam field */}
      <div aria-hidden="true" className="absolute -left-[200vw]">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          ref={honeypotRef}
          id="enquiry-website"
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
          Your message wasn&apos;t sent. Please try again, or email us at{" "}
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
          <span>{submitting ? "Sending…" : "Send message"}</span>
          {!submitting && (
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          )}
        </button>
      </div>
    </form>
  );
}
