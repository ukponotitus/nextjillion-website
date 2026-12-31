import { useEffect, useState } from "react";
import { type Choice, readChoice, saveChoice, startAnalytics } from "./analytics";

const OPEN = "nj-open-cookie-choice";

export function CookieChoiceButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Cookie choice
    </button>
  );
}

export function CookieChoice() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice>(null);
  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    setOpen(!saved);
    if (saved === "yes") startAnalytics();
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);
  if (!open) return null;
  const answer = (next: "yes" | "no") => {
    setChoice(next);
    setOpen(false);
    saveChoice(next);
  };
  return (
    <section className="cookie-choice" aria-label="Cookie choice">
      <p>
        May we use Google Analytics cookies to count visits and see which pages help people? We do
        not send Google your name, contact details or messages.{" "}
        <a href="/privacy">Privacy policy</a>
      </p>
      {choice && <p>You {choice === "yes" ? "accepted" : "refused"} before. You can change it.</p>}
      <div>
        <button type="button" onClick={() => answer("no")}>
          Refuse
        </button>
        <button type="button" onClick={() => answer("yes")}>
          Accept
        </button>
      </div>
    </section>
  );
}
