import { useEffect } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { storeUrl, whatsapp } from "../lib/catalogue";
import "../weddings.css";

export const aboutMeta = {
  title: "About The Sparkle Bubbly | Cape Town Grape Juice",
  description:
    "About The Sparkle Bubbly: a Cape Town-based range of alcohol-free sparkling grape juice. See what we sell, how to order, our address and contact.",
};

const email = "info@sparkle-bubbly.co.za";
const mapUrl = "https://maps.app.goo.gl/gfLLe49LW5uVb9XU8";

const facts = [
  {
    title: "The range",
    text: "Six alcohol-free products: red and white sparkling grape juice in 750 ml bottles, a 340 ml still red juice and a 300 ml sparkling red can.",
  },
  {
    title: "Two wine brands",
    text: "Our 750 ml celebration bottles come from McGregor Winery and Ashton Vintage. They are cork-finished.",
  },
  {
    title: "Cases of six",
    text: "Every product is sold by the case of six. Indicative prices run from R155 to R450 per case.",
  },
  {
    title: "Halaal-certified bottles",
    text: "The 750 ml celebration bottles are Halaal-certified. Check the label on each bottle for the marks.",
  },
] as const;

export default function About() {
  useEffect(() => {
    document.title = aboutMeta.title;
  }, []);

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
          <p className="eyebrow">ABOUT · CAPE TOWN</p>
          <h1>
            About <em>The Sparkle Bubbly</em>
          </h1>
          <p>
            We are a Cape Town-based retailer of alcohol-free sparkling grape juice. Our range
            helps every guest join the toast, at a wedding, a party or a quiet meal at home.
          </p>
          <div className="events-actions">
            <a className="button button-dark" href="/#collection">
              See the collection
              <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-outline"
              href={whatsapp("Hello The Sparkle Bubbly! I would like to know more about you.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <section className="events-section" aria-labelledby="about-facts">
          <h2 id="about-facts">What we sell</h2>
          <p>
            Our collection is fully alcohol-free. It covers red and white sparkling grape juice in
            750 ml cork-finished bottles, a still red grape juice in a 340 ml bottle, and a
            sparkling red grape juice in a 300 ml can.
          </p>
          <ul className="events-cards">
            {facts.map((f) => (
              <li className="events-card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="events-section" aria-labelledby="about-order">
          <h2 id="about-order">How ordering works</h2>
          <p>
            This website shows the range and indicative prices. The bag on this website is a
            planning list saved in your browser only. Checkout takes place in our{" "}
            <a href={storeUrl} target="_blank" rel="noopener noreferrer">
              Take App store
            </a>
            . Final prices, stock and delivery charges are confirmed there before you pay.
          </p>
          <p>
            For bulk orders, weddings and events, send us your date, guest count and preferred
            pours. See the <a href="/weddings-events">weddings and events page</a> for planning
            details.
          </p>
        </section>

        <section className="events-section" aria-labelledby="about-where">
          <h2 id="about-where">Where we are and delivery</h2>
          <p>
            We are based at 6 Pike Close, Hagley, Cape Town, 7580, South Africa. Courier delivery
            is available across South Africa.
          </p>
          <p>
            This website does not publish a fixed delivery fee or delivery time. Confirm the
            charge and timing for your order in the Take App store or with us before you pay.
            Please arrange any collection or visit with us first.
          </p>
          <p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} /> View our address on Google Maps
            </a>
          </p>
        </section>

        <section className="events-cta" aria-labelledby="about-cta">
          <h2 id="about-cta">Talk to us.</h2>
          <p>
            Email{" "}
            <a href={`mailto:${email}`}>
              <Mail size={15} /> {email}
            </a>{" "}
            or WhatsApp +27 64 577 6111.
          </p>
          <div className="events-actions">
            <a
              className="button button-dark"
              href={whatsapp("Hello The Sparkle Bubbly! I would like to know more about you.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MessageCircle size={17} />
            </a>
            <a className="button button-outline" href="/faq">
              Read the FAQs
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <footer className="legal-footer">
        <nav aria-label="Site links">
          <a href="/">Shop</a>
          <a href="/#collection">The collection</a>
          <a href="/#estimator">Flute &amp; case estimator</a>
          <a href="/weddings-events">Weddings &amp; events</a>
          <a href="/recipes-and-pairings">Recipes &amp; pairings</a>
          <a href="/faq">FAQs</a>
          <a href="/about" aria-current="page">
            About
          </a>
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
