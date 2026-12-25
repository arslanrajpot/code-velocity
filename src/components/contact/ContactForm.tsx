"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { site } from "@/content/site";
import {
  BUDGET_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  LIMITS,
  OVERVIEW_MIN,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  contactMethodLabel,
  resolveServiceParam,
  serviceLabel,
  validateInquiry,
  type Inquiry,
  type InquiryErrors,
} from "@/lib/inquiry";
import { cn } from "@/lib/cn";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; inquiry: Inquiry }
  | { state: "error"; code: string };

const EMPTY: Inquiry = {
  name: "",
  email: "",
  company: "",
  service: "",
  overview: "",
  budget: "",
  timeline: "",
  contactMethod: "email",
  phone: "",
};

const ERROR_MESSAGES: Record<string, string> = {
  not_configured: "Our inquiry form isn't connected to email yet, so your message wasn't sent.",
  send_failed: "We couldn't deliver your message just now.",
  rate_limited: "You've sent several inquiries in a short time. Please wait a few minutes and try again.",
  network: "We couldn't reach our server. Check your connection and try again.",
};

const noopSubscribe = () => () => {};

/** The project type preselected via /contact?service=… (links from Services and Solutions). */
function readServiceParam() {
  return resolveServiceParam(new URLSearchParams(window.location.search).get("service") ?? "");
}

const fieldClass =
  "block w-full border border-charcoal/20 bg-white px-4 text-base text-charcoal placeholder:text-charcoal/40 transition-colors hover:border-charcoal/45 focus:border-charcoal focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-red-700";

export function ContactForm() {
  const [rawValues, setValues] = useState<Inquiry>(EMPTY);
  const presetService = useSyncExternalStore(noopSubscribe, readServiceParam, () => "");
  const values: Inquiry = { ...rawValues, service: rawValues.service || presetService };
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();

  useEffect(() => {
    if (status.state === "success") successRef.current?.focus();
    if (status.state === "error") summaryRef.current?.focus();
  }, [status.state]);

  const update =
    (key: keyof Inquiry) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
      if (key === "contactMethod" && errors.phone) setErrors((current) => ({ ...current, phone: undefined }));
      // Clear a field's error as soon as it's corrected.
      if (errors[key]) {
        setErrors((current) => {
          const nextErrors = validateInquiry({ ...values, [key]: value });
          return { ...current, [key]: nextErrors[key] };
        });
      }
    };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "submitting") return;

    const trimmed = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.trim()]),
    ) as Inquiry;
    // A number typed before switching away from phone isn't wanted.
    if (trimmed.contactMethod !== "phone") trimmed.phone = "";
    const nextErrors = validateInquiry(trimmed);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      setStatus({ state: "idle" });
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });

    // Two independent routes, so one outage never loses an inquiry:
    // 1. /api/contact emails the inbox (Brevo or Resend).
    // 2. Netlify Forms stores the submission and can email a copy (public/__forms.html).
    const emailRoute = fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...trimmed, website: honeypot }),
    }).then(async (response) => ({
      response,
      data: (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        errors?: InquiryErrors;
      },
    }));
    const netlifyRoute = fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      // Readable labels, so the Netlify copy makes sense without the code's ids.
      body: new URLSearchParams({
        "form-name": "contact",
        ...trimmed,
        service: serviceLabel(trimmed.service),
        contactMethod: contactMethodLabel(trimmed.contactMethod),
        website: honeypot,
      }).toString(),
    });

    const [email, netlify] = await Promise.allSettled([emailRoute, netlifyRoute]);
    const emailed = email.status === "fulfilled" && email.value.response.ok && email.value.data.ok;
    const filed = netlify.status === "fulfilled" && netlify.value.ok;

    // The server re-validates; show its field errors rather than a false success.
    if (email.status === "fulfilled" && email.value.data.code === "invalid" && email.value.data.errors) {
      setErrors(email.value.data.errors);
      setStatus({ state: "idle" });
      return;
    }
    if (emailed || filed) {
      setStatus({ state: "success", inquiry: trimmed });
      return;
    }
    setStatus({
      state: "error",
      code: email.status === "fulfilled" ? (email.value.data.code ?? "send_failed") : "network",
    });
  }

  if (status.state === "success") {
    const { inquiry } = status;
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border border-charcoal/15 bg-white p-8 outline-none sm:p-12"
      >
        <span className="grid size-12 place-items-center bg-lime text-ink">
          <Check aria-hidden="true" className="size-6" />
        </span>
        <h2 className="type-h3 mt-8">Thank you, {inquiry.name.split(" ")[0]}. Your inquiry is on its way.</h2>
        <p className="mt-4 max-w-lg text-pretty leading-relaxed text-mute-ink">
          We&apos;ve received your message about{" "}
          <strong className="font-medium text-charcoal">{serviceLabel(inquiry.service).toLowerCase()}</strong>.
          Arslan will get back to you {site.contact.replyTime}
          {inquiry.contactMethod === "phone" && inquiry.phone ? (
            <>
              {" "}on <strong className="font-medium text-charcoal">{inquiry.phone}</strong>
            </>
          ) : (
            <>
              {" "}at <strong className="font-medium text-charcoal">{inquiry.email}</strong>
            </>
          )}
          {inquiry.contactMethod === "call" ? " to arrange a call." : "."}
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setStatus({ state: "idle" });
          }}
          className="link-underline mt-8 text-sm font-medium"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const submitting = status.state === "submitting";

  const describedBy = (key: keyof Inquiry, hint?: boolean) =>
    [hint ? `${id}-${key}-hint` : null, errors[key] ? `${id}-${key}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const fieldError = (key: keyof Inquiry) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
        <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {errors[key]}
      </p>
    ) : null;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={`${id}-required`} className="space-y-7">
      <p id={`${id}-required`} className="text-sm text-mute-ink">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {status.state === "error" && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="border-l-4 border-red-700 bg-red-50 p-5 text-charcoal outline-none"
        >
          <p className="font-medium">{ERROR_MESSAGES[status.code] ?? ERROR_MESSAGES.send_failed}</p>
          <p className="mt-2 text-sm leading-relaxed text-mute-ink">
            Your details are still in the form. You can try again, or email us directly at{" "}
            <a href={`mailto:${site.contact.email}?subject=Project%20inquiry`} className="font-medium text-charcoal underline underline-offset-4">
              {site.contact.email}
            </a>
            .
          </p>
        </div>
      )}

      {errorCount > 0 && status.state !== "error" && (
        <p role="alert" className="text-sm font-medium text-red-700">
          Please fix {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
        </p>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-2 block text-sm font-medium">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={cn(fieldClass, "h-12")}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block text-sm font-medium">
            Business email <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cn(fieldClass, "h-12")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-company`} className="mb-2 block text-sm font-medium">
            Company <span className="font-normal text-mute-ink">(optional)</span>
          </label>
          <input
            id={`${id}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            value={values.company}
            onChange={update("company")}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy("company")}
            className={cn(fieldClass, "h-12")}
          />
          {fieldError("company")}
        </div>
        <div>
          <label htmlFor={`${id}-service`} className="mb-2 block text-sm font-medium">
            What do you need help with? <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${id}-service`}
            name="service"
            required
            value={values.service}
            onChange={update("service")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
            className={cn(fieldClass, "select-chevron h-12 pr-10")}
          >
            <option value="" disabled>
              Choose the closest match
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-overview`} className="mb-2 block text-sm font-medium">
          Tell us about your situation <span aria-hidden="true">*</span>
        </label>
        <p id={`${id}-overview-hint`} className="mb-3 text-sm leading-relaxed text-mute-ink">
          What are you trying to achieve or fix, and what is driving it? Plain words are perfect. For
          example: &ldquo;A customer asked for our SOC 2 report&rdquo;, &ldquo;We&apos;re adding an AI
          assistant that reads customer documents&rdquo; or &ldquo;We track orders in three
          spreadsheets and things get missed.&rdquo;
        </p>
        <textarea
          id={`${id}-overview`}
          name="overview"
          required
          rows={6}
          minLength={OVERVIEW_MIN}
          maxLength={LIMITS.overview}
          value={values.overview}
          onChange={update("overview")}
          aria-invalid={Boolean(errors.overview)}
          aria-describedby={describedBy("overview", true)}
          className={cn(fieldClass, "resize-y py-3 leading-relaxed")}
        />
        {fieldError("overview")}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        {(
          [
            ["budget", "Approximate budget", BUDGET_OPTIONS],
            ["timeline", "Timeline", TIMELINE_OPTIONS],
          ] as const
        ).map(([key, label, options]) => (
          <div key={key}>
            <label htmlFor={`${id}-${key}`} className="mb-2 block text-sm font-medium">
              {label} <span className="font-normal text-mute-ink">(optional)</span>
            </label>
            <select
              id={`${id}-${key}`}
              name={key}
              value={values[key]}
              onChange={update(key)}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={describedBy(key)}
              className={cn(fieldClass, "select-chevron h-12 pr-10")}
            >
              <option value="">Prefer not to say</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldError(key)}
          </div>
        ))}
      </div>

      <fieldset aria-describedby={errors.contactMethod ? `${id}-contactMethod-error` : undefined}>
        <legend className="mb-3 text-sm font-medium">How would you like us to get in touch?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {CONTACT_METHOD_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex h-12 cursor-pointer items-center gap-3 border border-charcoal/20 bg-white px-4 text-sm transition-colors hover:border-charcoal/45 has-[:checked]:border-charcoal has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-charcoal"
            >
              <input
                type="radio"
                name="contactMethod"
                value={option.value}
                checked={values.contactMethod === option.value}
                onChange={update("contactMethod")}
                className="size-4 accent-charcoal focus:outline-none"
              />
              {option.label}
            </label>
          ))}
        </div>
        {fieldError("contactMethod")}
      </fieldset>

      {values.contactMethod === "phone" && (
        <div className="sm:max-w-[calc(50%-0.875rem)]">
          <label htmlFor={`${id}-phone`} className="mb-2 block text-sm font-medium">
            Phone or WhatsApp number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={LIMITS.phone}
            placeholder="+1 555 010 0100"
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={cn(fieldClass, "h-12")}
          />
          {fieldError("phone")}
        </div>
      )}

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-5 border-t border-charcoal/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-mute-ink">
          We use your details only to reply to this inquiry and never share them. See our{" "}
          <a href="/privacy" className="underline underline-offset-4 hover:text-charcoal">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex h-14 shrink-0 items-center justify-center gap-2.5 bg-charcoal px-7 font-medium text-paper transition-colors hover:bg-ink disabled:cursor-progress disabled:opacity-80"
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send my details
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-lime transition-transform duration-500 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {submitting ? "Sending your inquiry…" : ""}
      </p>
    </form>
  );
}
