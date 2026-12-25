import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { money, products, whatsapp } from "../lib/catalogue";
import "../weddings.css";
import "../recipes.css";

export const recipesMeta = {
  title: "Sparkling Grape Juice Recipes & Pairings | Sparkle Bubbly",
  description:
    "Alcohol-free sparkling grape juice recipes and food pairings for Cape Town tables: mocktails, brunch ideas, desserts and celebration pours. Easy serves.",
};

export const recipeFaqs: [string, string][] = [
  [
    "Which grape juice goes with dessert?",
    "Sparkling red pairs well with chocolate and berry desserts. Sparkling white is a lighter match for fruit tarts and cream desserts. Offer both and let your guests choose.",
  ],
  [
    "Can I use sparkling grape juice in a punch or mocktail?",
    "Yes. Chilled 750 ml sparkling red or white is a good base. Add sliced fruit, citrus and ice. Pour it gently to keep the bubbles. The 300 ml can also works in a single glass with ice.",
  ],
  [
    "How many glasses does a 750 ml bottle fill?",
    "One 750 ml bottle fills about 5 flutes at 150 ml each. Our flute and case estimator uses this pour to help you plan cases for an event.",
  ],
  [
    "Can I make these recipes ahead of time?",
    "Mix the fruit and juice just before serving. Sparkling juice loses bubbles when it stands. Keep opened juice refrigerated and follow the storage instructions on each product label.",
  ],
];

const pourGroups = [
  {
    title: "White sparkling",
    text: "Fresh and light. A good welcome pour for brunch and light dishes.",
    ids: ["mcgregor-white", "ashton-white"],
  },
  {
    title: "Red sparkling",
    text: "A fuller grape taste. A good match for dinner, dessert and the festive table.",
    ids: ["mcgregor-red", "ashton-red"],
  },
  {
    title: "Small formats",
    text: "Still red in a 340 ml bottle and sparkling red in a 300 ml can. Easy serves for picnics and everyday pauses.",
    ids: ["red-bottle", "red-can"],
  },
] as const;

const recipes = [
  {
    index: "01",
    eyebrow: "SPRITZ · WHITE 750 ML",
    title: "White grape spritz",
    intro:
      "A simple serve for a warm Cape Town afternoon. The citrus and herb lift the fresh white grape taste.",
    ids: ["mcgregor-white", "ashton-white"],
    need: [
      "Chilled white sparkling grape juice",
      "Ice",
      "2 slices of lemon or orange",
      "1 sprig of fresh rosemary or mint",
    ],
    steps: [
      "Fill a wine glass with ice.",
      "Add the citrus slices.",
      "Pour in the chilled white grape juice slowly.",
      "Top with the herb and serve at once.",
    ],
  },
  {
    index: "02",
    eyebrow: "PUNCH · RED 750 ML",
    title: "Red grape party punch",
    intro:
      "A shared bowl for a party or a long lunch. Two bottles fill about 10 flutes at 150 ml each.",
    ids: ["mcgregor-red", "ashton-red"],
    need: [
      "2 chilled 750 ml bottles of red sparkling grape juice",
      "1 cup of sliced strawberries or berries",
      "1 orange, sliced",
      "Ice",
    ],
    steps: [
      "Put the fruit in a punch bowl.",
      "Pour in the chilled red grape juice.",
      "Add ice just before serving.",
      "Stir gently and ladle into glasses.",
    ],
  },
  {
    index: "03",
    eyebrow: "COOLER · 340 ML STILL BOTTLE",
    title: "Iced grape cooler",
    intro: "A quick everyday pour from the still red grape bottle. No bubbles, just simple grape taste.",
    ids: ["red-bottle"],
    need: ["1 chilled 340 ml bottle of red grape juice", "Ice", "1 slice of lemon or lime"],
    steps: [
      "Fill a tall glass with ice.",
      "Pour in the red grape juice.",
      "Add the citrus slice.",
      "Stir and serve.",
    ],
  },
  {
    index: "04",
    eyebrow: "SLUSH · 300 ML CAN",
    title: "Frozen grape slush",
    intro: "A cold, blended serve for a hot day. One can makes one large glass.",
    ids: ["red-can"],
    need: ["1 can (300 ml) of sparkling red grape juice", "1 cup of ice", "A squeeze of lime (optional)"],
    steps: [
      "Put the ice in a blender.",
      "Pour in the grape juice.",
      "Blend until smooth.",
      "Serve in a chilled glass at once.",
    ],
  },
] as const;

const pairings = [
  {
    tag: "White sparkling",
    title: "Brunch",
    text: "Serve chilled with fresh fruit, pastries and light breakfast dishes.",
  },
  {
    tag: "White or red sparkling",
    title: "Cheese and snack boards",
    text: "Pour white with soft cheese. Pour red with mature cheese and cured meats.",
  },
  {
    tag: "Red or white sparkling",
    title: "Desserts",
    text: "Red with chocolate and berries. White with fruit tarts and cream.",
  },
  {
    tag: "Red sparkling",
    title: "Roast, braai or festive table",
    text: "A fuller grape taste for the main course and the big table moment.",
  },
  {
    tag: "340 ml bottle or 300 ml can",
    title: "Picnic and everyday",
    text: "Easy single serves for the basket, the lunch box and a quiet pause.",
  },
  {
    tag: "Red and white",
    title: "A toast for everyone",
    text: "Offer both colours so every guest has a pour they enjoy.",
  },
] as const;

const productById = (id: string) => products.find((p) => p.id === id)!;

export default function Recipes() {
  useEffect(() => {
    document.title = recipesMeta.title;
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
          <p className="eyebrow">RECIPES &amp; PAIRINGS · ALCOHOL-FREE</p>
          <h1>
            Recipes and pairings for your <em>sparkling grape juice</em>
          </h1>
          <p>
            Four easy serves and simple food pairings for our alcohol-free red and white grape
            juice. Take a bottle, a can or a whole case from the collection to the table.
          </p>
          <div className="events-actions">
            <a className="button button-dark" href="/#collection">
              Shop the collection
              <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-outline"
              href={whatsapp(
                "Hello The Sparkle Bubbly! I would like some ideas for serving and pairing your grape juice.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <section className="events-section" aria-labelledby="recipes-pour">
          <h2 id="recipes-pour">Start with your pour</h2>
          <p>
            Our range has three easy groups. Pick the taste and the format that fit your table. All
            prices are indicative.
          </p>
          <div className="events-groups">
            {pourGroups.map((g) => (
              <div className="events-group" key={g.title}>
                <h3>{g.title}</h3>
                <span>{g.text}</span>
                {g.ids.map((id) => {
                  const p = productById(id);
                  return (
                    <div className="events-product" key={id}>
                      <div>
                        <strong>
                          {p.brand} {p.name}
                        </strong>
                        <span>{p.size}</span>
                      </div>
                      <b>{money(p.price)} / case</b>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="events-note">
            Prices are indicative. Confirm current prices and stock in our{" "}
            <a href="https://take.app/sparklebubbly" target="_blank" rel="noopener noreferrer">
              Take App store
            </a>
            .
          </p>
          <p className="recipes-intro-link">
            <a href="/#collection">See all six pours in the collection</a>
          </p>
        </section>

        <section className="events-section" aria-labelledby="recipes-serves">
          <h2 id="recipes-serves">Four easy serves</h2>
          <p>
            Each recipe uses one product from our range. Chill the juice first, then mix. Serve in
            clean glasses and enjoy at once.
          </p>
          <div className="recipe-list">
            {recipes.map((r) => {
              const p = productById(r.ids[0]);
              return (
                <article className="recipe-card" key={r.title}>
                  <span className="recipe-index" aria-hidden="true">
                    {r.index}
                  </span>
                  <div className="recipe-copy">
                    <p className="eyebrow">{r.eyebrow}</p>
                    <h3>{r.title}</h3>
                    <p>{r.intro}</p>
                    <h4>What you need</h4>
                    <ul>
                      {r.need.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <h4>How to make it</h4>
                    <ol>
                      {r.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="recipe-tag">
                      Pour: <a href="/#collection">{p.brand + " " + p.name}</a>
                    </p>
                  </div>
                  <div className="recipe-thumb">
                    <img src={`/images/${p.image}`} width={p.width} height={p.height} alt={`${p.brand} ${p.name}`} loading="lazy" />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="events-section" aria-labelledby="recipes-pairings">
          <h2 id="recipes-pairings">What to pair with your pour</h2>
          <p>
            Pairing is simple. Match the weight of the dish to the taste of the pour. Use these
            ideas as a guide and choose what you enjoy.
          </p>
          <ul className="pairing-grid">
            {pairings.map((p) => (
              <li className="pairing-card" key={p.title}>
                <span className="pairing-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="recipes-intro-link">
            Planning the pour for a group? Use our <a href="/#estimator">flute and case estimator</a>{" "}
            to work out the bottles and cases you need.
          </p>
        </section>

        <section className="events-section" aria-labelledby="recipes-faq">
          <h2 id="recipes-faq">Recipe and pairing questions</h2>
          <div className="events-faq-list">
            {recipeFaqs.map(([q, a]) => (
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

        <section className="events-section" aria-labelledby="recipes-planning">
          <h2 id="recipes-planning">Planning a wedding or event?</h2>
          <p>
            Find case sizes, an example pour for 120 guests, delivery notes and a bulk quote for
            weddings, receptions and corporate events across Cape Town.
          </p>
          <div className="events-actions events-actions-left">
            <a className="button button-dark" href="/weddings-events">
              Weddings &amp; events
              <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="/faq">
              Read the FAQs
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="events-cta" aria-labelledby="recipes-cta">
          <h2 id="recipes-cta">Let’s plan your perfect pour.</h2>
          <a
            className="button button-dark"
            href={whatsapp(
              "Hello The Sparkle Bubbly! I would like some ideas for serving and pairing your grape juice.",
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
