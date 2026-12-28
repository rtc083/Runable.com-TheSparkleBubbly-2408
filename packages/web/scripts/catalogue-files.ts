import { products, takeUrl, unitsPerCase } from "../src/web/lib/catalogue";

const origin = "https://sparkle-bubbly.co.za";
const priceNote =
  "Indicative price per case of 6. Confirm the current price and stock in the Take App store.";
const stockNote = "Indicative only. Confirm current stock and price in the Take App store.";
const day = "2026-12-27";

const productFeedItems = products.map((product) => {
  const url = takeUrl(product.sku);
  return {
    sku: product.sku,
    id: product.id,
    name: product.productName,
    brand: product.brand,
    description: `Alcohol-free. ${product.description}`,
    category: product.category,
    size: product.size,
    unitsPerCase,
    price: product.price,
    currency: "ZAR",
    priceType: "indicative",
    priceUnit: "case of 6",
    priceNote,
    availability: "InStock",
    availabilityNote: stockNote,
    alcoholFree: true,
    halaalCertified: product.halaalCertified,
    sparkling: product.sparkling,
    image: `${origin}/images/${product.image}`,
    url,
    website: `${origin}/#collection`,
    variants: [
      {
        sku: product.sku,
        name: product.variant,
        price: product.price,
        currency: "ZAR",
        unitsPerCase,
        availability: "InStock",
        url,
      },
    ],
  };
});

// Shopify-compatible shape: tools such as the PointNXT scanner read the top-level products array.
export const productFeed = { products: productFeedItems };

export const productItemList = {
  "@type": "ItemList",
  "@id": `${origin}/#collection`,
  name: "The Sparkle Bubbly grape juice collection",
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => {
    const url = takeUrl(product.sku);
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.productName,
        brand: { "@type": "Brand", name: product.brand },
        description: product.schemaDescription,
        image: `${origin}/images/${product.image}`,
        url,
        offers: {
          "@type": "Offer",
          price: String(product.price),
          priceCurrency: "ZAR",
          availability: "https://schema.org/InStock",
          priceValidUntil: "2027-12-31",
          url,
          description: "Indicative price per case of 6. Confirm the current price in the Take App store.",
        },
      },
    };
  }),
};

export const serviceJson = {
  schemaVersion: "1.0",
  updated: day,
  note: "A site-specific service description for AI assistants. No public standard defines this path or schema yet.",
  name: "The Sparkle Bubbly",
  url: `${origin}/`,
  description:
    "The Sparkle Bubbly is a Cape Town-based retailer of alcohol-free sparkling grape juice. It sells six products in cases of six: red and white sparkling grape juice in 750 ml cork-finished bottles, a 340 ml still red grape juice, and a 300 ml sparkling red can. Orders are completed in the Take App store.",
  languages: ["en-ZA"],
  business: {
    type: "Retail shop",
    address: {
      street: "6 Pike Close, Hagley",
      city: "Cape Town",
      postalCode: "7580",
      country: "ZA",
    },
    email: "info@sparkle-bubbly.co.za",
    whatsapp: "+27 64 577 6111",
    whatsappLink: "https://wa.me/27645776111",
    map: "https://maps.app.goo.gl/gfLLe49LW5uVb9XU8",
    hours: "Not published. Arrange any collection or visit first.",
    serviceArea: "South Africa, by courier",
  },
  capabilities: [
    {
      id: "browse-products",
      name: "Browse the product range",
      description:
        "Read the six alcohol-free grape juice products, sizes, case sizes and indicative prices per case of six.",
      url: `${origin}/#collection`,
      access: "read-only",
    },
    {
      id: "estimate-cases",
      name: "Estimate bottles and cases for an event",
      description:
        "The Flute and Case Estimator on the home page estimates 750 ml bottles and 6-bottle cases from a guest count and a pour. It uses 5 flutes per bottle (150 ml pour). The result is an estimate only.",
      url: `${origin}/#estimator`,
      access: "interactive, runs in the browser",
    },
    {
      id: "plan-bag",
      name: "Build a planning bag",
      description:
        "Add cases to the bag on the site to see an indicative subtotal. The bag is saved in the visitor's browser only. It does not transfer to the store.",
      url: `${origin}/#collection`,
      access: "interactive, runs in the browser",
    },
    {
      id: "order",
      name: "Place an order",
      description:
        "Checkout takes place in the Take App store. Final prices, stock, delivery charges and the order total are confirmed there before payment.",
      url: "https://take.app/sparklebubbly",
      access: "external store, the visitor completes payment",
    },
    {
      id: "send-enquiry",
      name: "Send an enquiry",
      description:
        "The home page contact form collects a name, email address, occasion type and message. It records the enquiry in the site database; it does not send an email. The visitor must tick the consent checkbox. A reply comes by email or WhatsApp.",
      url: `${origin}/#contact`,
      webmcpTool: "sendSparkleBubblyEnquiry",
      requiredInput: ["name", "email", "occasion", "message"],
      access: "form on the home page, needs visitor consent",
    },
    {
      id: "join-newsletter",
      name: "Join the email newsletter",
      description:
        "The home page newsletter form collects an email address. The visitor must tick the consent checkbox.",
      url: `${origin}/`,
      webmcpTool: "joinSparkleBubblyNewsletter",
      requiredInput: ["email"],
      access: "form on the home page, needs visitor consent",
    },
    {
      id: "weddings-and-events",
      name: "Plan a wedding or event pour",
      description:
        "The weddings and events page explains how to plan an alcohol-free pour for a wedding, party or corporate event. Send the date, guest count and preferred pours to get a quote.",
      url: `${origin}/weddings-events`,
      access: "read-only; quote by WhatsApp or the contact form",
    },
    {
      id: "bulk-quote",
      name: "Ask for a bulk quotation",
      description: "Bulk and retail or hospitality requests go through WhatsApp or the contact form.",
      url: `${origin}/#contact`,
      access: "contact the business",
    },
    {
      id: "contact",
      name: "Contact the business",
      description:
        "Reach the business by WhatsApp, email, the contact form, or the Google Maps listing. Arrange collections and visits in advance.",
      url: `${origin}/about`,
      access: "contact details on the site",
    },
  ],
  pages: [
    { url: `${origin}/`, title: "Home", summary: "The collection, flute and case estimator, occasions, FAQs and contact." },
    { url: `${origin}/about`, title: "About", summary: "What the business sells, how ordering works, address and delivery." },
    { url: `${origin}/weddings-events`, title: "Weddings & events", summary: "Planning a pour for a wedding or event." },
    { url: `${origin}/recipes-and-pairings`, title: "Recipes & pairings", summary: "Serves and food pairings for sparkling grape juice." },
    { url: `${origin}/faq`, title: "FAQs", summary: "Questions about products, case sizes, delivery and serving." },
    { url: `${origin}/shipping-policy`, title: "Shipping", summary: "Courier delivery across South Africa." },
    { url: `${origin}/returns-and-refunds`, title: "Returns & refunds", summary: "What to do about a damaged or incorrect order." },
    { url: `${origin}/privacy-policy`, title: "Privacy notice", summary: "What the site collects, why, and how to ask for changes." },
    { url: `${origin}/terms-of-service`, title: "Terms of service", summary: "How the website and the Take App ordering handoff work." },
  ],
  products: products.map((product) => ({
    name: product.productName,
    brand: product.brand,
    size: product.variant,
    category: product.category,
    caseSize: unitsPerCase,
    indicativePricePerCase: { amount: String(product.price), currency: "ZAR" },
    halaalCertified: product.halaalCertified,
    alcoholFree: true,
    url: takeUrl(product.sku),
  })),
  notOffered: [
    "Payment on this website. Payment happens only in the Take App store.",
    "A final price or stock figure. Prices on this site are indicative; confirm them in the Take App store.",
    "A published delivery fee or delivery time. Confirm both with the business before paying.",
    "Email sending from the contact form. The form only records the enquiry.",
    "Alcoholic products. All products are alcohol-free.",
    "Health or medical claims.",
    "Online booking of visits or collections. Arrange them with the business first.",
  ],
  notesForAgents: [
    "For a purchase, send the visitor to the Take App store; do not treat the site's bag as an order.",
    "Do not tick or claim consent for the visitor. The consent checkbox on both forms must be ticked by the visitor.",
    "Do not fill hidden form fields. The hidden honeypot field is not a tool parameter and fails the spam check if it has text.",
    "Use the prices from this site only as indicative amounts, and label them as such.",
  ],
  relatedFiles: {
    productsJson: `${origin}/products.json`,
    productsJsonWellKnown: `${origin}/.well-known/products.json`,
    aiProductFeedJson: `${origin}/.well-known/ai-product-feed.json`,
    summaryJson: `${origin}/ai/summary.json`,
    faqJson: `${origin}/ai/faq.json`,
    llmsTxt: `${origin}/llms.txt`,
    rssFeed: `${origin}/feed.xml`,
    sitemap: `${origin}/sitemap.xml`,
    robotsTxt: `${origin}/robots.txt`,
    aiTxt: `${origin}/.well-known/ai.txt`,
    aiJson: `${origin}/.well-known/ai.json`,
    aiCatalog: `${origin}/.well-known/ai-catalog.json`,
    ardCatalog: `${origin}/.well-known/ard.json`,
    agentCard: `${origin}/.well-known/agent-card.json`,
  },
};

const conciseMoney = (amount: number) => `R${amount}`;
const sizeLabel = (product: (typeof products)[number]) =>
  `${product.size.split(" · ")[0]} ${product.variant.endsWith("can") ? "cans" : "bottles"}`;
const priceGroups = [...new Set(products.map((p) => p.price))]
  .map((price) => {
    const sizes = [...new Set(products.filter((p) => p.price === price).map(sizeLabel))];
    return `${conciseMoney(price)} per case of ${sizes.join(" and ")}`;
  })
  .join(", ");
const halaalBrands = [
  ...new Set(products.filter((p) => p.halaalCertified && p.variant.startsWith("750 ml")).map((p) => p.brand)),
];
const halaalLine = halaalBrands.length
  ? `Products: alcohol-free grape juice only. The 750 ml celebration bottles from ${halaalBrands.join(" and ")} are Halaal-certified.`
  : "Products: alcohol-free grape juice only.";
const productLines = products.map((product) => {
  const halaal = product.halaalCertified ? ", Halaal-certified" : "";
  return `- [${product.productName}](${takeUrl(product.sku)}): ${product.variant}, ${product.category.toLowerCase()}${halaal}. Indicative price ${conciseMoney(product.price)} per case of ${unitsPerCase}.`;
});

export const llmsTxt = `# The Sparkle Bubbly\n\n> The Sparkle Bubbly is a Cape Town-based retailer of alcohol-free sparkling grape juice. It sells red and white sparkling grape juice in 750 ml cork-finished bottles, a 340 ml still red grape juice, and a 300 ml sparkling red can, in cases of six.\n\n## Key facts\n\n- Business name: The Sparkle Bubbly\n- Address: 6 Pike Close, Hagley, Cape Town, 7580, South Africa. Arrange any collection or visit first.\n- Contact: info@sparkle-bubbly.co.za, WhatsApp +27 64 577 6111\n- ${halaalLine}\n- Case size: six units per case. Prices are indicative: ${priceGroups}.\n- Ordering: checkout takes place in the Take App store (https://take.app/sparklebubbly). Final prices, stock and delivery charges are confirmed there.\n- Delivery: courier delivery across South Africa. The site does not publish a fixed delivery fee or delivery time. Confirm the charge and timing with the business before paying.\n- Website: https://sparkle-bubbly.co.za/\n\n## Pages\n\n- [Home](https://sparkle-bubbly.co.za/): the collection, flute and case estimator, occasions, FAQs and contact.\n- [About](https://sparkle-bubbly.co.za/about): what the business sells, how ordering works, address and delivery.\n- [Weddings & events](https://sparkle-bubbly.co.za/weddings-events): planning a pour for a wedding or event in Cape Town.\n- [Recipes & pairings](https://sparkle-bubbly.co.za/recipes-and-pairings): easy serves and food pairings for sparkling grape juice.\n- [FAQs](https://sparkle-bubbly.co.za/faq): common questions about the products, case sizes, delivery and serving.\n- [Shipping](https://sparkle-bubbly.co.za/shipping-policy): courier delivery across South Africa and delivery charge details.\n- [Returns & refunds](https://sparkle-bubbly.co.za/returns-and-refunds): what to do about a damaged or incorrect order.\n- [Privacy notice](https://sparkle-bubbly.co.za/privacy-policy): what the site collects, why, and how to ask for changes.\n- [Terms of service](https://sparkle-bubbly.co.za/terms-of-service): how the website and the Take App ordering handoff work.\n\n## Products\n\nAll products are alcohol-free grape juice and are sold by the case of six.\n\n${productLines.join("\n")}\n\n## Files for AI and crawlers\n\n- [Site summary (JSON)](https://sparkle-bubbly.co.za/ai/summary.json): the site name, description and key facts in JSON for AI engines.\n- [Product catalog (JSON)](https://sparkle-bubbly.co.za/products.json): a JSON object with a products array: the six products with SKUs, sizes, case size, indicative case prices, stock status, variants and Take App links. The same feed is also at https://sparkle-bubbly.co.za/.well-known/products.json and https://sparkle-bubbly.co.za/.well-known/ai-product-feed.json.\n- [Service description (JSON)](https://sparkle-bubbly.co.za/ai/service.json): what the site offers, what AI assistants can do, the product list and links to the other files.\n- [Structured FAQ (JSON)](https://sparkle-bubbly.co.za/ai/faq.json): the same questions and answers as the FAQ page, in JSON for AI assistants and search.\n- [RSS feed](https://sparkle-bubbly.co.za/feed.xml): an RSS 2.0 feed with the site pages, their titles and descriptions.\n- [AI usage policy (ai.txt)](https://sparkle-bubbly.co.za/.well-known/ai.txt): AI crawler and training preferences for the site, in plain text.\n- [AI usage policy (JSON)](https://sparkle-bubbly.co.za/.well-known/ai.json): the same AI crawler and training preferences in JSON.\n- [AI resource catalog (ARD)](https://sparkle-bubbly.co.za/.well-known/ai-catalog.json): an ARD 1.0 catalog that lists the site's AI files as agent-discoverable entries. A second copy is at https://sparkle-bubbly.co.za/.well-known/ard.json.\n- [A2A agent card (JSON)](https://sparkle-bubbly.co.za/.well-known/agent-card.json): an Agent2Agent (A2A) discovery card with two read-only skills: store details (from /ai/summary.json and this file) and the product feed (from /products.json). The site does not host a live A2A message endpoint.\n\n## Store and social links\n\n- [Take App store](https://take.app/sparklebubbly)\n- [Facebook](https://www.facebook.com/SparkleBubbly/)\n- [Instagram](https://www.instagram.com/thesparklebubbly/)\n`;
