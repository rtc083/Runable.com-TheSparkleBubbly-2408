import { products } from "../src/web/lib/catalogue";

const origin = "https://sparkle-bubbly.co.za";
const store = "https://take.app/sparklebubbly";
const priceNote =
  "Indicative price per case of 6. Confirm the current price and stock in the Take App store.";
const stockNote = "Indicative only. Confirm current stock and price in the Take App store.";

// Extra product facts that the site pages do not show: Take App SKUs, order
// links and certification. Prices, images and descriptions come from the
// shared catalogue so the feed and the pages stay in sync.
const details = {
  "mcgregor-red": {
    sku: "cmsgmk89x000009hm64tiiigz",
    name: "McGregor Winery Sparkling Red Grape Juice 750 ml",
    variant: "750 ml cork-finished bottle",
    category: "Sparkling red grape juice",
    sparkling: true,
    halaalCertified: true,
  },
  "mcgregor-white": {
    sku: "cmsgmgii800000akj698mlc2h",
    name: "McGregor Winery Sparkling White Grape Juice 750 ml",
    variant: "750 ml cork-finished bottle",
    category: "Sparkling white grape juice",
    sparkling: true,
    halaalCertified: true,
  },
  "ashton-red": {
    sku: "cmhtl07ke0037l204cq9ee165",
    name: "Ashton Vintage Sparkling Red Grape Juice 750 ml",
    variant: "750 ml cork-finished bottle",
    category: "Sparkling red grape juice",
    sparkling: true,
    halaalCertified: true,
  },
  "ashton-white": {
    sku: "cmhtl07ke0038l204k3h9m7dw",
    name: "Ashton Vintage Sparkling White Grape Juice 750 ml",
    variant: "750 ml cork-finished bottle",
    category: "Sparkling white grape juice",
    sparkling: true,
    halaalCertified: true,
  },
  "red-bottle": {
    sku: "cmhtl07kf003al2043mhrmpv3",
    name: "Ashton Red Grape Juice 340 ml",
    variant: "340 ml screw-cap bottle",
    category: "Still red grape juice",
    sparkling: false,
    halaalCertified: false,
  },
  "red-can": {
    sku: "cmlodcefx000o04jlnfrc0lrf",
    name: "Ashton Sparkling Red Grape Juice 300 ml Can",
    variant: "300 ml aluminium can",
    category: "Sparkling red grape juice",
    sparkling: true,
    halaalCertified: false,
  },
} as const;

export const productFeed = products.map((product) => {
  const detail = details[product.id];
  const url = `${store}/p/${detail.sku}`;
  return {
    sku: detail.sku,
    id: product.id,
    name: detail.name,
    brand: product.brand,
    description: `Alcohol-free. ${product.description}`,
    category: detail.category,
    size: product.size,
    unitsPerCase: 6,
    price: product.price,
    currency: "ZAR",
    priceType: "indicative",
    priceUnit: "case of 6",
    priceNote,
    availability: "InStock",
    availabilityNote: stockNote,
    alcoholFree: true,
    halaalCertified: detail.halaalCertified,
    sparkling: detail.sparkling,
    image: `${origin}/images/${product.image}`,
    url,
    website: `${origin}/#collection`,
    variants: [
      {
        sku: detail.sku,
        name: detail.variant,
        price: product.price,
        currency: "ZAR",
        unitsPerCase: 6,
        availability: "InStock",
        url,
      },
    ],
  };
});
