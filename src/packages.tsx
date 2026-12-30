import type { DotShape } from "./Dots";
import { Button, CTA, Hero, Icon, type IconName, SectionHead, whatsappLink } from "./ui";

type Package = {
  path: string;
  name: string;
  short: string;
  shape: DotShape;
  title: string;
  accent: string;
  text: string;
  ask: string;
  demo?: boolean;
  listTitle: string;
  includes: [IconName, string, string][];
  facts: [string, string][];
};

export const packages: Package[] = [
  {
    path: "/real-estate",
    name: "Real estate package",
    short: "A property website, WhatsApp enquiries, a follow-up list and a monthly report.",
    shape: "house",
    title: "Never lose",
    accent: "a property enquiry.",
    text: "We set up a property website, WhatsApp enquiries and a simple monthly report, so you can see every enquiry and follow it up.",
    ask: "I run a real estate company and I’d like to know more about your package.",
    demo: true,
    listTitle: "One setup, from listing to follow-up.",
    includes: [
      [
        "globe",
        "Property website",
        "Your properties with photos, price, location and a clear way to enquire on each one.",
      ],
      [
        "phone",
        "WhatsApp enquiries",
        "Buyers message you from a listing, and the message says which property they want.",
      ],
      [
        "check",
        "Follow-up list",
        "Enquiries kept in one place, so your team knows who still needs a reply.",
      ],
      [
        "signal",
        "Monthly report",
        "See how many enquiries came in and which properties drew interest.",
      ],
      ["users", "Training", "One session with the people who will use it."],
    ],
    facts: [
      [
        "Planned time",
        "About 3 weeks from your first payment and the day we have everything we need from you.",
      ],
      [
        "What we need from you",
        "Your logo, property photos, prices and descriptions, and one person we can speak to.",
      ],
      ["Changes", "Two rounds of changes are included before the website goes live."],
      [
        "Not included",
        "Your website address (domain) and any adverts. You pay for these directly, and the domain is in your name.",
      ],
      [
        "After launch",
        "A monthly service covers hosting, small changes to properties and prices, and your report.",
      ],
    ],
  },
  {
    path: "/business-websites",
    name: "Business website",
    short: "A website that shows what you do and brings enquiries to one place.",
    shape: "window",
    title: "A website that",
    accent: "brings people to you.",
    text: "We design, write and build a website that explains what you do, works well on a phone and makes it easy to contact you.",
    ask: "I’d like a website for my business.",
    listTitle: "Everything you need to go live.",
    includes: [
      ["layers", "Design for your business", "You see how it will look before we build it."],
      [
        "globe",
        "Up to five pages",
        "For example: home, about, services, your work and contact. More pages can be added to the quote.",
      ],
      ["book", "Help with the words", "Tell us about your business and we write it clearly."],
      [
        "mail",
        "Enquiry form and WhatsApp",
        "Messages from the form are saved in a list, so none are lost.",
      ],
      [
        "search",
        "Ready for Google",
        "Page titles, descriptions and a site map, so Google can read your website.",
      ],
      ["users", "A lesson for your team", "We show you how enquiries reach you and what to do."],
    ],
    facts: [
      [
        "Planned time",
        "2 to 3 weeks from your first payment and the day we have everything we need from you.",
      ],
      [
        "What we need from you",
        "Your logo, photos, the services you offer, your contact details and one person we can speak to.",
      ],
      ["Changes", "Two rounds of changes are included before the website goes live."],
      [
        "Not included",
        "Your website address (domain), paid adverts and an online shop. We can quote for a shop separately.",
      ],
      ["After launch", "You can add our monthly support, or look after the website yourself."],
    ],
  },
  {
    path: "/workflow-automation",
    name: "Workflow automation",
    short: "One repeated job in your business, done by a system and checked by a person.",
    shape: "loop",
    title: "Stop doing the same job",
    accent: "again and again.",
    text: "Choose one job your team repeats every day. We set up a system to do it, and a person still checks what matters.",
    ask: "I’d like to automate a job in my business.",
    listTitle: "One job at a time, done properly.",
    includes: [
      ["search", "A look at how you work", "We sit with your team and find where time is lost."],
      [
        "compass",
        "A plan on one page",
        "What the system will do, what a person will do and what it will cost to run.",
      ],
      [
        "code",
        "One automation, built and tested",
        "For example: replies to common questions, payment reminders, or moving form answers into a sheet.",
      ],
      ["check", "Clear limits", "You decide what it may send alone and what needs your approval."],
      ["users", "Training", "Your team learns how to use it, check it and turn it off."],
    ],
    facts: [
      ["Planned time", "About 3 weeks for one job, after you approve the plan."],
      [
        "What we need from you",
        "Access to the tools you already use, some real examples of the job, and one person who knows it well.",
      ],
      [
        "Not included",
        "Fees charged by other companies, such as WhatsApp or an AI service. We show you these costs before you decide.",
      ],
      ["After launch", "You can add our monthly support, so someone fixes it if a tool changes."],
    ],
  },
  {
    path: "/support",
    name: "Monthly support",
    short: "Hosting, checks, fixes and small changes after your project goes live.",
    shape: "shield",
    title: "Someone to call",
    accent: "after launch.",
    text: "Websites and systems need care after they go live. For one monthly price, we look after yours.",
    ask: "I’d like to ask about monthly support.",
    listTitle: "What we do each month.",
    includes: [
      ["globe", "Hosting", "We keep your website or system online and pay the hosting bill."],
      ["check", "Checks and updates", "We test the forms and links, and install updates."],
      ["code", "Fixes", "If something we built stops working, we repair it."],
      [
        "layers",
        "Small changes",
        "New prices, photos, text or staff details. We agree the monthly amount with you.",
      ],
      ["signal", "Monthly report", "What we did, and how many enquiries came through the website."],
    ],
    facts: [
      [
        "Who it is for",
        "Projects we built. For a website built by someone else, we check it first.",
      ],
      [
        "Reply times",
        "We write the support hours and reply time into your agreement, so you know what to expect.",
      ],
      ["Not included", "New pages, new features and adverts. We give you a separate price first."],
      ["To stop", "Give us 30 days’ notice in writing. Your domain stays in your name."],
    ],
  },
];

const quoteSteps = [
  ["Tell us what you need", "Send the form or a WhatsApp message. It takes about two minutes."],
  ["We ask a few questions", "A short call or chat, so the price fits the real work."],
  ["You get it in writing", "The work, the price and the dates. You decide after you read it."],
];

export function PackagePage({ item }: { item: Package }) {
  const quote = `/contact?for=${encodeURIComponent(item.name)}`;
  return (
    <>
      <Hero shape={item.shape} title={item.title} accent={item.accent} text={item.text}>
        <Button href={quote}>Get a quote</Button>
        {item.demo ? (
          <Button href="https://demo.nextjillion.com" external secondary>
            Open the demo
          </Button>
        ) : (
          <Button href={whatsappLink(`Hello Nextjillion, ${item.ask}`)} external secondary>
            Ask on WhatsApp
          </Button>
        )}
      </Hero>
      <section className="section">
        <div className="container">
          <SectionHead title={item.listTitle} />
          <ul className="package-list">
            {item.includes.map(([icon, title, text]) => (
              <li key={title}>
                <Icon name={icon} size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section soft">
        <div className="container package-facts">
          <h2>Before you decide</h2>
          <dl>
            {item.facts.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="How to get a price" />
          <ol className="services-steps">
            {quoteSteps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="package-action">
            <Button href={quote}>Get a quote</Button>
          </div>
        </div>
      </section>
      <OtherPackages path={item.path} />
      <CTA />
    </>
  );
}

function OtherPackages({ path }: { path: string }) {
  return (
    <section className="section soft">
      <div className="container">
        <SectionHead title="Other packages" />
        <PackageRows except={path} />
      </div>
    </section>
  );
}

export function PackageRows({ except }: { except?: string }) {
  return (
    <div className="package-rows">
      {packages
        .filter((item) => item.path !== except)
        .map((item) => (
          <a href={item.path} key={item.path}>
            <h3>{item.name}</h3>
            <p>{item.short}</p>
            <Icon name="arrow" size={22} />
          </a>
        ))}
    </div>
  );
}
