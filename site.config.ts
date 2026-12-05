import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "M.COOKZ6IX Catering",
  tagline: "Event catering, themed grazing tables and Caribbean style trays in Toronto, pickup only.",
  category: "Event catering",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://m-cookz6ix-catering-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#1a1a1a" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Event catering in Toronto",
    headline: "Grazing tables and event trays",
    subhead: "M.COOKZ6IX Catering is a Toronto event caterer for themed grazing tables, Caribbean style trays and pop up menus. The bio lists Food Handler and Smart Serve certified. A non refundable deposit is required. Pickup only. Email or DM to order.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/m.cookz6ix" },
    images: [
      { src: "/images/post-1.jpg", alt: "A floral themed grazing table with tarts and fruit by M.COOKZ6IX Catering", width: 1080, height: 1440 },
      { src: "/images/post-2.jpg", alt: "A close view of desserts and flowers on a grazing table by M.COOKZ6IX Catering", width: 1080, height: 1440 },
      { src: "/images/post-5.jpg", alt: "Sorrel BBQ chicken from M.COOKZ6IX Catering", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Themed grazing tables and event catering",
    "Caribbean style trays, including jerk and BBQ chicken, rice and peas",
    "Food Handler and Smart Serve certified, as listed in the bio",
    "Pickup only, with a non refundable deposit",
  ],

  about: {
    title: "Welcome to M.COOKZ6IX Catering",
    body: [
      "M.COOKZ6IX Catering is a Toronto event caterer. Recent work includes an Alice in Wonderland inspired grazing table with custom floral arrangements and handcrafted appetizers, and trays of saffron fried rice, jerk chicken, BBQ chicken, rice and peas and potato salad.",
      "The bio lists Food Handler and Smart Serve certified. A non refundable deposit is required. Pickup only. Email or DM to order.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A floral themed grazing table with tarts and fruit by M.COOKZ6IX Catering", width: 1080, height: 1440 },
  },

  menu: {
    label: "Menu",
    title: "Catering and trays",
    variant: "list",
    showPrices: false,
    priceNote: "Email or DM for a quote. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Event catering",
        items: [
          { name: "Themed grazing tables", description: "An Alice in Wonderland inspired grazing table with custom floral arrangements and handcrafted appetizers was shown." },
          { name: "Caribbean style trays", description: "Saffron fried rice, jerk chicken, BBQ chicken, rice and peas and potato salad have been shown." },
          { name: "Sorrel BBQ chicken", description: "Shown in a recent post." },
          { name: "Pop up menus", description: "Listed in the bio." },
        ],
      },
    ],
    footnote: "Email or DM to order. Pickup only. A non refundable deposit is required.",
  },

  gallery: {
    title: "Recent work",
    items: [
      { src: "/images/post-1.jpg", width: 1080, height: 1440, alt: "A floral themed grazing table with tarts and fruit by M.COOKZ6IX Catering", caption: "A themed grazing table", href: "https://www.instagram.com/p/Dgd-IUAFV9i/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A close view of desserts and flowers on a grazing table by M.COOKZ6IX Catering", caption: "Grazing table details", href: "https://www.instagram.com/p/Dgd-IUAFV9i/" },
      { src: "/images/post-4.jpg", width: 720, height: 1280, alt: "A grazing table with flowers, a clock and handcrafted bites by M.COOKZ6IX Catering", caption: "An Alice in Wonderland grazing table", href: "https://www.instagram.com/p/DgWWWjaB0Xf/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "Sorrel BBQ chicken from M.COOKZ6IX Catering", caption: "Sorrel BBQ chicken", href: "https://www.instagram.com/p/DgBh49BhT8T/" },
      { src: "/images/post-8.jpg", width: 1284, height: 1712, alt: "A platter of waffles, fruit and fried bites by M.COOKZ6IX Catering", caption: "A brunch platter", href: "https://www.instagram.com/p/De8O3H5ldLZ/" },
      { src: "/images/post-10.jpg", width: 1284, height: 1712, alt: "Herb chicken skewers from M.COOKZ6IX Catering", caption: "Chicken skewers", href: "https://www.instagram.com/p/De8O3H5ldLZ/" },
      { src: "/images/post-11.jpg", width: 720, height: 1280, alt: "Jerk chicken with rice and peas from M.COOKZ6IX Catering", caption: "Chicken with rice and peas", href: "https://www.instagram.com/p/DeskZQ8BW5K/" },
      { src: "/images/post-19.jpg", width: 1284, height: 1712, alt: "A plated meal with roast chicken, potatoes and green beans by M.COOKZ6IX Catering", caption: "A plated dinner", href: "https://www.instagram.com/p/DeLLc7DDQ0u/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "m.cookz6ix",
    embeds: ["https://www.instagram.com/p/Dgd-IUAFV9i/", "https://www.instagram.com/p/DgWWWjaB0Xf/", "https://www.instagram.com/p/DgBh49BhT8T/"],
  },

  order: {
    label: "How to order",
    title: "Book catering",
    intro: "Email or DM to order. A non refundable deposit is required. Pickup only, in Toronto.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi M.COOKZ6IX Catering! I would like to enquire about catering.\nEvent date:\nNumber of guests:\nMenu ideas:\nPickup day:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/m.cookz6ix" },
    ],
    note: "Toronto, ON. Pickup only. A non refundable deposit is required.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Email or DM on Instagram to order. A non refundable deposit is required." },
    { q: "Do you deliver?", a: "No. The bio says pickup only." },
    { q: "Are you certified?", a: "The bio lists Food Handler and Smart Serve certified." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/m.cookz6ix/" },
    ],
  },

  seo: {
    title: "M.COOKZ6IX Catering | Event catering in Toronto",
    description: "Toronto event caterer for themed grazing tables, Caribbean style trays and pop up menus. Food Handler and Smart Serve certified. Pickup only. Email or DM to order.",
    keywords: ["M.COOKZ6IX Catering", "Toronto grazing tables", "Toronto event catering", "Caribbean catering Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
