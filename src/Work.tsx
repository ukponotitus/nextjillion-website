import { Button, CTA, Hero, Icon, Rise } from "./ui";

const work = [
  {
    id: "mindra",
    name: "Mindra",
    kind: "A product we built and run",
    image: "/brand/mindra-preview.png",
    size: [1200, 630],
    alt: "Mindra: one platform to create, repurpose and publish content",
    problem:
      "Businesses and creators need to post often, but one video or idea has to be rewritten for every platform.",
    solution:
      "Mindra takes a video, sound, text or picture and turns it into posts that are ready to publish.",
    features: [
      "Writes captions and post ideas with AI",
      "Turns one long video into new formats",
      "Plans posts on a calendar",
      "Publishes to supported social platforms",
    ],
    href: "https://mindra.online",
    action: "Visit Mindra",
  },
  {
    id: "automate-ng",
    name: "Automate NG",
    kind: "A product we built",
    image: "/brand/automate-ng.webp",
    size: [1425, 600],
    alt: "Automate NG home page, with a sample WhatsApp chat answered automatically",
    problem:
      "Small businesses answer the same questions on WhatsApp all day, and some buyers wait too long.",
    solution:
      "Automate NG answers common WhatsApp messages, saves new contacts and lets the team step in from one inbox.",
    features: [
      "AI replies to common questions",
      "Set replies for chosen keywords",
      "One inbox and contact list",
      "WhatsApp and email messages to many customers",
    ],
    href: "https://automate-ng.netlify.app/",
    action: "Visit Automate NG",
  },
  {
    id: "property-demo",
    name: "Property website",
    kind: "A demo, not a client project. The company, houses and prices are samples.",
    image: "/brand/demo-property-desktop.webp",
    size: [1600, 1000],
    alt: "Demo property website showing a house at dusk with a search box and prices",
    problem:
      "Many property companies sell through WhatsApp photos. Buyers ask for the price, size and location again and again.",
    solution:
      "Each house has its own page with the price, floor plan and map. The WhatsApp message says which house the buyer wants.",
    features: [
      "A walk through the ground floor of every house",
      "Choose a house by number of bedrooms",
      "Visit requests and questions sent to WhatsApp",
      "Made for phones first",
    ],
    href: "https://demo.nextjillion.com",
    action: "Open the demo",
  },
];

export function Work() {
  return (
    <>
      <Hero
        shape="window"
        title="See what"
        accent="we have built."
        text="Two products of our own, and a demo you can open and test on your phone."
      />
      <section className="section work-list">
        <div className="container">
          {work.map((item) => (
            <article id={item.id} key={item.id}>
              <Rise>
                <a className="work-shot" href={item.href} target="_blank" rel="noreferrer">
                  <img
                    src={item.image}
                    width={item.size[0]}
                    height={item.size[1]}
                    alt={item.alt}
                    loading="lazy"
                  />
                </a>
              </Rise>
              <Rise className="work-text">
                <div>
                  <h2>{item.name}</h2>
                  <p className="work-kind">{item.kind}</p>
                  <Button href={item.href} external secondary>
                    {item.action}
                  </Button>
                </div>
                <div>
                  <h3>The problem</h3>
                  <p>{item.problem}</p>
                  <h3>What we made</h3>
                  <p>{item.solution}</p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <Icon name="check" size={18} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Rise>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
