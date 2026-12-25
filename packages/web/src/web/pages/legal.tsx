import { useEffect, type ComponentType } from "react";

type LegalKey = "terms" | "shipping" | "returns" | "privacy";

const pages: Record<
  LegalKey,
  { eyebrow: string; title: string; emphasis?: string; intro: string; docTitle: string }
> = {
  terms: {
    eyebrow: "Sales information",
    title: "Terms of service",
    intro: "These terms explain the information shown on this website and how the ordering handoff works.",
    docTitle: "Terms of Service | The Sparkle Bubbly",
  },
  shipping: {
    eyebrow: "Delivery information",
    title: "Shipping across",
    emphasis: "South Africa",
    intro:
      "The Sparkle Bubbly is based in Cape Town and offers courier delivery across South Africa.",
    docTitle: "Shipping & Delivery | The Sparkle Bubbly South Africa",
  },
  returns: {
    eyebrow: "Returns and refunds",
    title: "Returns, refunds,",
    emphasis: "and damaged orders",
    intro: "We want you to know what to expect if an order needs attention.",
    docTitle: "Returns & Refunds | The Sparkle Bubbly",
  },
  privacy: {
    eyebrow: "Your information",
    title: "Privacy",
    emphasis: "notice",
    intro:
      "We collect the email address you submit for newsletter updates, and the name, email, occasion and message you provide when making an enquiry. Newsletter consent is separate from contact-form consent.",
    docTitle: "Privacy Notice | The Sparkle Bubbly",
  },
};

const email = "info@sparkle-bubbly.co.za";
const whatsappUrl = "https://wa.me/27645776111";

function ContactLine() {
  return (
    <>
      <a href={`mailto:${email}`}>{email}</a> or WhatsApp{" "}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        +27 64 577 6111
      </a>
    </>
  );
}

function TermsBody() {
  return (
    <article className="legal-body">
      <section>
        <h2>Business and products</h2>
        <p>
          The Sparkle Bubbly is a Cape Town-based retailer of non-alcoholic grape juice products.
          Product descriptions and images are provided to help you browse the current range; check
          the product packaging for the most specific product information.
        </p>
      </section>
      <section>
        <h2>Prices and ordering</h2>
        <p>
          Prices shown on this website are indicative and are not a final quote. Current prices,
          availability, delivery charges, and the order total must be checked in the Take App store
          before you complete a purchase. Checkout takes place on Take App, an external service.
        </p>
        <p>
          The bag on this website is saved only in your browser and does not transfer to Take App.
          You will need to select your products again in the store and review the final order
          before submitting it there.
        </p>
      </section>
      <section>
        <h2>Delivery, returns, and legal rights</h2>
        <p>
          Courier delivery is available across South Africa, but this website does not publish a
          fixed fee or delivery estimate. The seller has not yet confirmed a standard return and
          refund window on this site.
        </p>
        <p>
          Please review the <a href="/shipping-policy">shipping information</a> and{" "}
          <a href="/returns-and-refunds">returns and refunds notice</a>, and contact us if you
          need clarification before ordering.
        </p>
        <p>
          Nothing in these terms is intended to limit rights or remedies that cannot lawfully be
          excluded under applicable South African consumer law.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Email <a href={`mailto:${email}`}>{email}</a> or WhatsApp{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            +27 64 577 6111
          </a>
          . The business address is 6 Pike Close, Hagley, Cape Town, 7580, South Africa.
        </p>
      </section>
      <p className="legal-updated">Updated 21 November 2026.</p>
    </article>
  );
}

function ShippingBody() {
  return (
    <article className="legal-body">
      <section>
        <h2>Delivery coverage</h2>
        <p>
          Courier delivery is available across South Africa. Confirm that your address can be served
          before completing your order.
        </p>
      </section>
      <section>
        <h2>Delivery charge and timing</h2>
        <p>
          This website does not state a fixed delivery fee or dispatch/arrival estimate. Check the
          current details shown for your order in the Take App store, or ask us directly before
          paying. Do not rely on an estimate that has not been confirmed for your order.
        </p>
      </section>
      <section>
        <h2>Collection and visits</h2>
        <p>
          Please arrange any collection or visit in advance with The Sparkle Bubbly. The business
          address is 6 Pike Close, Hagley, Cape Town, 7580, South Africa.
        </p>
      </section>
      <section>
        <h2>Questions about your delivery</h2>
        <p>
          Contact <ContactLine /> to confirm the applicable charge and estimated delivery timing.
        </p>
      </section>
    </article>
  );
}

function ReturnsBody() {
  return (
    <article className="legal-body">
      <section>
        <h2>Please confirm the terms before ordering</h2>
        <p>
          The Sparkle Bubbly has not yet confirmed a standard return window, return eligibility,
          return costs, or refund timing for publication. This page does not promise that
          change-of-mind returns are accepted or refused. Please contact us before placing an order
          to confirm the terms that apply.
        </p>
      </section>
      <section>
        <h2>A damaged or incorrect order</h2>
        <p>
          If an order arrives damaged or incorrect, contact us promptly at <ContactLine />. We have
          not published a reporting deadline or a guaranteed replacement/refund outcome; we will
          discuss the next step with you.
        </p>
        <p>
          Nothing on this page limits any rights or remedies provided by applicable South African
          consumer law. The specific return and refund terms remain to be confirmed by the seller.
        </p>
      </section>
    </article>
  );
}

function PrivacyBody() {
  return (
    <article className="legal-body">
      <section>
        <h2>How your details are used</h2>
        <p>
          These details are stored in this website’s database. The contact form does not forward
          email. For a direct conversation, use <ContactLine />.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          To request access, correction, deletion or withdrawal of consent, email{" "}
          <a href={`mailto:${email}`}>{email}</a>. Do not include payment details or sensitive
          information in these forms.
        </p>
      </section>
      <section>
        <h2>Your bag and third-party services</h2>
        <p>
          Your bag is saved locally in your browser. Take App, WhatsApp, Google Maps and social
          links open third-party services whose own privacy policies apply. The platform includes
          website analytics; production tracking and retention settings must be reviewed before
          public launch.
        </p>
      </section>
      <p className="legal-updated">Updated 11 November 2026.</p>
    </article>
  );
}

const bodies: Record<LegalKey, ComponentType> = {
  terms: TermsBody,
  shipping: ShippingBody,
  returns: ReturnsBody,
  privacy: PrivacyBody,
};

export default function Legal({ kind }: { kind: LegalKey }) {
  const page = pages[kind];
  const Body = bodies[kind];
  useEffect(() => {
    document.title = page.docTitle;
  }, [page.docTitle]);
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
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>
          {page.title}
          {page.emphasis && (
            <>
              {" "}
              <em>{page.emphasis}</em>
            </>
          )}
        </h1>
        <p className="legal-intro">{page.intro}</p>
        <Body />
      </main>
      <footer className="legal-footer">
        <nav aria-label="Site links">
          <a href="/">Shop</a>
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
