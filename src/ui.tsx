import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Dots, type DotShape } from "./Dots";

export type IconName =
  | "arrow"
  | "spark"
  | "code"
  | "globe"
  | "brain"
  | "layers"
  | "briefcase"
  | "book"
  | "clock"
  | "signal"
  | "play"
  | "check"
  | "search"
  | "chevron"
  | "mail"
  | "menu"
  | "close"
  | "external"
  | "compass"
  | "users"
  | "phone";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3-1.2 4.2a5 5 0 0 1-3.6 3.6L3 12l4.2 1.2a5 5 0 0 1 3.6 3.6L12 21l1.2-4.2a5 5 0 0 1 3.6-3.6L21 12l-4.2-1.2a5 5 0 0 1-3.6-3.6Z" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    brain: (
      <>
        <path d="M9.5 4.5A3 3 0 0 0 5 7a3 3 0 0 0 0 5 3 3 0 0 0 2 5.5A3 3 0 0 0 12 20V5.5a2.5 2.5 0 0 0-2.5-1Z" />
        <path d="M14.5 4.5A3 3 0 0 1 19 7a3 3 0 0 1 0 5 3 3 0 0 1-2 5.5A3 3 0 0 1 12 20M8 11h4M15 8v4" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3-9 5 9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z" />
        <path d="M8 8h8M8 12h6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    signal: (
      <>
        <path d="M5 20v-4M10 20v-8M15 20V8M20 20V4" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    external: (
      <>
        <path d="M15 4h5v5M14 10l6-6" />
        <path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15 9-2 4-4 2 2-4 4-2Z" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    phone: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 5h4M11 18h2" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export const CONTACT_EMAIL = "info@nextjillion.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/146976893/";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/ukpono-titus-72810b346/";
export const WHATSAPP_DISPLAY = "+234 810 724 9563";
export const whatsappLink = (text: string) =>
  `https://wa.me/2348107249563?text=${encodeURIComponent(text)}`;

export function Button({
  href,
  children,
  secondary = false,
  external = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={`button ${secondary ? "button-secondary" : ""}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <Icon name={external ? "external" : "arrow"} size={18} />
    </a>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

/* Fades and lifts its content in once, when it comes into view. */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  title,
  accent,
  copy,
  center = false,
}: {
  title: string;
  accent?: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <Rise className={`section-head ${center ? "center" : ""}`}>
      <h2>
        {title}
        {accent && <span className="accent"> {accent}</span>}
      </h2>
      {copy && <p>{copy}</p>}
    </Rise>
  );
}

export function Hero({
  title,
  accent,
  text,
  shape,
  children,
}: {
  title: string;
  accent?: string;
  text: string;
  shape: DotShape;
  children?: ReactNode;
}) {
  return (
    <section className="hero">
      <Dots shape={shape} amount={18000} />
      <div className="hero-horizon" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <h1>
            {title}
            {accent && <span className="accent"> {accent}</span>}
          </h1>
          <p>{text}</p>
          {children && <div className="hero-actions">{children}</div>}
        </motion.div>
        <div className="dots-spot" aria-hidden="true" />
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <Dots shape="horizon" amount={14000} />
          <div className="dots-spot" aria-hidden="true" />
          <Rise className="cta-copy">
            <h2>
              Have an idea? <span className="accent">Let’s build it.</span>
            </h2>
            <p>Tell us what you need. We will reply with questions, then a plan and a price.</p>
            <Button href="/contact">Discuss a project</Button>
          </Rise>
        </div>
      </div>
    </section>
  );
}

export const serviceList = [
  {
    id: "websites",
    need: "“Customers can’t find us online.”",
    title: "Websites",
    text: "A website that shows what you sell, looks right on a phone and makes it easy for people to contact you.",
    gets: [
      "Design made for your business",
      "Pages for your products, properties or services",
      "WhatsApp and enquiry buttons",
      "Set up so Google can find it",
    ],
    ask: "I need a website for my business.",
  },
  {
    id: "enquiries",
    need: "“We miss messages from buyers.”",
    title: "WhatsApp Enquiries and Follow-up",
    text: "Every enquiry says what the customer wants and goes onto one list, so your team knows who still needs a reply.",
    gets: [
      "WhatsApp buttons that name the product or property",
      "One follow-up list for your team",
      "A monthly report on your enquiries",
      "A short lesson for the people who will use it",
    ],
    ask: "I need help with WhatsApp enquiries and follow-up.",
  },
  {
    id: "software",
    need: "“We still run everything on paper and Excel.”",
    title: "Business Software",
    text: "A private system for the way your business works, such as records, staff tasks, stock, bookings or customer accounts.",
    gets: [
      "A plan of how your work will move into the system",
      "Separate logins for staff and managers",
      "Works in the browser on a computer or phone",
      "Training for your team",
    ],
    ask: "I need software for my business.",
  },
  {
    id: "mobile-apps",
    need: "“Our customers want an app.”",
    title: "Mobile Apps",
    text: "Android and iPhone apps, from the first idea to the app stores.",
    gets: [
      "Screens you can try before we build",
      "One app for Android and iPhone",
      "Help with putting it on the app stores",
      "Fixes and updates after launch, if you want them",
    ],
    ask: "I need a mobile app.",
  },
  {
    id: "automation",
    need: "“We do the same task again and again.”",
    title: "AI and Automation",
    text: "We find the work your team repeats every day and set up tools to do it, with a person still checking what matters.",
    gets: [
      "A look at where your team loses time",
      "Automatic replies, reminders or documents",
      "Connections between the tools you already use",
      "Clear limits on what the AI may do",
    ],
    ask: "I want to automate some of our work.",
  },
  {
    id: "data",
    need: "“We don’t know what is selling.”",
    title: "Data and Reports",
    text: "We clean up your records and turn them into simple reports that help you decide what to do next.",
    gets: [
      "Your records cleaned and put in one place",
      "A dashboard with the numbers you need",
      "A regular report in plain English",
      "Someone to explain what the numbers mean",
    ],
    ask: "I need help with data and reports.",
  },
  {
    id: "marketing",
    need: "“Not enough people know about us.”",
    title: "Digital Marketing",
    text: "We help the right people hear about your business and send them to a page where they can contact you.",
    gets: [
      "A simple plan for who to reach and where",
      "Posts and adverts for social media",
      "Adverts linked to WhatsApp or your website",
      "A report on the enquiries that came in",
    ],
    ask: "I need help with digital marketing.",
  },
  {
    id: "training",
    need: "“Our team needs better digital skills.”",
    title: "Training",
    text: "Practical courses for people and teams, through Nextjillion Academy.",
    gets: [
      "Web development, data, design and marketing",
      "Real projects, not only theory",
      "Online, so your team can join from anywhere",
      "Lessons chosen for your team’s work",
    ],
    ask: "I’d like to ask about training.",
  },
];
