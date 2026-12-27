import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { products, money, whatsapp } from "../lib/catalogue";
import { useContact, useSubscribe } from "../queries/leads";

export function WhatsAppLink({
  text = "Let’s chat",
  message,
  className = "text-link",
}: {
  text?: string;
  message?: string;
  className?: string;
}) {
  return (
    <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle size={17} />
      {text}
      <ArrowUpRight size={16} />
    </a>
  );
}
// Experimental WebMCP attributes for Chrome's agent trial. Other browsers ignore these attributes.
function webMcp(toolname: string, tooldescription: string) {
  return { toolname, tooldescription };
}
function webMcpParam(toolparamdescription: string) {
  return { toolparamdescription };
}
export function Newsletter({ onPrivacy }: { onPrivacy: () => void }) {
  const subscription = useSubscribe();
  // The honeypot has no name attribute, so WebMCP does not list it as a tool parameter.
  // Read its value directly; any text in it still fails the server spam check.
  const honeypot = useRef<HTMLInputElement>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    subscription.mutate({
      email: String(data.get("email")),
      consent: true,
      website: honeypot.current?.value ?? "",
    });
  }
  return (
    <div className="newsletter">
      <div>
        <p className="eyebrow">A LITTLE SPARKLE IN YOUR INBOX</p>
        <h2>
          Good things.
          <br />
          <em>Worth sharing.</em>
        </h2>
        <p>
          New pours, beautiful occasions and a little inspiration.
          <br />
          Be part of our circle.
        </p>
      </div>
      <form
        onSubmit={submit}
        className="newsletter-form"
        {...webMcp(
          "joinSparkleBubblyNewsletter",
          "Join The Sparkle Bubbly email newsletter for new pours, occasions and inspiration.",
        )}
      >
        <label htmlFor="newsletter-email">Your email address</label>
        <div className="email-row">
          <input
            aria-label="Newsletter email address"
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            {...webMcpParam("Email address that will receive the newsletter")}
          />
          <button type="submit" disabled={subscription.isPending} aria-label="Join newsletter">
            {subscription.isPending ? "Joining…" : <ArrowRight size={24} />}
          </button>
        </div>
        <input
          ref={honeypot}
          className="honeypot"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <label className="consent">
          <input type="checkbox" aria-label="Consent to newsletter updates" required />I agree to
          receive email updates. Unsubscribe anytime.
        </label>
        <button type="button" className="privacy-link" onClick={onPrivacy}>
          Read our privacy notice
        </button>
        <output>
          {subscription.isSuccess && (
            <p className="form-success">
              <Check size={16} />
              You’re on the list. Here’s to more sparkling moments.
            </p>
          )}
          {subscription.isError && (
            <p className="form-error">We couldn’t save your signup. Please try again.</p>
          )}
        </output>
      </form>
    </div>
  );
}
export function Contact({ onPrivacy }: { onPrivacy: () => void }) {
  const contact = useContact();
  // The honeypot has no name attribute, so WebMCP does not list it as a tool parameter.
  // Read its value directly; any text in it still fails the server spam check.
  const honeypot = useRef<HTMLInputElement>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    contact.mutate({
      name: String(d.get("name")),
      email: String(d.get("email")),
      occasion: String(d.get("occasion")) as "Everyday sparkle",
      message: String(d.get("message")),
      consent: true,
      website: honeypot.current?.value ?? "",
    });
  }
  return (
    <section className="contact-section section" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">LET’S MAKE IT A MOMENT</p>
        <h2>
          A small gathering.
          <br />A grand occasion.
          <br />
          <em>Start here.</em>
        </h2>
        <p>
          From your first case to a celebration at scale, tell us what you have in mind. For direct
          ordering and delivery arrangements, chat with us on WhatsApp.
        </p>
        <WhatsAppLink text="Chat on WhatsApp" className="button button-dark" />
        <a className="contact-line" href="mailto:info@sparkle-bubbly.co.za">
          <Mail size={17} />
          info@sparkle-bubbly.co.za
        </a>
        <a
          className="contact-line"
          href="https://maps.app.goo.gl/gfLLe49LW5uVb9XU8"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={18} />
          <span>
            6 Pike Close, Hagley
            <br />
            Cape Town, 7580, South Africa
          </span>
          <ArrowUpRight size={16} />
        </a>
        <small>Please arrange collections and visits in advance.</small>
      </div>
      <form
        className="contact-form"
        onSubmit={submit}
        {...webMcp(
          "sendSparkleBubblyEnquiry",
          "Send an enquiry to The Sparkle Bubbly about an occasion, order, delivery or retail request. Direct orders go through the Take App store.",
        )}
      >
        <div className="two-fields">
          <label>
            Your name
            <input
              aria-label="Your name"
              name="name"
              placeholder="Full name"
              required
              minLength={2}
              maxLength={100}
              {...webMcpParam("Customer's full name")}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              aria-label="Email address"
              type="email"
              placeholder="you@example.com"
              required
              maxLength={254}
              {...webMcpParam("Customer's email address for the reply")}
            />
          </label>
        </div>
        <label>
          What are we celebrating?
          <select name="occasion" {...webMcpParam("Type of occasion for the enquiry")}>
            <option>Everyday sparkle</option>
            <option>Wedding or celebration</option>
            <option>Retail or hospitality</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          Your message
          <textarea
            name="message"
            aria-label="Your message"
            rows={4}
            placeholder="Tell us about your occasion, guest count or favourite pour…"
            required
            minLength={10}
            maxLength={3000}
            {...webMcpParam("Details of the enquiry, such as occasion, guest count and delivery town")}
          />
        </label>
        <input
          ref={honeypot}
          className="honeypot"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <label className="consent">
          <input type="checkbox" aria-label="Consent to enquiry processing" required />I agree to my
          details being used to respond to this enquiry.
        </label>
        <button type="button" onClick={onPrivacy} className="privacy-link">
          Privacy notice
        </button>
        <button className="button button-dark" disabled={contact.isPending}>
          {contact.isPending ? "Saving enquiry…" : "Send enquiry"}
          <ArrowUpRight size={18} />
        </button>
        <output>
          {contact.isSuccess && (
            <p className="form-success">
              Your enquiry has been saved. For a direct response, please{" "}
              <a href="mailto:info@sparkle-bubbly.co.za">email us</a> or chat on WhatsApp.
            </p>
          )}
          {contact.isError && (
            <p className="form-error">
              We couldn’t save your enquiry. Please try again or contact us directly.
            </p>
          )}
        </output>
        <small>This form records your enquiry; it does not send an email.</small>
      </form>
    </section>
  );
}

const celebrationFormats = [
  { label: "Wedding toast", flutes: 1 },
  { label: "Dinner pairing", flutes: 2.5 },
  { label: "Corporate gala", flutes: 3 },
  { label: "Brunch", flutes: 2 },
] as const;
const pours = [
  { id: "mcgregor-white", label: "Sparkling white" },
  { id: "mcgregor-red", label: "Sparkling red" },
] as const;

export function Estimator({ onAdd }: { onAdd: (id: string, cases: number) => void }) {
  const [guests, setGuests] = useState(120);
  const [flutes, setFlutes] = useState(1);
  const [pour, setPour] = useState<string>("mcgregor-white");
  const bottles = Math.ceil((guests * flutes) / 5);
  const cases = Math.ceil(bottles / 6);
  const price = products.find((p) => p.id === pour)?.price ?? 450;
  return (
    <section className="estimator" id="estimator" aria-labelledby="estimator-title">
      <div className="estimator-grid">
        <div className="estimator-controls">
          <p className="eyebrow">02 // EVENT PLANNING</p>
          <h2 id="estimator-title">
            Interactive Flute &amp; <em>Case Estimator</em>
          </h2>
          <p className="estimator-intro">
            Calculate the number of 750 ml bottles and 6-bottle cases for your wedding toast,
            corporate gala or private celebration.
          </p>
          <div className="estimator-field">
            <div className="estimator-field-head">
              <label htmlFor="guest-slider">Guest count</label>
              <output className="estimator-guest-value" htmlFor="guest-slider">
                {guests >= 500 ? "500+ Guests" : `${guests} Guests`}
              </output>
            </div>
            <input
              className="estimator-slider"
              id="guest-slider"
              type="range"
              aria-label="Guest count"
              min={10}
              max={500}
              step={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            />
            <div className="estimator-scale" aria-hidden="true">
              <span>10 Guests</span>
              <span>250 Guests</span>
              <span>500+ Guests</span>
            </div>
          </div>
          <div className="estimator-format">
            <p id="format-label">Celebration format</p>
            <fieldset className="estimator-formats" aria-labelledby="format-label">
              {celebrationFormats.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={flutes === f.flutes}
                  onClick={() => setFlutes(f.flutes)}
                >
                  <span>{f.label}</span>
                  <span>
                    {f.flutes} {f.flutes === 1 ? "Flute" : "Flutes"} / Guest
                  </span>
                </button>
              ))}
            </fieldset>
          </div>
        </div>
        <div className="estimator-output" aria-live="polite">
          <p className="estimator-output-label">
            <span aria-hidden="true">✧</span> Recommended allocation
          </p>
          <div className="estimator-stats">
            <div className="estimator-stat">
              <span>750 ml bottles</span>
              <strong>{bottles}</strong>
            </div>
            <div className="estimator-stat">
              <span>6-bottle cases</span>
              <strong>{cases}</strong>
            </div>
          </div>
          <p className="estimator-note">
            Based on 5 ceremonial flutes per 750 ml bottle (150 ml pour). Includes a
            chilled-service buffer.
          </p>
          <div className="estimator-pour">
            <span>Choose your pour</span>
            <fieldset aria-label="Sparkling pour">
              {pours.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={pour === p.id}
                  onClick={() => setPour(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </fieldset>
          </div>
          <div className="estimator-total">
            <span>Indicative bundle price</span>
            <strong>{money(cases * price)}</strong>
          </div>
          <button className="estimator-add" type="button" onClick={() => onAdd(pour, cases)}>
            Add recommended bundle to bag
            <ShoppingBag size={18} />
          </button>
          <a className="estimator-link" href="/weddings-events">
            Planning a wedding? See our weddings and events page
          </a>
        </div>
      </div>
    </section>
  );
}
