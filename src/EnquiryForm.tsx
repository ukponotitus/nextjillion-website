import { type FormEvent, useRef, useState } from "react";
import { track } from "./analytics";
import { ENQUIRY_LIMITS } from "./enquiry";
import { packages } from "./packages";
import { CONTACT_EMAIL, Icon, WHATSAPP_DISPLAY, serviceList, whatsappLink } from "./ui";

type Fields = Record<string, string>;

/* Sends to our own enquiry list. "send" resolves to the reference, or null if it failed. */
function useEnquiry(event: "contact_form_sent" | "course_interest_sent") {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [ref, setRef] = useState("");
  const [problem, setProblem] = useState("");
  async function send(fields: Fields) {
    setState("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setRef(result.ref);
      setState("sent");
      track(event, {});
    } catch (e) {
      // Our own messages are short sentences; anything else is a connection problem.
      const message = e instanceof Error && e.message.endsWith(".") ? e.message : "";
      setProblem(message || "Your message did not go through. Please check your internet.");
      setState("failed");
    }
  }
  return { state, ref, problem, send, reset: () => setState("idle") };
}

function checkPerson(fields: Fields) {
  const errors: Fields = {};
  if (!fields.name) errors.name = "Please tell us your name.";
  if (!fields.phone && !fields.email) errors.phone = "Give a phone number or an email address.";
  if (fields.phone && !/^\+?[\d\s()-]{7,}$/.test(fields.phone))
    errors.phone = "Please check this phone number.";
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Please check this email address.";
  return errors;
}

const readFields = (form: HTMLFormElement): Fields =>
  Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));

const asText = (fields: Fields) =>
  [
    `Name: ${fields.name}`,
    fields.phone ? `Phone: ${fields.phone}` : null,
    fields.email ? `Email: ${fields.email}` : null,
    fields.organisation ? `Business: ${fields.organisation}` : null,
    `I need: ${fields.type}`,
    "",
    fields.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  optional,
  error,
}: {
  name: keyof typeof ENQUIRY_LIMITS;
  label: string;
  type?: string;
  autoComplete: string;
  optional?: boolean;
  error?: string;
}) {
  return (
    <label className={error ? "invalid" : ""}>
      {label}
      {optional && <span> (optional)</span>}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={ENQUIRY_LIMITS[name]}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <small id={`${name}-error`}>{error}</small>}
    </label>
  );
}

/* Hidden from people. Automatic form fillers complete it, and we drop those messages. */
function Trap() {
  return (
    <div className="form-trap" aria-hidden="true">
      <input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
    </div>
  );
}

function Consent() {
  return (
    <p className="form-consent">
      We use these details only to reply to you. Read our <a href="/privacy">privacy policy</a>.
    </p>
  );
}

function Failed({ problem, text }: { problem: string; text: string }) {
  return (
    <div className="form-error" role="alert">
      {problem} You can also{" "}
      <a href={whatsappLink(text)} target="_blank" rel="noreferrer">
        send it on WhatsApp
      </a>
      .
    </div>
  );
}

function focusFirstError(form: HTMLFormElement, errors: Fields) {
  const first = [...form.elements].find((el) => (el as HTMLInputElement).name in errors);
  (first as HTMLElement | undefined)?.focus();
}

const needs = [
  ...packages.map((item) => item.name),
  ...serviceList
    .map((service) => service.title)
    .filter((title) => title !== "Websites" && title !== "AI and Automation"),
  "Partnership",
  "Something else",
];

export function ContactForm() {
  const { state, ref, problem, send, reset } = useEnquiry("contact_form_sent");
  const [errors, setErrors] = useState<Fields>({});
  const [sent, setSent] = useState<Fields>({});
  const asked =
    new URLSearchParams(typeof window === "undefined" ? "" : window.location.search).get("for") ??
    "";
  const done = useRef<HTMLDivElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = readFields(form);
    const found = checkPerson(fields);
    if (!fields.type) found.type = "Please choose one.";
    if (!fields.message) found.message = "Please write a short message.";
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form, found);
    setSent(fields);
    await send(fields);
    done.current?.focus();
  }

  if (state === "sent")
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={done}>
        <Icon name="check" size={40} />
        <h3>We have your message, {sent.name.split(/\s+/)[0]}.</h3>
        <p>
          Your reference is <strong>{ref}</strong>. We will reply to{" "}
          <strong>{sent.phone || sent.email}</strong>.
        </p>
        <p>
          Is it urgent?{" "}
          <a
            href={whatsappLink(`Hello Nextjillion, I sent an enquiry. My reference is ${ref}.`)}
            target="_blank"
            rel="noreferrer"
          >
            Message us on WhatsApp
          </a>{" "}
          with your reference.
        </p>
        <button type="button" className="text-button" onClick={reset}>
          Send another message
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate>
      <Field name="name" label="Full name" autoComplete="name" error={errors.name} />
      <div className="field-row">
        <Field
          name="phone"
          label="Phone or WhatsApp"
          type="tel"
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email}
        />
      </div>
      <Field name="organisation" label="Business name" autoComplete="organization" optional />
      <label className={errors.type ? "invalid" : ""}>
        What do you need?
        <select
          name="type"
          defaultValue={needs.includes(asked) ? asked : ""}
          aria-invalid={!!errors.type}
        >
          <option value="" disabled>
            Choose one
          </option>
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
        {errors.type && <small>{errors.type}</small>}
      </label>
      <label className={errors.message ? "invalid" : ""}>
        Message
        <textarea
          name="message"
          rows={5}
          maxLength={ENQUIRY_LIMITS.message}
          placeholder="What does your business do, and what do you want to fix?"
          aria-invalid={!!errors.message}
        />
        {errors.message && <small>{errors.message}</small>}
      </label>
      <Trap />
      <button className="submit-button" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      {state === "failed" && <Failed problem={problem} text={asText(sent)} />}
      <Consent />
      <p className="form-other">
        Prefer another way? WhatsApp{" "}
        <a
          href={whatsappLink("Hello Nextjillion, I’d like to make an enquiry.")}
          target="_blank"
          rel="noreferrer"
        >
          {WHATSAPP_DISPLAY}
        </a>{" "}
        or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </form>
  );
}

export function InterestForm({ courses, course = "" }: { courses: string[]; course?: string }) {
  const { state, ref, problem, send } = useEnquiry("course_interest_sent");
  const [errors, setErrors] = useState<Fields>({});
  const [sent, setSent] = useState<Fields>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { course: chosen, ...person } = readFields(form);
    const found = checkPerson(person);
    if (!chosen) found.course = "Please choose a course.";
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form, found);
    const fields = {
      ...person,
      type: "Academy interest list",
      message: `Please tell me when this course opens: ${chosen}`,
    };
    setSent(fields);
    await send(fields);
  }

  if (state === "sent")
    return (
      <div className="form-done" role="status">
        <Icon name="check" size={40} />
        <h3>You are on the list.</h3>
        <p>
          Your reference is <strong>{ref}</strong>. We will contact you at{" "}
          <strong>{sent.phone || sent.email}</strong> when the course has a start date and a price.
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate>
      <label className={errors.course ? "invalid" : ""}>
        Course
        <select name="course" defaultValue={course} aria-invalid={!!errors.course}>
          <option value="" disabled>
            Choose a course
          </option>
          {courses.map((title) => (
            <option key={title}>{title}</option>
          ))}
        </select>
        {errors.course && <small>{errors.course}</small>}
      </label>
      <Field name="name" label="Full name" autoComplete="name" error={errors.name} />
      <div className="field-row">
        <Field
          name="phone"
          label="Phone or WhatsApp"
          type="tel"
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email}
        />
      </div>
      <Trap />
      <button className="submit-button" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Join the interest list"}
      </button>
      {state === "failed" && <Failed problem={problem} text={asText(sent)} />}
      <Consent />
    </form>
  );
}
