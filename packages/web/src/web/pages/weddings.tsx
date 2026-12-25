import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { money, products, storeUrl, whatsapp } from "../lib/catalogue";
import "../weddings.css";

export const weddingMeta = {
  title: "Wedding Sparkling Grape Juice Cape Town | The Sparkle Bubbly",
  description:
    "Plan wedding and event pours with alcohol-free sparkling grape juice in Cape Town. Halaal-certified 750ml bottles, cans and cases. Get a quote.",
};

export const weddingFaqs: [string, string][] = [
  [
    "Do you deliver sparkling grape juice to wedding venues in Cape Town?",
    "We are based in Hagley, Cape Town, and arrange courier delivery. Delivery charges and timing depend on your venue and order size. Confirm them with us on WhatsApp or in our Take App store before you pay. See our shipping policy for details.",
  ],
  [
    "Is the range Halaal-certified and alcohol-free?",
    "Yes. Every pour is alcohol-free, so all guests can join the toast. Our 750 ml celebration bottles are Halaal-certified. Check the label on each bottle for the certification marks.",
  ],
  [
    "How many bottles do I need for 100 wedding guests?",
    "It depends on the pour. Our estimator plans on 5 flutes (150 ml each) per 750 ml bottle. For 100 guests with one flute each, you need 20 bottles, which is 4 cases of 6. Open the flute and case estimator on the home page to try your own guest count and pour.",
  ],
  [
    "Can I order a mix of red and white cases?",
    "Yes. You can order any mix of red and white grape juice, bottles and cans. Choose your products in our Take App store, or send your list to us on WhatsApp for a bulk quotation.",
  ],
  [
    "How far in advance should I order for my wedding?",
    "We do not set a fixed lead time. Delivery timing depends on stock and your venue. Send your date, venue and guest count to us on WhatsApp, and we will confirm what is possible before you order.",
  ],
  [
    "Are the case prices on this page final?",
    "No. Prices on this website are indicative. Current prices, stock, delivery charges and your final total are confirmed in our Take App store or in your WhatsApp quote.",
  ],
];

const reasons = [
  [
    "Everyone joins the toast",
    "Every pour is alcohol-free, so no guest has to sit this one out.",
  ],
  [
    "Halaal-certified celebration bottles",
    "Our 750 ml celebration bottles are Halaal-certified. Check the label on each bottle.",
  ],
  [
    "A real champagne moment",
    "Cork-finish red and white sparkling grape juice in 750 ml bottles, made for flutes.",
  ],
  [
    "Easy planning",
    "Cases of six, a flute estimator and a bulk quote on WhatsApp.",
  ],
];

const steps = [
  "Choose your red and white bottles or cans, and count the cases you need. Our flute and case estimator helps.",
  "Send your date, venue, guest count and list to us on WhatsApp for a bulk quote.",
  "Complete your order in our Take App store. Final prices and delivery are confirmed there.",
];

export default function Weddings() {
  useEffect(() => {
    document.title = weddingMeta.title;
  }, []);
  const celebration = products.filter((p) => p.type === "celebration");
  const portable = products.filter((p) => p.type === "portable");
  const bottlePrice = products.find((p) => p.id === "mcgregor-white")?.price ?? 450;
  // 120 guests, one flute each: 5 flutes per 750 ml bottle, 6 bottles per case.
  const exampleBottles = Math.ceil((120 * 1) / 5);
  const exampleCases = Math.ceil(exampleBottles / 6);
  const examplePrice = exampleCases * bottlePrice;

  return (
    <div className="events-page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="legal-header">
        <a href="/" className="brand" aria-label="The Sparkle Bubbly home">
          <span className="brand-the">THE</span>
          <span className="brand-name">
            Sparkle<span className="brand-star">✧</span>
          </span>
          <span className="brand-bubbly">B U B B L Y</span>
        </a>
        <a href="/" className="legal-back">
          ← Back to the shop
        </a>
      </header>
      <main className="events-main" id="main">
        <div className="events-hero">
          <p className="eyebrow">WEDDINGS &amp; EVENTS · CAPE TOWN</p>
          <h1>
            Sparkling grape juice for <em>weddings and events</em> in Cape Town
          </h1>
          <p>
            Plan a toast that includes every guest. The Sparkle Bubbly brings alcohol-free, Halaal
            sparkling red and white grape juice to weddings, receptions and celebrations across
            Cape Town.
          </p>
          <div className="events-actions">
            <a
              className="button button-dark"
              href={whatsapp(
                "Hello The Sparkle Bubbly! I am planning a wedding or event and would like a quote.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MessageCircle size={17} />
            </a>
            <a className="button button-outline" href="/#estimator">
              Plan your pour
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <section className="events-section" aria-labelledby="events-why">
          <h2 id="events-why">Why couples choose The Sparkle Bubbly</h2>
          <ul className="events-cards">
            {reasons.map(([title, text]) => (
              <li className="events-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="events-section" aria-labelledby="events-pour">
          <h2 id="events-pour">Which pour for which moment</h2>
          <p>
            Offer both red and white so every guest can choose. Every case holds six units, and all
            prices below are indicative.
          </p>
          <div className="events-groups">
            <div className="events-group">
              <h3>The toast and the table</h3>
              <span>750 ml cork-finish bottles · Six per case</span>
              {celebration.map((p) => (
                <div className="events-product" key={p.id}>
                  <div>
                    <strong>
                      {p.brand} {p.name}
                    </strong>
                    <span>{p.size}</span>
                  </div>
                  <b>{money(p.price)} / case</b>
                </div>
              ))}
            </div>
            <div className="events-group">
              <h3>Welcome drinks and favours</h3>
              <span>Small formats · Six per case</span>
              {portable.map((p) => (
                <div className="events-product" key={p.id}>
                  <div>
                    <strong>
                      {p.brand} {p.name}
                    </strong>
                    <span>{p.size}</span>
                  </div>
                  <b>{money(p.price)} / case</b>
                </div>
              ))}
            </div>
          </div>
          <p className="events-note">
            Prices are indicative. Confirm current prices and stock in our{" "}
            <a href={storeUrl} target="_blank" rel="noopener noreferrer">
              Take App store
            </a>
            .
          </p>
          <p>
            Looking for serving ideas? Read our{" "}
            <a href="/recipes-and-pairings">recipes and food pairings</a>.
          </p>
        </section>

        <section className="events-section" aria-labelledby="events-how-much">
          <h2 id="events-how-much">How much do I need?</h2>
          <p>
            Our estimator plans on 5 flutes (150 ml each) per 750 ml bottle. For example: 120
            guests, one flute each, is {exampleBottles} bottles — {exampleCases} cases of 6. That is
            about {money(examplePrice)} for McGregor Winery or Ashton Vintage 750 ml bottles
            (indicative).
          </p>
          <p>
            Try your own guest count and pour with the{" "}
            <a href="/#estimator">flute and case estimator</a>, or ask us for help on WhatsApp.
          </p>
        </section>

        <section className="events-section" aria-labelledby="events-delivery">
          <h2 id="events-delivery">Cape Town venues and delivery</h2>
          <p>
            We are based at 6 Pike Close, Hagley, Cape Town. Courier delivery is available, and we
            confirm the charge and timing for your venue before you pay. Read our{" "}
            <a href="/shipping-policy">shipping policy</a> and{" "}
            <a href="/returns-and-refunds">returns and refunds notice</a>, or ask us about your
            venue on WhatsApp.
          </p>
          <p>
            Collections in Hagley are welcome by arrangement. Please contact us first so your
            order is ready when you arrive.
          </p>
        </section>

        <section className="events-section" aria-labelledby="events-order">
          <h2 id="events-order">How to order</h2>
          <ol className="events-steps">
            {steps.map((text, i) => (
              <li key={text}>
                <span>0{i + 1}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="events-actions events-actions-left">
            <a
              className="button button-dark"
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop the collection
              <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="/#contact">
              Send an enquiry
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="events-section" aria-labelledby="events-faq">
          <h2 id="events-faq">Wedding and event questions</h2>
          <div className="events-faq-list">
            {weddingFaqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  <span>{q}</span>
                  <Plus size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="events-cta" aria-labelledby="events-cta">
          <h2 id="events-cta">Let’s plan your perfect pour.</h2>
          <a
            className="button button-dark"
            href={whatsapp(
              "Hello The Sparkle Bubbly! I would like to plan sparkling grape juice for my wedding or event.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
            <MessageCircle size={17} />
          </a>
        </section>
      </main>
      <footer className="legal-footer">
        <nav aria-label="Site links">
          <a href="/">Shop</a>
          <a href="/#collection">The collection</a>
          <a href="/#estimator">Flute &amp; case estimator</a>
          <a href="/recipes-and-pairings">Recipes &amp; pairings</a>
          <a href="/faq">FAQs</a>
          <a href="/about">About</a>
          <a href="/shipping-policy">Shipping</a>
          <a href="/returns-and-refunds">Returns &amp; Refunds</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/terms-of-service">Terms of Service</a>
        </nav>
        <span>
          © {new Date().getFullYear()} The Sparkle Bubbly. Celebrate beautifully. Sip inclusively.
        </span>
      </footer>
    </div>
  );
}
