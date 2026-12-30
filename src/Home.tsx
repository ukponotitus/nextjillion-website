import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Dots } from "./Dots";
import { Button, CTA, Icon, type IconName, Rise, SectionHead, serviceList } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

function HomeHero() {
  const line = (delay: number) => ({
    initial: { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });
  return (
    <section className="home-hero">
      <Dots shape="logo" amount={30000} />
      <div className="home-horizon" aria-hidden="true" />
      <div className="container home-hero-inner">
        <h1>
          <motion.span {...line(0.05)}>We build technology</motion.span>
          <motion.span className="accent" {...line(0.18)}>
            your business can grow on.
          </motion.span>
        </h1>
        <motion.p {...line(0.32)}>
          Websites, business software, mobile apps and AI, built in Nigeria. We also teach the
          skills behind them.
        </motion.p>
        <motion.div className="hero-actions" {...line(0.44)}>
          <Button href="/contact">Discuss a project</Button>
          <Button href="/work" secondary>
            See our work
          </Button>
        </motion.div>
        <div className="dots-spot" aria-hidden="true" />
      </div>
    </section>
  );
}

/* Each word lights up as the reader scrolls past it. */
const statement =
  "Nextjillion is a technology company in Abuja. We listen to the problem first, then design and build the website, app or system that solves it, and show your team how to use it.";

function Word({
  text,
  progress,
  range,
}: {
  text: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

function WhoWeAre() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const words = statement.split(" ");
  return (
    <section className="who">
      <div className="container" ref={ref}>
        <h2>Who we are</h2>
        <p>
          {words.map((word, i) => (
            <Word
              key={i}
              text={word}
              progress={scrollYProgress}
              range={[i / words.length, Math.min(1, (i + 4) / words.length)]}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

function Mission() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.75"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const up = useTransform(scrollYProgress, [0, 1], [50, -30]);
  const down = useTransform(scrollYProgress, [0, 1], [-10, 40]);
  return (
    <section className="section mission" ref={ref}>
      <div className="container mission-layout">
        <div className="mission-copy">
          <svg
            className="thread"
            viewBox="0 0 600 560"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M598 0V170Q598 240 528 240H72Q2 240 2 310V560"
              style={{ pathLength: drawn }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <Rise className="mission-top">
            <h2>
              Your success is <span className="accent">our mission</span>
            </h2>
            <p>
              Every project starts with you. We take time to understand how your business works
              before we choose any technology.
            </p>
          </Rise>
          <Rise className="mission-bottom" delay={0.1}>
            <p>
              <strong>We work with you,</strong> not only for you. You see the work as it grows and
              you can ask for changes.
            </p>
            <p>
              <strong>We speak plain English.</strong> You will always know what we are building,
              what it costs and why you need it.
            </p>
            <p>
              <strong>We stay after launch.</strong> We show your team how to use it and we can keep
              improving it with you.
            </p>
          </Rise>
        </div>
        <div className="work-wall">
          <motion.figure style={{ y: up }}>
            <a href="/work">
              <img
                src="/brand/demo-property-desktop.webp"
                width="1600"
                height="1000"
                loading="lazy"
                alt="Demo property website showing a house at dusk with a search box"
              />
            </a>
            <figcaption>Property website demo. Sample houses and prices.</figcaption>
          </motion.figure>
          <motion.figure style={{ y: down }}>
            <a href="/work">
              <img
                src="/brand/mindra-preview.png"
                width="1200"
                height="630"
                loading="lazy"
                alt="Mindra, our platform for creating and publishing content"
              />
            </a>
            <figcaption>Mindra, a product we built and run.</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

const reasons: [IconName, string, string][] = [
  [
    "search",
    "Customers find you",
    "A clear website that shows what you sell and appears on Google.",
  ],
  [
    "phone",
    "Enquiries reach you",
    "Every message says what the customer wants and goes to one list.",
  ],
  [
    "clock",
    "Your team saves time",
    "Repeated jobs are done by the system, so people can do better work.",
  ],
  [
    "signal",
    "You see what works",
    "Simple reports show what is selling and where buyers came from.",
  ],
];

function WhyItMatters() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const rotateY = useTransform(smooth, [0, 1], [-38, -8]);
  const rotateX = useTransform(smooth, [0, 1], [16, -4]);
  const y = useTransform(smooth, [0.2, 0.85], ["0%", "-62%"]);
  return (
    <section className="section why" ref={ref}>
      <div className="container why-layout">
        <div>
          <SectionHead
            title="Why it matters."
            accent="What changes for you"
            copy="Good technology should make the business easier to run, not harder."
          />
          <div className="reasons">
            {reasons.map(([icon, title, text], i) => (
              <Rise key={title} delay={i * 0.08}>
                <Icon name={icon} size={26} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Rise>
            ))}
          </div>
        </div>
        <div className="phone-stage">
          <motion.div
            className="phone"
            style={still ? { rotateY: -18, rotateX: 6 } : { rotateY, rotateX }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} style={{ transform: `translateZ(${-i * 2.4}px)` }} aria-hidden="true" />
            ))}
            <div className="phone-screen">
              <motion.img
                src="/brand/demo-property-page.webp"
                width="624"
                height="6720"
                loading="lazy"
                alt="A house page from our property demo on a phone, with price, floor plan and visit form"
                style={still ? undefined : { y }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const axes = ["Planning", "Design", "Content", "Building", "Data", "Training"];
const projects = [
  {
    name: "Website",
    values: [0.55, 0.95, 0.9, 0.6, 0.35, 0.4],
    text: "Most of the work goes into the design and the words, because the website has to win a customer’s trust quickly.",
  },
  {
    name: "Business software",
    values: [0.95, 0.6, 0.35, 0.95, 0.85, 0.85],
    text: "Most of the work goes into planning, building and training, because your team will depend on it every day.",
  },
  {
    name: "Mobile app",
    values: [0.8, 0.95, 0.45, 0.95, 0.6, 0.4],
    text: "Design and building share the work, because an app has to feel easy from the first tap.",
  },
];
const corner = (i: number, r: number) => {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return [250 + Math.cos(a) * r, 230 + Math.sin(a) * r] as const;
};
const ring = (r: number) => axes.map((_, i) => corner(i, r).join(",")).join(" ");

function Method() {
  const [active, setActive] = useState(0);
  const [values, setValues] = useState(() => axes.map(() => 0.05));
  const current = useRef(values);
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const still = useReducedMotion();
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), {
      threshold: 0.3,
    });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    const from = current.current;
    const to = projects[active].values;
    const move = animate(0, 1, {
      duration: still ? 0 : 0.9,
      ease,
      onUpdate: (t) => {
        current.current = from.map((v, i) => v + (to[i] - v) * t);
        setValues(current.current);
      },
    });
    return () => move.stop();
  }, [active, seen, still]);
  const points = values.map((v, i) => corner(i, 180 * v));
  return (
    <section className="section method">
      <div className="container">
        <SectionHead
          center
          title="How we plan the work."
          accent="Every project is different"
          copy="Choose a project to see where most of the effort goes."
        />
        <div className="method-layout" ref={ref}>
          <div>
            <div className="method-tabs" role="group" aria-label="Type of project">
              {projects.map((project, i) => (
                <button
                  key={project.name}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  {project.name}
                </button>
              ))}
            </div>
            <div className="method-text" aria-live="polite">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                {projects[active].text}
              </motion.p>
              <small>This is a guide, not a measurement. We agree the real plan with you.</small>
            </div>
          </div>
          <svg
            className="hexagon"
            viewBox="0 0 500 460"
            role="img"
            aria-label={`Where the effort goes for a ${projects[active].name.toLowerCase()}. ${projects[active].text}`}
          >
            {[60, 120, 180].map((r) => (
              <polygon key={r} className="hex-ring" points={ring(r)} />
            ))}
            {axes.map((_, i) => {
              const [x, y] = corner(i, 180);
              return <line key={i} className="hex-ring" x1="250" y1="230" x2={x} y2={y} />;
            })}
            <polygon className="hex-shape" points={points.map((p) => p.join(",")).join(" ")} />
            {points.map(([x, y], i) => (
              <circle key={i} className="hex-dot" cx={x} cy={y} r="5" />
            ))}
            {axes.map((name, i) => {
              const [x, y] = corner(i, 200);
              const side = i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end";
              return (
                <text key={name} x={x} y={y + (i === 0 ? -2 : i === 3 ? 16 : 5)} textAnchor={side}>
                  {name}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

const steps: [IconName, string, string][] = [
  ["search", "Listen", "We learn the problem and what you need."],
  ["compass", "Plan", "We agree the work, the time and the price."],
  ["layers", "Design", "You see the screens before we build."],
  ["code", "Build", "We build, test and show you progress."],
  ["users", "Hand over", "We launch it and train your team."],
];
/* Where each step sits on the curve below, as a share of its width and height. */
const curve = "M20 40C40 190 330 330 640 340S1150 320 1180 150";
const stops = [0.07, 0.3, 0.52, 0.73, 0.94];

function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const light = useRef<SVGCircleElement>(null);
  const [spots, setSpots] = useState<{ x: number; y: number }[]>([]);
  const [reached, setReached] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.65"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  useEffect(() => {
    const length = path.current!.getTotalLength();
    setSpots(stops.map((s) => path.current!.getPointAtLength(length * s)));
  }, []);
  useMotionValueEvent(smooth, "change", (v) => {
    const length = path.current!.getTotalLength();
    const at = path.current!.getPointAtLength(length * Math.max(0, Math.min(1, v)));
    light.current?.setAttribute("cx", String(at.x));
    light.current?.setAttribute("cy", String(at.y));
    setReached(stops.filter((s) => v >= s - 0.02).length - 1);
  });
  return (
    <section className="section steps">
      <div className="container">
        <SectionHead title="Five steps" accent="from idea to launch" />
        <div className="steps-stage" ref={ref}>
          <svg viewBox="0 0 1200 380" aria-hidden="true">
            <path className="steps-base" d={curve} ref={path} />
            <motion.path className="steps-light" d={curve} style={{ pathLength: smooth }} />
            <circle className="steps-spark" ref={light} r="7" cx="20" cy="40" />
          </svg>
          <ol>
            {steps.map(([icon, title, text], i) => (
              <li
                key={title}
                className={i <= reached ? "is-on" : ""}
                style={
                  spots[i] && {
                    left: `${(spots[i].x / 1200) * 100}%`,
                    top: `${(spots[i].y / 380) * 100}%`,
                  }
                }
              >
                <span className="hex">
                  <Icon name={icon} size={26} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function CountOn() {
  return (
    <section className="promise">
      <div className="container">
        <Rise className="grid-panel">
          <h2>
            What you can <span className="accent">count on</span>
          </h2>
          <ul>
            {(
              [
                ["check", "A price in writing", "You agree the work and the cost before we begin."],
                ["play", "Work you can try", "You test it on your own phone as we build."],
                [
                  "book",
                  "A lesson for your team",
                  "We show the people who will use it, step by step.",
                ],
              ] as [IconName, string, string][]
            ).map(([icon, title, text]) => (
              <li key={title}>
                <span>
                  <Icon name={icon} size={30} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}

function Results() {
  const bars = [34, 52, 44, 66, 58, 80, 72, 94];
  return (
    <section className="section results">
      <div className="container">
        <SectionHead
          title="Get found, reply faster,"
          accent="then grow"
          copy="Three things most businesses need first. Start with one, or put all three together."
        />
        <div className="results-grid">
          <Rise>
            <a href="/services#websites">
              <div className="scene scene-search" aria-hidden="true">
                <div>
                  <Icon name="search" size={18} />
                  <span>homes for sale in Abuja</span>
                </div>
                <i />
                <i />
                <i />
              </div>
              <h3>Get found</h3>
              <p>A website that shows your work and is easy to use on any phone.</p>
              <span className="more">
                Websites <Icon name="arrow" size={18} />
              </span>
            </a>
          </Rise>
          <Rise delay={0.1}>
            <a href="/services#enquiries">
              <div className="scene scene-chat" aria-hidden="true">
                <p>Hello, is House Three still available?</p>
                <p>Yes. When would you like to visit?</p>
                <p>Saturday morning, please.</p>
              </div>
              <h3>Reply faster</h3>
              <p>Enquiries come to WhatsApp and stay on one list until someone answers.</p>
              <span className="more">
                WhatsApp enquiries <Icon name="arrow" size={18} />
              </span>
            </a>
          </Rise>
          <Rise delay={0.2}>
            <a href="/services#data">
              <div className="scene scene-bars" aria-hidden="true">
                {bars.map((height, i) => (
                  <motion.i
                    key={i}
                    style={{ height: `${height}%` }}
                    initial={{ scaleY: 0.05 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.07, ease }}
                  />
                ))}
              </div>
              <h3>Then grow</h3>
              <p>A simple report shows what brings in customers, so you can do more of it.</p>
              <span className="more">
                Data and reports <Icon name="arrow" size={18} />
              </span>
            </a>
          </Rise>
        </div>
      </div>
    </section>
  );
}

const serviceIcons: Record<string, IconName> = {
  websites: "globe",
  enquiries: "phone",
  software: "code",
  "mobile-apps": "layers",
  automation: "brain",
  data: "signal",
  marketing: "compass",
  training: "book",
};

function ServiceGrid() {
  return (
    <section className="section home-services">
      <div className="container">
        <SectionHead
          center
          title="Our"
          accent="services"
          copy="One team for the website, the software behind it, the customers and the training."
        />
        <div className="hex-grid">
          {serviceList.map((service, i) => (
            <Rise key={service.id} delay={(i % 4) * 0.08}>
              <a href={`/services#${service.id}`}>
                <span className="hex">
                  <Icon name={serviceIcons[service.id]} size={28} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.need}</p>
              </a>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

const lessons = [
  "Choose a course",
  "Learn online",
  "Practise",
  "Build a project",
  "Show your work",
];

function AcademyPanel() {
  return (
    <section className="academy-band">
      <div className="container">
        <Rise className="floor-panel">
          <div className="floor" aria-hidden="true" />
          <h2>
            Nextjillion <span className="accent">Academy</span>
          </h2>
          <p>
            We are preparing courses in web development, data, design, marketing and AI. Join the
            list to hear when they open.
          </p>
          <Button href="/academy">See upcoming courses</Button>
        </Rise>
        <div className="arc">
          <svg viewBox="0 0 1000 190" aria-hidden="true">
            <motion.path
              d="M10 185Q500 -115 990 185"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.8, ease }}
            />
          </svg>
          <ol>
            {lessons.map((lesson, i) => (
              <motion.li
                key={lesson}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.22 }}
              >
                {lesson}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function WorkWithUs() {
  return (
    <section className="section ways">
      <div className="container">
        <SectionHead center title="Three ways" accent="to work with us" />
        <div className="ways-grid">
          {(
            [
              [
                "briefcase",
                "You run a business",
                "Tell us the problem you want to fix.",
                "Start a project",
                "/contact",
              ],
              [
                "book",
                "You want to learn",
                "Our courses are coming. Join the interest list.",
                "See upcoming courses",
                "/academy",
              ],
              [
                "users",
                "You want to partner",
                "Bring us into your project, or bring your skill into ours.",
                "Talk to us",
                "/contact",
              ],
            ] as [IconName, string, string, string, string][]
          ).map(([icon, title, text, action, href], i) => (
            <Rise key={title} delay={i * 0.1}>
              <a href={href}>
                <Icon name={icon} size={32} />
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="more">
                  {action} <Icon name="arrow" size={18} />
                </span>
              </a>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <Mission />
      <WhyItMatters />
      <Method />
      <Steps />
      <CountOn />
      <Results />
      <ServiceGrid />
      <AcademyPanel />
      <WorkWithUs />
      <CTA />
    </>
  );
}
