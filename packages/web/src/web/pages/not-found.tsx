import { useEffect } from "react";

export const notFoundMeta = {
  title: "Page Not Found | The Sparkle Bubbly",
  description:
    "The address you used does not match a page on The Sparkle Bubbly site. Use the links to find the shop, FAQs, delivery details and contact details.",
};

export default function NotFound() {
  useEffect(() => {
    document.title = notFoundMeta.title;
  }, []);
  return (
    <div className="legal-page">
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
      <main className="legal-main" id="main">
        <p className="eyebrow">Error 404</p>
        <h1>
          This page is <em>not here</em>
        </h1>
        <p className="legal-intro">
          This address does not match any page on The Sparkle Bubbly site. Check the address, or
          use the links below.
        </p>
        <article className="legal-body">
          <section>
            <h2>Where to go next</h2>
            <p>
              Go to the <a href="/">shop</a>, read the <a href="/faq">FAQs</a>, or see the{" "}
              <a href="/about">about page</a>.
            </p>
            <p>
              For a question, email{" "}
              <a href="mailto:info@sparkle-bubbly.co.za">info@sparkle-bubbly.co.za</a> or
              WhatsApp{" "}
              <a href="https://wa.me/27645776111" target="_blank" rel="noopener noreferrer">
                +27 64 577 6111
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <footer className="legal-footer">
        <nav aria-label="Site links">
          <a href="/">Shop</a>
          <a href="/about">About</a>
          <a href="/faq">FAQs</a>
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
