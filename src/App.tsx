import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Home } from "./Home";
import {
  Button,
  CONTACT_EMAIL,
  CTA,
  Hero,
  Icon,
  LINKEDIN_URL,
  type IconName,
  SectionHead,
  WHATSAPP_DISPLAY,
  serviceList,
  whatsappLink,
} from "./ui";

const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Academy", "/academy"],
  ["Contact", "/contact"],
];

function Logo() {
  return (
    <a className="logo" href="/" aria-label="Nextjillion home">
      <img
        className="logo-symbol"
        src="/brand/nextjillion-icon.png"
        alt=""
        width="44"
        height="32"
      />
      <span className="logo-divider" aria-hidden="true" />
      <span>NEXTJILLION</span>
    </a>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <motion.header
      className="header"
      initial={{ y: -76 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-wrap">
        <Logo />
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary navigation">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={path === href || (href !== "/" && path.startsWith(href)) ? "active" : ""}
            >
              {label}
            </a>
          ))}
          <Button href="/contact">Discuss a project</Button>
        </nav>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </motion.header>
  );
}

const courses = [
  {
    slug: "frontend-web-development",
    category: "Web Development",
    title: "Frontend Web Development",
    desc: "Build polished, responsive interfaces with HTML, CSS, JavaScript and React.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "10 weeks",
    tone: "blue",
  },
  {
    slug: "backend-web-development",
    category: "Web Development",
    title: "Backend Web Development",
    desc: "Create APIs, databases and server-side applications built for real products.",
    instructor: "Instructor to be announced",
    level: "Intermediate",
    duration: "10 weeks",
    tone: "cyan",
  },
  {
    slug: "data-analysis-foundations",
    category: "Data Analysis",
    title: "Data Analysis Foundations",
    desc: "Turn raw data into useful insights with spreadsheets, SQL and visualisation.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "8 weeks",
    tone: "violet",
  },
  {
    slug: "graphic-design-essentials",
    category: "Graphic Design",
    title: "Graphic Design Essentials",
    desc: "Learn visual hierarchy, typography, colour and practical brand design.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "6 weeks",
    tone: "navy",
  },
  {
    slug: "digital-marketing-strategy",
    category: "Digital Marketing",
    title: "Digital Marketing Strategy",
    desc: "Plan campaigns, understand audiences and measure meaningful marketing results.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "6 weeks",
    tone: "coral",
  },
  {
    slug: "python-programming",
    category: "Programming",
    title: "Python Programming",
    desc: "Learn programming fundamentals and build useful applications with Python.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "8 weeks",
    tone: "green",
  },
  {
    slug: "applied-ai-essentials",
    category: "Artificial Intelligence",
    title: "Applied AI Essentials",
    desc: "Understand modern AI concepts and use intelligent tools responsibly.",
    instructor: "Instructor to be announced",
    level: "Intermediate",
    duration: "5 weeks",
    tone: "violet",
  },
  {
    slug: "ui-ux-design",
    category: "Product Design",
    title: "UI/UX & Product Design",
    desc: "Research, structure and design digital experiences people can use with confidence.",
    instructor: "Instructor to be announced",
    level: "Beginner",
    duration: "8 weeks",
    tone: "amber",
  },
];

const courseCategories = [
  {
    slug: "web-development",
    name: "Web Development",
    description: "Frontend and backend skills for building complete modern web products.",
    icon: "globe" as IconName,
  },
  {
    slug: "data-analysis",
    name: "Data Analysis",
    description: "Work with data, find patterns and communicate useful insights.",
    icon: "signal" as IconName,
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    description: "Build visual communication skills for brands, products and campaigns.",
    icon: "layers" as IconName,
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    description: "Plan and improve practical campaigns across digital channels.",
    icon: "compass" as IconName,
  },
  {
    slug: "programming",
    name: "Programming",
    description: "Develop computational thinking and practical software skills.",
    icon: "code" as IconName,
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    description: "Understand AI concepts, tools and responsible real-world applications.",
    icon: "brain" as IconName,
  },
  {
    slug: "product-design",
    name: "Product Design",
    description: "Design useful, accessible and intuitive digital experiences.",
    icon: "spark" as IconName,
  },
];

function CourseCard({ course }: { course: (typeof courses)[0] }) {
  return (
    <motion.article
      className="course-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55 }}
      whileHover={{ y: -7 }}
    >
      <div className={`course-art ${course.tone}`}>
        <span>Sample course</span>
        <Icon
          name={
            courseCategories.find((category) => category.name === course.category)?.icon || "code"
          }
          size={34}
        />
        <b>{course.category}</b>
      </div>
      <div className="course-body">
        <span className="course-category">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.desc}</p>
        <div className="course-meta">
          <span>
            <Icon name="signal" size={15} />
            {course.level}
          </span>
          <span>
            <Icon name="clock" size={15} />
            {course.duration}
          </span>
        </div>
        <div className="course-footer">
          <span>{course.instructor}</span>
          <a href={`/academy/courses/${course.slug}`}>
            View course <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function MindraPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mindra-panel ${compact ? "compact" : ""}`}>
      <div className="mindra-copy">
        <div className="mindra-logo">
          <img src="/brand/mindra-logo.png" alt="Mindra" />
        </div>
        <span className="product-label">AI content creation · Social automation</span>
        <h3>Turn one idea into content that travels further.</h3>
        <p>
          Mindra helps creators, businesses and organisations transform video, audio, text and
          images into publish-ready social content.
        </p>
        <ul>
          <li>AI-powered content creation</li>
          <li>Video repurposing</li>
          <li>Content calendar and publishing</li>
        </ul>
        <Button href="https://mindra.online" external>
          Explore Mindra
        </Button>
      </div>
      <div className="mindra-live-preview">
        <img
          src="/brand/mindra-preview.png"
          alt="Mindra interface preview: one platform to create, repurpose and publish content"
        />
        <span>Live product design from mindra.online</span>
      </div>
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink("Hello Nextjillion, I’d like to make an enquiry.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Nextjillion on WhatsApp"
    >
      <Icon name="phone" size={18} />
      <span>WhatsApp us</span>
    </a>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>We build technology and teach the skills behind it.</p>
            <a className="footer-top" href="#top" aria-label="Back to the top">
              <Icon name="chevron" size={22} />
            </a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/technology">Technology</a>
            <a href="/real-estate">For real estate</a>
            <a href="/products">Products</a>
          </div>
          <div>
            <h4>Academy</h4>
            <a href="/academy">All courses</a>
            <a href="/academy/categories/web-development">Web development</a>
            <a href="/academy/categories/data-analysis">Data analysis</a>
            <a href="/academy/categories/graphic-design">Graphic design</a>
            <a href="/academy/categories/digital-marketing">Digital marketing</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a
              href={whatsappLink("Hello Nextjillion, I’d like to make an enquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              {WHATSAPP_DISPLAY}
            </a>
            <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>Okada Junction, Katampe1 Mpape, Amac, Abuja, FCT</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nextjillion. All rights reserved.</span>
          <div>
            <a href="#">Privacy policy</a>
            <a href="#">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function About() {
  const values = [
    ["Innovation", "Explore better ways to solve real problems."],
    ["Integrity", "Build trust through honesty and responsible action."],
    ["Excellence", "Take pride in thoughtful, high-quality work."],
    ["Learning", "Stay curious and keep moving forward."],
    ["Collaboration", "Create stronger outcomes together."],
    ["Impact", "Focus on work that creates meaningful value."],
  ];
  return (
    <>
      <Hero
        shape="logo"
        title="Building"
        accent="what comes next."
        text="Nextjillion exists to build useful technology, develop innovative digital products and help people become active participants in the evolving digital economy."
      />
      <section className="section">
        <div className="container story-grid">
          <div>
            <h2>
              Two connected ideas.
              <br />
              One clear purpose.
            </h2>
          </div>
          <div className="story-copy">
            <p>
              Nextjillion is a technology company built around two connected areas of focus:
              building technology and developing people through education.
            </p>
            <p>
              Our technology work transforms ideas and operational challenges into digital
              solutions. Our academy helps people build the practical skills to participate in that
              same future.
            </p>
            <p>
              Together, they create a company that doesn’t simply deliver software—it grows the
              capability to imagine, build and improve what comes next.
            </p>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container mission-grid">
          <article>
            <span>Mission</span>
            <h3>
              Build practical technology solutions and provide accessible, relevant education that
              helps businesses and people move forward.
            </h3>
          </article>
          <article>
            <span>Vision</span>
            <h3>
              Become a globally recognised technology company that creates valuable products, solves
              meaningful problems and develops the next generation of technology talent.
            </h3>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Values for work that matters." />
          <div className="value-list">
            {values.map(([a, b], i) => (
              <div key={a}>
                <span>0{i + 1}</span>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section architecture">
        <div className="container">
          <SectionHead
            title="Designed to grow without losing focus."
            copy="One parent brand connects our technology capabilities, owned products and practical education."
            center
          />
          <div className="arch-map">
            <div className="arch-root">
              <Logo />
              <span>Building Technology. Developing People.</span>
            </div>
            <div className="arch-lines" />
            <div className="arch-branches">
              <article>
                <Icon name="code" />
                <h3>Technologies</h3>
                <p>Web, mobile, AI, automation and digital solutions.</p>
              </article>
              <article className="product">
                <span className="mindra-mini">m</span>
                <h3>Mindra</h3>
                <p>An owned AI content product within our portfolio.</p>
              </article>
              <article>
                <Icon name="book" />
                <h3>Academy</h3>
                <p>Courses, programming, AI and digital skills.</p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Services() {
  const [openId, setOpenId] = useState(
    () =>
      serviceList.find((service) => `#${service.id}` === window.location.hash)?.id ??
      serviceList[0].id,
  );
  useEffect(() => {
    let timer = 0;
    const show = () => {
      const id = window.location.hash.slice(1);
      if (!serviceList.some((service) => service.id === id)) return;
      setOpenId(id);
      // Wait for the row to finish opening before moving to it.
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
        600,
      );
    };
    show();
    window.addEventListener("hashchange", show);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", show);
    };
  }, []);
  return (
    <>
      <section className="services-hero">
        <div className="container services-hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1>
              What does your <span className="accent">business need?</span>
            </h1>
            <p>
              We build websites, software and apps, and we help you get customers and train your
              team.
            </p>
            <div className="hero-actions">
              <Button
                href={whatsappLink("Hello Nextjillion, I’d like to discuss a service.")}
                external
              >
                Chat on WhatsApp
              </Button>
              <Button href="#services" secondary>
                See all services
              </Button>
            </div>
          </motion.div>
          <motion.figure
            className="services-work"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              className="services-work-desktop"
              src="/brand/demo-property-desktop.webp"
              width="1600"
              height="1000"
              alt="Demo property website on a computer: a house at dusk with a search box and prices"
            />
            <motion.img
              className="services-work-phone"
              src="/brand/demo-property-phone.webp"
              width="520"
              height="1040"
              alt="The same demo website on a phone, showing one house and its price"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <figcaption>
              A demo property website we built. The houses and prices are samples.
            </figcaption>
          </motion.figure>
        </div>
      </section>
      <section className="section services-section" id="services">
        <div className="container">
          <SectionHead
            title="Choose the problem you want to fix."
            copy="Open one to see what we do and what you get."
          />
          <div className="need-list">
            {serviceList.map((service) => {
              const open = openId === service.id;
              return (
                <article
                  className={`need ${open ? "is-open" : ""}`}
                  id={service.id}
                  key={service.id}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${service.id}-details`}
                      onClick={() => setOpenId(open ? "" : service.id)}
                    >
                      <span className="need-title">{service.title}</span>
                      <span className="need-quote">{service.need}</span>
                      <Icon name="chevron" size={22} />
                    </button>
                  </h3>
                  <div className="need-details" id={`${service.id}-details`} inert={!open}>
                    <div>
                      <div className="need-body">
                        <div>
                          <p>{service.text}</p>
                          <div className="need-actions">
                            <Button
                              href={whatsappLink(`Hello Nextjillion, ${service.ask}`)}
                              external
                            >
                              Ask about this
                            </Button>
                            {service.id === "training" && (
                              <Button href="/academy" secondary>
                                See the courses
                              </Button>
                            )}
                          </div>
                        </div>
                        <div>
                          <h4>What you get</h4>
                          <ul>
                            {service.gets.map((item) => (
                              <li key={item}>
                                <Icon name="check" size={18} />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container services-estate">
          <h2>Do you sell or rent property?</h2>
          <div>
            <p>
              We have one package for real estate companies: a property website, WhatsApp enquiries,
              a follow-up list and a monthly report.
            </p>
            <Button href="/real-estate">See the real estate package</Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="How we start" />
          <ol className="services-steps">
            {[
              ["Tell us the problem", "Send a WhatsApp message or fill in the contact form."],
              ["Agree the work and price", "You get both in writing before we begin."],
              ["See it as we build", "You check the work and ask for changes before it goes live."],
            ].map(([title, text], i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Technology() {
  const detailed = [
    [
      "Custom Software Development",
      "Software applications designed around specific business requirements—not generic workarounds.",
      "code",
    ],
    [
      "Web Application Development",
      "Modern web platforms, operational dashboards, portals and responsive business applications.",
      "globe",
    ],
    [
      "Mobile Application Development",
      "Purposeful iOS and Android applications designed for performance, usability and reliable everyday use.",
      "phone",
    ],
    [
      "AI & Automation",
      "AI integrations, intelligent applications and workflow automation that improve how work gets done.",
      "brain",
    ],
    [
      "Digital Product Development",
      "Product discovery, MVP development, product engineering and considered continuous improvement.",
      "layers",
    ],
    [
      "Technology Consulting",
      "Technical strategy, architecture guidance and practical implementation support.",
      "compass",
    ],
  ];
  return (
    <>
      <Hero
        shape="code"
        title="We turn ideas"
        accent="into technology."
        text="From web and mobile applications to AI-powered systems, we help organisations transform ideas and operational challenges into useful digital solutions."
      >
        <Button href="/contact">Discuss your project</Button>
        <Button href="/real-estate" secondary>
          For real estate companies
        </Button>
      </Hero>
      <section className="section">
        <div className="container">
          <SectionHead
            title="Technology built around real needs."
            copy="We work from the problem outward, bringing product thinking, design and engineering together."
          />
          <div className="detailed-services">
            {detailed.map(([title, text, icon], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <div className="detail-icon">
                  <Icon name={icon as IconName} size={28} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Icon name="arrow" />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <SectionHead
            title="A clear path from problem to product."
            copy="A collaborative process designed to reduce uncertainty, maintain momentum and create better outcomes."
          />
          <div className="process-grid">
            {[
              ["Discovery", "Understand the problem and requirements."],
              ["Planning", "Define the approach and project scope."],
              ["Design", "Create user-focused experiences."],
              ["Development", "Build, test and refine the solution."],
              ["Delivery", "Deploy, support and improve."],
            ].map(([a, b], i) => (
              <div key={a}>
                <b>0{i + 1}</b>
                <i />
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function RealEstate() {
  const enquiry = whatsappLink(
    "Hello Nextjillion, I run a real estate company and I’d like to see a demo.",
  );
  return (
    <>
      <Hero
        shape="house"
        title="Never lose"
        accent="a property enquiry."
        text="We set up a property listing website, WhatsApp enquiry capture and a simple monthly report, so you can see every enquiry and follow it up."
      >
        <Button href={enquiry} external>
          Ask for a demo
        </Button>
        <Button href="/contact" secondary>
          Send an enquiry
        </Button>
      </Hero>
      <section className="section">
        <div className="container">
          <SectionHead
            title="One setup, from listing to follow-up."
            copy="Everything is set up for you and explained to your team."
          />
          <div className="detailed-services">
            {[
              [
                "Property listing website",
                "Your properties with photos, price, location and a clear way to enquire on each one.",
                "globe",
              ],
              [
                "WhatsApp enquiry capture",
                "Buyers message you from a listing, and the message says which property they want.",
                "phone",
              ],
              [
                "Follow-up list",
                "Enquiries kept in one place, so your team knows who still needs a reply.",
                "check",
              ],
              [
                "Monthly lead report",
                "See how many enquiries came in, where they came from and which properties drew interest.",
                "signal",
              ],
            ].map(([title, text, icon], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <div className="detail-icon">
                  <Icon name={icon as IconName} size={28} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Products() {
  return (
    <>
      <Hero
        shape="play"
        title="Technology products"
        accent="that solve real problems."
        text="We develop and operate digital products that make useful technology more accessible and practical."
      />
      <section className="section">
        <div className="container">
          <SectionHead
            title="Meet Mindra."
            copy="A focused AI workspace for turning ideas and source material into content ready for the channels that matter."
          />
          <MindraPanel />
        </div>
      </section>
      <section className="section soft">
        <div className="container product-features">
          <SectionHead title="Create once. Repurpose intelligently." />
          <div>
            {[
              ["spark", "Create with AI", "Generate captions, ideas and useful social content."],
              ["play", "Repurpose media", "Turn video, audio, text and images into new formats."],
              ["layers", "Plan content", "Organise ideas in a practical content calendar."],
              ["globe", "Publish", "Schedule and publish on supported social platforms."],
            ].map(([icon, a, b]) => (
              <article key={a}>
                <Icon name={icon as IconName} />
                <h3>{a}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="product-future">
        <div className="container">
          <span>OUR PRODUCT PORTFOLIO</span>
          <h2>Built to expand with the problems we solve.</h2>
          <p>
            Mindra is our first featured product. This portfolio is intentionally designed to
            welcome future Nextjillion products without diluting the parent brand.
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Academy() {
  const categories = ["All", ...courseCategories.map((category) => category.name)];
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () =>
      courses.filter(
        (c) =>
          (active === "All" || c.category === active) &&
          c.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [active, search],
  );
  return (
    <>
      <Hero
        shape="cap"
        title="Build skills"
        accent="that move you forward."
        text="Learn technology through practical courses designed to help you understand concepts, develop useful skills and build real-world projects."
      >
        <Button href="#catalogue">Explore courses</Button>
      </Hero>
      <section className="section" id="catalogue">
        <div className="container">
          <SectionHead
            title="Choose a direction. Build practical ability."
            copy="Each learning area has its own page, giving every discipline room for focused courses and future learning paths."
          />
          <div className="category-page-grid">
            {courseCategories.map((category) => (
              <a href={`/academy/categories/${category.slug}`} key={category.slug}>
                <Icon name={category.icon} size={25} />
                <span>{category.name}</span>
                <p>{category.description}</p>
                <i>
                  View learning area <Icon name="arrow" size={15} />
                </i>
              </a>
            ))}
          </div>
          <div className="split-head">
            <SectionHead
              title="Find your next learning path."
              copy="Prototype courses below demonstrate the catalogue experience and can be replaced when final course content is supplied."
            />
            <div className="search-box">
              <Icon name="search" size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses"
                aria-label="Search courses"
              />
            </div>
          </div>
          <div className="filter-row" aria-label="Course categories">
            {categories.map((c) => (
              <button key={c} className={active === c ? "active" : ""} onClick={() => setActive(c)}>
                {c}
              </button>
            ))}
          </div>
          {filtered.length ? (
            <div className="course-grid academy-grid">
              {filtered.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={30} />
              <h3>No courses found</h3>
              <p>Try a different search or category.</p>
            </div>
          )}
        </div>
      </section>
      <section className="section dark-section benefits">
        <div className="container">
          <SectionHead title="Learning designed for doing." />
          <div className="benefit-grid">
            {[
              "Practical, project-based learning",
              "Structured learning paths",
              "Technology-focused instruction",
              "Skills for real projects",
              "Portfolio-building opportunities",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <Icon name="check" />
                <h3>{x}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function CategoryPage({ slug }: { slug: string }) {
  const category = courseCategories.find((item) => item.slug === slug);
  if (!category) return <NotFound />;
  const categoryCourses = courses.filter((course) => course.category === category.name);
  return (
    <>
      <section className="category-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/academy">Academy</a>
            <span>/</span>
            <span>{category.name}</span>
          </div>
          <div className="category-hero-content">
            <div className="category-hero-icon">
              <Icon name={category.icon} size={34} />
            </div>
            <h1>{category.name}</h1>
            <p>{category.description}</p>
            <Button href="#category-courses">Browse courses</Button>
          </div>
        </div>
      </section>
      <section className="section" id="category-courses">
        <div className="container">
          <SectionHead
            title={`Learn ${category.name.toLowerCase()} by building.`}
            copy="These editable course pages demonstrate how this learning area can grow as final curriculum and instructor details are supplied."
          />
          <div className="course-grid">
            {categoryCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
          {categoryCourses.length === 1 && (
            <div className="category-coming">
              More {category.name.toLowerCase()} courses can be added here without redesigning the
              academy.
            </div>
          )}
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <SectionHead title="Other learning areas." />
          <div className="category-link-row">
            {courseCategories
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <a href={`/academy/categories/${item.slug}`} key={item.slug}>
                  {item.name} <Icon name="arrow" size={15} />
                </a>
              ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

function CourseDetail({ slug }: { slug: string }) {
  const course = courses.find((c) => c.slug === slug) || courses[0];
  const modules = [
    [
      "Getting Started",
      "Set up your tools and understand the core ideas behind the course.",
      "4 lessons",
    ],
    [
      "Core Concepts",
      "Build a strong understanding through guided practical exercises.",
      "6 lessons",
    ],
    [
      "Applying Your Skills",
      "Use what you have learned to solve structured challenges.",
      "5 lessons",
    ],
    [
      "Practical Project",
      "Bring the skills together in a complete portfolio-ready project.",
      "4 lessons",
    ],
  ];
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="course-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/academy">Academy</a>
            <span>/</span>
            <a
              href={`/academy/categories/${courseCategories.find((item) => item.name === course.category)?.slug}`}
            >
              {course.category}
            </a>
          </div>
          <div className="course-hero-grid">
            <div>
              <h1>{course.title}</h1>
              <p>
                {course.desc} This page is an editable prototype until final curriculum and
                enrolment details are supplied.
              </p>
              <div className="course-hero-meta">
                <span>
                  <Icon name="signal" />
                  {course.level}
                </span>
                <span>
                  <Icon name="clock" />
                  {course.duration}
                </span>
                <span>
                  <Icon name="globe" />
                  Online
                </span>
              </div>
              <Button href="#enrol">Enrol now</Button>
            </div>
            <div className={`course-video ${course.tone}`}>
              <button aria-label="Play course introduction placeholder">
                <Icon name="play" size={48} />
              </button>
              <span>Course introduction placeholder</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container course-layout">
          <main>
            <SectionHead title="What you’ll learn." />
            <p>
              This sample course is structured to turn foundational understanding into practical
              ability through guided exercises and a complete project.
            </p>
            <div className="outcomes">
              {[
                "Understand the course’s core concepts",
                "Apply skills through focused exercises",
                "Build a practical end-to-end project",
                "Develop a foundation for further learning",
              ].map((x) => (
                <div key={x}>
                  <Icon name="check" size={18} />
                  {x}
                </div>
              ))}
            </div>
            <div className="curriculum">
              <SectionHead title="Course modules." />
              <div>
                {modules.map((m, i) => (
                  <article key={m[0]} className={open === i ? "open" : ""}>
                    <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                      <span>0{i + 1}</span>
                      <div>
                        <h3>{m[0]}</h3>
                        <small>{m[2]}</small>
                      </div>
                      <Icon name="chevron" />
                    </button>
                    {open === i && <p>{m[1]}</p>}
                  </article>
                ))}
              </div>
            </div>
          </main>
          <aside id="enrol">
            <span>Course details</span>
            <dl>
              <div>
                <dt>Instructor</dt>
                <dd>{course.instructor}</dd>
              </div>
              <div>
                <dt>Level</dt>
                <dd>{course.level}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{course.duration}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>Online learning</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>To be announced</dd>
              </div>
            </dl>
            <Button href="/contact">Enquire to enrol</Button>
            <small>Enrolment is not yet connected to a learning platform.</small>
          </aside>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <SectionHead title="Related sample courses." />
          <div className="course-grid">
            {courses
              .filter((c) => c.slug !== course.slug)
              .slice(0, 3)
              .map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "whatsapp" | "email" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    ["name", "email", "type", "subject", "message"].forEach((k) => {
      if (!String(form.get(k) || "").trim()) next[k] = "This field is required.";
    });
    if (form.get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(form.get("email"))))
      next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      return;
    }
    const value = (key: string) => String(form.get(key) || "").trim();
    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      value("organisation") ? `Organisation: ${value("organisation")}` : null,
      `Enquiry type: ${value("type")}`,
      `Subject: ${value("subject")}`,
      "",
      value("message"),
    ]
      .filter((line) => line !== null)
      .join("\n");
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === "email") {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body)}`;
      setStatus("email");
    } else {
      window.open(whatsappLink(body), "_blank", "noopener");
      setStatus("whatsapp");
    }
  }
  return (
    <>
      <Hero
        shape="chat"
        title="Let’s create"
        accent="something meaningful."
        text="Whether you’re looking to build a software solution, explore a partnership or learn with Nextjillion Academy, we’d like to hear from you."
      />
      <section className="section contact-section">
        <div className="container">
          <div className="contact-paths">
            {[
              [
                "briefcase",
                "Business & software",
                "Web and mobile development, AI, automation and technology solutions.",
                "Discuss a project",
              ],
              [
                "book",
                "Academy enquiries",
                "Help with online courses, learning paths and enrolment.",
                "Ask about courses",
              ],
              [
                "users",
                "Partnerships",
                "Collaboration and strategic partnership opportunities.",
                "Explore partnerships",
              ],
            ].map(([icon, a, b, c]) => (
              <article key={a}>
                <Icon name={icon as IconName} />
                <h3>{a}</h3>
                <p>{b}</p>
                <a href="#contact-form">
                  {c}
                  <Icon name="arrow" size={16} />
                </a>
              </article>
            ))}
          </div>
          <div className="contact-grid" id="contact-form">
            <div>
              <h2>Tell us what you’re thinking.</h2>
              <p>
                Tell us what you want to build, learn or explore. Your message opens in WhatsApp or
                your email app, ready for you to send.
              </p>
              <div className="contact-note">
                <Icon name="phone" />
                <div>
                  <b>WhatsApp</b>
                  <a
                    href={whatsappLink("Hello Nextjillion, I’d like to make an enquiry.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="contact-note">
                <Icon name="mail" />
                <div>
                  <b>Email</b>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </div>
              </div>
              <div className="contact-note">
                <Icon name="compass" />
                <div>
                  <b>Registered company address</b>
                  <span>Okada Junction, Katampe1 Mpape, Amac, Abuja, FCT</span>
                </div>
              </div>
            </div>
            <form onSubmit={submit} noValidate>
              <div className="field-row">
                <Field name="name" label="Full name" error={errors.name} />
                <Field name="email" label="Email address" type="email" error={errors.email} />
              </div>
              <Field name="organisation" label="Organisation" optional />
              <label className={errors.type ? "invalid" : ""}>
                Enquiry type
                <select name="type" defaultValue="">
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  {serviceList.map((service) => (
                    <option key={service.id}>{service.title}</option>
                  ))}
                  <option>Real Estate Package</option>
                  <option>Partnership</option>
                  <option>General Enquiry</option>
                </select>
                {errors.type && <small>{errors.type}</small>}
              </label>
              <Field name="subject" label="Subject" error={errors.subject} />
              <label className={errors.message ? "invalid" : ""}>
                Message
                <textarea name="message" rows={5} placeholder="How can we help?" />
                {errors.message && <small>{errors.message}</small>}
              </label>
              <div className="submit-row">
                <button className="submit-button" type="submit" value="whatsapp">
                  Send on WhatsApp
                  <Icon name="phone" size={18} />
                </button>
                <button className="submit-button submit-secondary" type="submit" value="email">
                  Send by email
                  <Icon name="mail" size={18} />
                </button>
              </div>
              {(status === "whatsapp" || status === "email") && (
                <div className="form-success" role="status">
                  {status === "whatsapp"
                    ? "Your message is ready in WhatsApp. Press send there to reach us."
                    : "Your message is ready in your email app. Press send there to reach us."}{" "}
                  If nothing opened, message {WHATSAPP_DISPLAY} or email {CONTACT_EMAIL}.
                </div>
              )}
              {status === "error" && Object.keys(errors).length > 0 && (
                <div className="form-error">Please review the highlighted fields.</div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  name,
  label,
  type = "text",
  optional,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  optional?: boolean;
  error?: string;
}) {
  return (
    <label className={error ? "invalid" : ""}>
      {label}
      {optional && <span> (optional)</span>}
      <input name={name} type={type} />
      {error && <small>{error}</small>}
    </label>
  );
}

function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>This page is still taking shape.</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Button href="/">Return home</Button>
    </section>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 130, damping: 24, mass: 0.25 });
  useEffect(() => {
    if (path === "/") {
      document.title = "Nextjillion — Building Technology. Developing People.";
      return;
    }
    const pageName = path.startsWith("/academy/courses/")
      ? "Course Details"
      : path === "/real-estate"
        ? "For Real Estate Companies"
        : path
            .split("/")
            .filter(Boolean)
            .map((part) => part[0].toUpperCase() + part.slice(1))
            .join(" · ");
    document.title = `${pageName} — Nextjillion`;
  }, [path]);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (
        !a ||
        a.target ||
        a.origin !== window.location.origin ||
        (a.hash && a.pathname === window.location.pathname)
      )
        return;
      e.preventDefault();
      history.pushState({}, "", a.href);
      setPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const pop = () => setPath(window.location.pathname);
    document.addEventListener("click", click);
    window.addEventListener("popstate", pop);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("popstate", pop);
    };
  }, []);
  let page: ReactNode;
  if (path === "/") page = <Home />;
  else if (path === "/about") page = <About />;
  else if (path === "/services") page = <Services />;
  else if (path === "/technology") page = <Technology />;
  else if (path === "/real-estate") page = <RealEstate />;
  else if (path === "/products") page = <Products />;
  else if (path === "/academy") page = <Academy />;
  else if (path.startsWith("/academy/courses/"))
    page = <CourseDetail slug={path.split("/").pop() || ""} />;
  else if (path.startsWith("/academy/categories/"))
    page = <CategoryPage slug={path.split("/").pop() || ""} />;
  else if (path === "/contact") page = <Contact />;
  else page = <NotFound />;
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
      <Header path={path} />
      <AnimatePresence mode="wait">
        <motion.main
          key={path}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}

export default App;
