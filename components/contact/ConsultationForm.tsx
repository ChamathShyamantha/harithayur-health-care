"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

interface FormValues {
  name: string;
  concern: string;
  since: string;
}

const initialValues: FormValues = { name: "", concern: "", since: "" };

// The site has no inbox behind it. Rather than show a "received" message for a
// message that goes nowhere, the form drafts the WhatsApp message and hands it
// over: the visitor sees exactly what will be sent and presses send themselves.

// Inputs sit on warm-white so they read as wells cut into the sage panel.
//
// 16px below sm, 14px above. iOS Safari zooms the viewport when a field smaller
// than 16px takes focus, and it does not zoom back out — a visitor who taps Name
// is left on a magnified, sideways-scrolling page for the rest of the form.
const inputClasses =
  "w-full rounded-soft border border-border-subtle bg-warm-white px-4 py-3 text-base text-forest-deep placeholder:text-text-muted/70 transition-colors duration-200 focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest/25 aria-[invalid=true]:border-wood sm:text-sm";

// Errors in wood, not botanical: green is the colour of success, and botanical
// is 3:1 on sage-deep. Wood is 5:1.
const errorClasses = "text-[0.8125rem] text-wood";

const fieldOrder: (keyof FormValues)[] = ["name", "concern", "since"];

function draftMessage({ name, concern, since }: FormValues): string {
  const lines = [`Hello Dr. Rasanjana, my name is ${name.trim()}.`, "", concern.trim()];
  if (since.trim()) lines.push("", `It started: ${since.trim()}`);
  return lines.join("\n");
}

export function ConsultationForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [handedOff, setHandedOff] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Screen readers need the hand-off announced, not just rendered.
  useEffect(() => {
    if (handedOff) statusRef.current?.focus();
  }, [handedOff]);

  function updateField(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate() {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) nextErrors.name = "Add your name so Dr. Rasanjana knows who is writing.";
    if (!values.concern.trim()) nextErrors.concern = "Describe what you would like advice about.";
    setErrors(nextErrors);
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    const firstInvalid = fieldOrder.find((field) => validationErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    const url = getWhatsAppUrl(draftMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    // Keep what they typed: if WhatsApp did not open, nothing is lost.
    setHandedOff(url);
  }

  const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    "Consultation request",
  )}&body=${encodeURIComponent(draftMessage(values))}`;

  if (handedOff) {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="focus-ring flex flex-col items-start gap-5 rounded-soft border border-border-subtle bg-warm-white p-7 sm:p-10"
      >
        <WhatsappLogo size={36} weight="regular" className="text-forest" aria-hidden />
        <h3 className="display text-2xl text-forest-deep">Your message is ready in WhatsApp</h3>
        <p className="max-w-[44ch] text-sm leading-relaxed text-text-muted">
          It has not been sent yet. Check it over in WhatsApp and press send
          there. Messages are read {siteConfig.contact.businessDays},{" "}
          {siteConfig.contact.businessHours}, Sri Lanka time.
        </p>
        <div className="flex flex-col items-start gap-1 text-sm">
          <a
            href={handedOff}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center rounded-soft font-medium text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            WhatsApp did not open? Try again
          </a>
          <a
            href={mailto}
            className="focus-ring inline-flex min-h-11 items-center rounded-soft font-medium text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            Send it by email instead
          </a>
        </div>
        <button
          type="button"
          onClick={() => setHandedOff(null)}
          className="focus-ring inline-flex min-h-11 items-center rounded-soft text-sm text-text-muted underline underline-offset-4 hover:text-forest-deep"
        >
          Edit the message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[0.8125rem] font-medium text-forest-deep">
          Your name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => updateField("name", e.target.value)}
          className={inputClasses}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" role="alert" className={errorClasses}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="concern" className="text-[0.8125rem] font-medium text-forest-deep">
          What would you like advice about?
        </label>
        <textarea
          id="concern"
          rows={5}
          value={values.concern}
          onChange={(e) => updateField("concern", e.target.value)}
          placeholder="What you notice, and anything you are already using or taking."
          className={`${inputClasses} resize-none`}
          aria-invalid={Boolean(errors.concern)}
          aria-describedby={errors.concern ? "concern-error" : undefined}
        />
        {errors.concern ? (
          <p id="concern-error" role="alert" className={errorClasses}>
            {errors.concern}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="since" className="text-[0.8125rem] font-medium text-forest-deep">
          When did it start? <span className="text-text-muted">(optional)</span>
        </label>
        <input
          id="since"
          type="text"
          value={values.since}
          onChange={(e) => updateField("since", e.target.value)}
          className={inputClasses}
        />
      </div>

      <div className="mt-2 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          className="focus-ring inline-flex w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-soft bg-forest px-8 py-3.5 text-[0.8125rem] font-medium tracking-[0.02em] text-warm-white transition-colors duration-300 ease-out hover:bg-forest-deep active:scale-[0.99] sm:w-fit"
        >
          <WhatsappLogo size={18} weight="regular" aria-hidden />
          Continue in WhatsApp
        </button>
        <p className="text-[0.8125rem] leading-snug text-text-muted">
          Opens WhatsApp with this message filled in. Nothing is sent until you
          press send there.
        </p>
      </div>
    </form>
  );
}
