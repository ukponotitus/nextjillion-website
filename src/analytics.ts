/* Google Analytics 4. Nothing loads from Google until the visitor accepts.
   Never pass a name, phone number, email or message to track(). */
const ID = "G-11N33XTRVN";
const KEY = "nj-analytics-choice";
const YEAR = 365 * 24 * 60 * 60;

export type Choice = "yes" | "no" | null;
type TagWindow = Window & { dataLayer?: unknown[]; [key: string]: unknown };

let started = false;

function gtag(..._args: unknown[]) {
  // Google's script needs the real "arguments" object here, not an array.
  // eslint-disable-next-line prefer-rest-params
  (window as unknown as TagWindow).dataLayer!.push(arguments);
}

/* The saved answer. We ask again after a year. */
export function readChoice(): Choice {
  try {
    const [answer, time] = (localStorage.getItem(KEY) ?? "").split(":");
    if (Date.now() - Number(time) > YEAR * 1000) return null;
    return answer === "yes" || answer === "no" ? answer : null;
  } catch {
    return null;
  }
}

export function saveChoice(answer: "yes" | "no") {
  try {
    localStorage.setItem(KEY, `${answer}:${Date.now()}`);
  } catch {
    // Private windows can block storage. The answer then lasts for this visit only.
  }
  if (answer === "yes") return startAnalytics();
  (window as unknown as TagWindow)[`ga-disable-${ID}`] = true;
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", "; domain=nextjillion.com", "; domain=.nextjillion.com"])
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  // Google's script cannot be unloaded, so start the page again without it.
  if (started) window.location.reload();
}

/* A form sent before our code is ready puts its answers in the address. Take them out. */
export function cleanAddress() {
  const url = new URL(window.location.href);
  const before = url.search;
  for (const key of [
    "name",
    "phone",
    "email",
    "organisation",
    "message",
    "type",
    "course",
    "website",
  ])
    url.searchParams.delete(key);
  if (url.search !== before) history.replaceState(history.state, "", url);
}

/* Google records the full address of links people click. Ours can hold an enquiry,
   so count the click ourselves and keep the link away from Google's script. */
function countWhatsApp(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href*='wa.me/']");
  if (!link) return;
  if (e.type === "click" || e.button === 1)
    track("whatsapp_click", {
      place: link.matches(".whatsapp-float")
        ? "floating button"
        : link.closest("footer")
          ? "footer"
          : "page",
    });
  e.stopImmediatePropagation();
}

export function startAnalytics() {
  if (started || window.location.hostname !== "nextjillion.com") return;
  if (window.location.pathname === "/leads" || readChoice() === "no") return;
  started = true;
  (window as unknown as TagWindow).dataLayer ??= [];
  window.addEventListener("click", countWhatsApp, true);
  window.addEventListener("auxclick", countWhatsApp, true);
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: YEAR,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.append(script);
}

type Events = {
  whatsapp_click: { place: "floating button" | "footer" | "page" };
  contact_form_sent: Record<string, never>;
  course_interest_sent: Record<string, never>;
};

export function track<Name extends keyof Events>(name: Name, details: Events[Name]) {
  if (started) gtag("event", name, details);
}
