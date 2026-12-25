import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { faqs, whatsapp } from "../lib/catalogue";
import "../weddings.css";

export const faqMeta = {
  title: "Sparkling Grape Juice FAQs | The Sparkle Bubbly",
  description:
    "Answers to common questions about The Sparkle Bubbly: alcohol-free grape juice, red and white, case sizes, events, delivery and serving.",
};

export default function Faq() {
  useEffect(() => {
    document.title = faqMeta.title;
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
          <p className="eyebrow">FREQUENTLY ASKED QUESTIONS · CAPE TOWN</p>
          <h1>
            Questions about our <em>alcohol-free grape juice</em>
          </h1>
          <p>
            Quick answers about our range, case sizes, events, delivery and serving. Still unsure?
            Send us a message on WhatsApp and we will help you choose.
          </p>
          <p>
            <a className="text-link" href="/recipes-and-pairings">
              Looking for serving ideas? See recipes and pairings
              <ArrowUpRight size={14} />
            </a>
          </p>
          <div className="events-actions">
            <a
              className="button button-dark"
              href={whatsapp(
                "Hello The Sparkle Bubbly! I have a question about your grape juice range.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MessageCircle size={17} />
            </a>
            <a className="button button-outline" href="/#collection">
              See the collection
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <section className="events-section" aria-labelledby="faq-questions">
          <h2 id="faq-questions">Common questions</h2>
          <div className="events-faq-list">
            {faqs.map(([q, a]) => (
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

        <section className="events-cta" aria-labelledby="faq-cta">
          <h2 id="faq-cta">Still have a question?</h2>
          <a
            className="button button-dark"
            href={whatsapp(
              "Hello The Sparkle Bubbly! I have a question about your grape juice range.",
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
          <a href="/weddings-events">Weddings &amp; events</a>
          <a href="/recipes-and-pairings">Recipes &amp; pairings</a>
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
