import type { ReactNode } from "react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "./ui";

const UPDATED = "31 December 2026";
const ADDRESS = "Okada Junction, Katampe 1, Mpape, Abuja, FCT, Nigeria";

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="legal">
      <div className="container">
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-date">Last updated: {UPDATED}</p>
        <div className="legal-body">{children}</div>
      </div>
    </section>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="This page explains what information we collect on nextjillion.com, why we need it and what you can ask us to do with it."
    >
      <h2>Who we are</h2>
      <p>
        Nextjillion Limited (RC 10009561), {ADDRESS}. We decide how the information described here
        is used. For any privacy question, email <Mail />.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiry form:</strong> your name, your phone number or email address, your
          business name if you give it, what you need and your message.
        </li>
        <li>
          <strong>Academy interest list:</strong> your name, your phone number or email address and
          the course you chose.
        </li>
        <li>
          <strong>WhatsApp and email:</strong> your number or address and what you write to us.
        </li>
        <li>
          <strong>Technical information:</strong> our hosting company handles your internet (IP)
          address and browser details to show you the website and to stop spam and attacks. We do
          not add your IP address to your enquiry.
        </li>
        <li>
          <strong>Visit information, only if you accept:</strong> the pages you open, how you found
          us, your device and browser type, your approximate location, and whether you tapped a
          WhatsApp link or sent a form. We do not send Google Analytics your name, phone number,
          email address or message.
        </li>
      </ul>
      <p>Please do not send passwords, bank card details or ID documents through the form.</p>
      <h2>Why we use it</h2>
      <p>
        We use your details to answer you, prepare a quote, or tell you when a course opens. We do
        this because you asked us to. We also keep a record of enquiries so that we can follow them
        up. We use visit information to see which pages help people and to improve the website. We
        do not sell your information, and we do not use it for adverts.
      </p>
      <h2>Who can see it</h2>
      <p>
        Members of our team who deal with enquiries can see it. These companies also handle it for
        us:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> hosts this website, stores the enquiry list and passes on our
          email.
        </li>
        <li>
          <strong>Google (Gmail)</strong> receives our email, including a copy of each enquiry.
        </li>
        <li>
          <strong>Google Analytics</strong> counts visits to this website, only if you accept.
        </li>
        <li>
          <strong>WhatsApp (Meta)</strong> carries messages if you choose to write to us there.
        </li>
      </ul>
      <p>
        These companies may store information outside Nigeria. We may also share information if the
        law requires it.
      </p>
      <h2>How long we keep it</h2>
      <p>
        If you do not become a customer, your entry on our enquiry list is deleted 12 months after
        we last updated it. If you become a customer, we keep the records we need for our work,
        accounts and tax. We delete emails and WhatsApp messages when we no longer need them, or
        when you ask.
      </p>
      <h2>Your rights</h2>
      <p>
        Under the Nigeria Data Protection Act 2023, you can ask to see your information, correct it,
        delete it, receive a copy or stop us using it. Email <Mail /> or message us on{" "}
        <a
          href={whatsappLink("Hello Nextjillion, I have a question about my personal information.")}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
        . We may ask a question to confirm who you are. If you are not happy with our answer, you
        can complain to the{" "}
        <a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">
          Nigeria Data Protection Commission
        </a>
        .
      </p>
      <h2>Cookies</h2>
      <p>
        We ask before we use Google Analytics cookies. If you refuse, Google Analytics does not load
        and the website works the same. If you accept, its cookies (their names start with “_ga”)
        stay on your device for up to 12 months. We do not use advertising cookies.
      </p>
      <p>
        We save your answer in your browser and ask again after 12 months. To change it at any time,
        press “Cookie choice” at the bottom of any page. Our hosting company may also set a cookie
        if it needs to check that a visitor is not a robot.
      </p>
      <h2>Children</h2>
      <p>
        If you are under 18, please ask a parent or guardian to contact us for you. If a child has
        sent us information, tell us and we will delete it.
      </p>
      <h2>Our other websites</h2>
      <p>
        Mindra, Automate NG and other websites we link to have their own privacy policies. This page
        covers nextjillion.com only.
      </p>
      <h2>Changes to this page</h2>
      <p>If we change this policy, we will put the new version here and change the date above.</p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      intro="These terms apply when you use nextjillion.com. Paid work has its own written agreement."
    >
      <h2>Who we are</h2>
      <p>
        This website belongs to Nextjillion Limited (RC 10009561), {ADDRESS}. You can reach us at{" "}
        <Mail /> or {WHATSAPP_DISPLAY}.
      </p>
      <h2>Using this website</h2>
      <p>
        You may read this website, share links to it and contact us through it. Please do not send
        false details or spam, try to break into the website, or stop other people from using it.
      </p>
      <h2>Enquiries and quotes</h2>
      <p>
        Sending an enquiry is free and does not mean that you must buy anything. The packages and
        times on this website are a guide. The work, price and dates become fixed only when you and
        Nextjillion agree them in writing.
      </p>
      <h2>Paid projects and support</h2>
      <p>
        Each project has a written agreement that covers the work, payments, changes, ownership and
        how either side can end it. If that agreement says something different from this page, the
        agreement applies.
      </p>
      <h2>Academy</h2>
      <p>
        The courses shown are planned and are not open yet. Joining an interest list is free. It
        does not reserve a place or promise a start date. We will share the price, dates and course
        terms before anyone pays.
      </p>
      <h2>Demos</h2>
      <p>
        Our demo websites show what we can build. The companies, properties and prices in them are
        samples and are not for sale.
      </p>
      <h2>Our content</h2>
      <p>
        The Nextjillion name, logo, text and designs on this website belong to us or are used with
        permission. Please ask before you copy them for business use.
      </p>
      <h2>Other websites</h2>
      <p>
        We link to other websites and to WhatsApp. Their owners are responsible for them, and their
        own terms apply.
      </p>
      <h2>Our responsibility</h2>
      <p>
        We try to keep this website correct and working, but we cannot promise that it will always
        be available or free of mistakes. Please speak to us before you make a business decision
        based only on what you read here. Nothing in these terms removes rights that the law gives
        you.
      </p>
      <h2>Law</h2>
      <p>The laws of the Federal Republic of Nigeria apply to these terms.</p>
      <h2>Changes to this page</h2>
      <p>If we change these terms, we will put the new version here and change the date above.</p>
    </LegalPage>
  );
}
