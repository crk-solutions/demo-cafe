import type { SiteConfig } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  DEMO SITE: Brew & Bloom Café is a fictional café created by
 *  CRK Solutions for sales outreach. Name, address, phone and
 *  reviews are all made up. All content lives in this file.
 * ─────────────────────────────────────────────────────────────
 */

/** Unsplash photo by id, cropped and compressed. */
const img = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const siteConfig: SiteConfig = {
  type: "cafe", // "restaurant" | "cafe" | "salon"
  name: "Brew & Bloom Café",
  tagline: "Specialty coffee, fresh bakes & a calm corner to work",
  url: "https://demo-cafe-taupe.vercel.app",
  locality: "DHA Phase 6, Karachi",

  colors: {
    primary: "#6b4430",
    primaryText: "#fffaf3",
    accent: "#c8956d",
    background: "#faf5ee",
    surface: "#f2e8db",
    text: "#2e2019",
  },

  seo: {
    title: "Brew & Bloom Café | Specialty Coffee & Desserts in DHA Phase 6, Karachi",
    description:
      "Specialty coffee, Basque cheesecake, fresh croissants and all-day brunch in Bukhari Commercial, DHA Phase 6, Karachi. Fast Wi-Fi and quiet tables for study and work. See the menu with prices and order on WhatsApp.",
    keywords: [
      "café DHA Karachi",
      "coffee shop DHA Phase 6",
      "specialty coffee Karachi",
      "cheesecake Karachi",
      "study café Karachi",
      "work friendly café Karachi",
    ],
  },

  hero: {
    kicker: "DHA Phase 6 · Karachi",
    heading: "Slow coffee, soft bakes & room to breathe",
    subheading:
      "A calm little café in the middle of DHA. Single-origin coffee, desserts baked every morning and quiet tables for when you need to get work done.",
    image: img("1445116572660-236099ec97a0", 1600),
    insetImage: img("1517701604599-bb29b565090c", 600),
    insetCard: { label: "This week's bloom", title: "Iced Rose Latte", price: 1150 },
    primaryButton: "See the menu",
    secondaryButton: "Order on WhatsApp",
    stats: [
      { value: "Specialty", label: "Single-origin beans" },
      { value: "100 Mbps", label: "Wi-Fi for study & work" },
      { value: "7 AM", label: "Bakes out of the oven" },
    ],
  },

  about: {
    heading: "A neighbourhood café, made with care",
    paragraphs: [
      "Brew & Bloom started with a simple idea: Karachi deserves a café where the coffee is taken seriously and nobody rushes you out of your seat.",
      "We pull every shot on a dual-boiler machine, steam fresh milk for each cup and bake our croissants, cookies and cheesecakes in-house every morning. Come for a quick flat white, stay for the afternoon.",
    ],
    image: img("1453614512568-c4024d13c247", 1200),
    highlights: ["Baked in-house daily", "Oat & almond milk", "Quiet upstairs seating", "Takeaway & delivery"],
  },

  featured: {
    heading: "Our bestsellers",
    intro: "The cups and slices our regulars order again and again. Order any of them straight to WhatsApp in one tap.",
  },

  menu: {
    heading: "Coffee & dessert menu",
    intro: "Prices in PKR, inclusive of tax. Oat or almond milk Rs 200 extra.",
    categories: [
      {
        name: "Hot Coffee",
        items: [
          { name: "Espresso", price: 550, description: "Double shot, chocolatey and smooth" },
          { name: "Americano", price: 650 },
          { name: "Cappuccino", price: 850 },
          { name: "Flat White", price: 900, description: "Velvety micro-foam, extra ristretto shot" },
          {
            name: "Spanish Latte",
            price: 1050,
            description: "Our house latte with sweetened condensed milk",
            tag: "Bestseller",
            image: img("1572442388796-11668a67e53d", 700),
            featured: true,
          },
          { name: "Honey Cinnamon Latte", price: 1100 },
          { name: "Pistachio Latte", price: 1150, description: "House-made pistachio cream", tag: "New" },
          { name: "Café Mocha", price: 1000 },
        ],
      },
      {
        name: "Iced & Blended",
        items: [
          {
            name: "Iced Spanish Latte",
            price: 1150,
            tag: "Bestseller",
            image: img("1517701604599-bb29b565090c", 700),
            featured: true,
          },
          { name: "Iced Rose Latte", price: 1150, description: "Rose syrup, espresso and cold milk", tag: "Signature" },
          { name: "Iced Caramel Macchiato", price: 1150 },
          { name: "Cold Brew", price: 950, description: "Steeped for 18 hours" },
          { name: "Lotus Biscoff Frappé", price: 1250 },
          { name: "Mocha Frappé", price: 1150 },
        ],
      },
      {
        name: "Tea & More",
        items: [
          { name: "Karak Chai", price: 450 },
          { name: "Kashmiri Chai", price: 550, description: "With crushed pistachio" },
          { name: "Matcha Latte", price: 1200, description: "Ceremonial-grade, hot or iced" },
          { name: "Hot Chocolate", price: 950 },
          { name: "Fresh Mint Lemonade", price: 650 },
        ],
      },
      {
        name: "Desserts",
        items: [
          {
            name: "Blueberry Cheesecake",
            price: 1050,
            description: "Baked New York style with blueberry compote",
            tag: "Bestseller",
            image: img("1533134242443-d4fd215305ad", 700),
            featured: true,
          },
          { name: "Basque Burnt Cheesecake", price: 1100, description: "Caramelised top, creamy centre" },
          {
            name: "Triple Chocolate Fudge Cake",
            price: 950,
            image: img("1602351447937-745cb720612f", 700),
            featured: true,
          },
          { name: "Lotus Biscoff Cheesecake", price: 1150 },
          { name: "Tres Leches", price: 850 },
          { name: "Fudge Brownie & Ice Cream", price: 850 },
          { name: "Whole Cake (2 lb)", price: 4200, priceNote: "from", description: "Order 24 hours in advance" },
        ],
      },
      {
        name: "Fresh Bakes",
        items: [
          {
            name: "Butter Croissant",
            price: 550,
            description: "Laminated in-house, baked at 7 AM",
            image: img("1555507036-ab1f4038808a", 700),
            featured: true,
          },
          { name: "Almond Croissant", price: 750 },
          { name: "Pain au Chocolat", price: 700 },
          { name: "Cinnamon Roll", price: 650, description: "With cream cheese frosting" },
          { name: "Chocolate Chip Cookie", price: 400 },
          { name: "Banana Bread Slice", price: 550 },
        ],
      },
      {
        name: "All-day Brunch",
        items: [
          {
            name: "Blueberry Pancakes",
            price: 1350,
            description: "Three fluffy pancakes, maple syrup and butter",
            image: img("1528207776546-365bb710ee93", 700),
            featured: true,
          },
          { name: "Avocado Toast & Egg", price: 1450, description: "Sourdough, smashed avocado, poached egg" },
          { name: "Shakshuka", price: 1250, description: "With toasted sourdough" },
          { name: "Chicken Pesto Croissant", price: 1350 },
          { name: "Classic Club Sandwich", price: 1250, description: "Served with fries" },
        ],
      },
    ],
    footnote: "Delivery within 6 km of DHA Phase 6. Minimum order Rs 1,500.",
  },

  workspace: {
    heading: "Your favourite place to study & work",
    intro:
      "Upstairs is our quiet floor: big tables, soft light and plug points everywhere. Students, freelancers and remote teams are always welcome, so stay as long as you like.",
    image: img("1534040385115-33dcb3acba5b", 1200),
    secondImage: img("1522202176988-66273c2fd55f", 900),
    perks: [
      { title: "Fast Wi-Fi", text: "100 Mbps fibre with a backup line" },
      { title: "UPS backup", text: "Lights, Wi-Fi and plugs stay on during loadshedding" },
      { title: "Plug points", text: "At every table on the quiet floor" },
      { title: "Quiet zone", text: "No calls upstairs, call booth available" },
    ],
    pass: { name: "Study Pass", price: 1500, includes: "4 hours of seating, any hot or iced drink and one fresh bake" },
    cta: "Reserve a study table",
    ctaMessage: "Hi Brew & Bloom! I'd like to reserve a study table. Date, time and number of people:",
    note: "Group study room for up to 8 people, bookable on WhatsApp.",
  },

  instagramHandle: "brewandbloom.khi",
  gallery: [
    { src: img("1495474472287-4d71bcdd2085", 700), alt: "Two lattes with latte art", caption: "Coffee is better shared ☕" },
    { src: img("1563729784474-d77dbb933a9e", 700), alt: "Pink frosted cupcakes", caption: "Weekend cupcake drop 🌸" },
    { src: img("1600093463592-8e36ae95ef56", 700), alt: "Café seating surrounded by plants", caption: "Our green corner" },
    { src: img("1541167760496-1628856ab772", 700), alt: "Barista pouring steamed milk", caption: "Every cup, poured by hand" },
    { src: img("1578985545062-69928b1d9587", 700), alt: "Chocolate fudge cake", caption: "Chocolate o'clock" },
    { src: img("1559496417-e7f25cb247f3", 700), alt: "Iced latte on a table", caption: "Karachi heat? Iced latte." },
    { src: img("1464305795204-6f5bbfc7fb81", 700), alt: "Fresh berry tarts", caption: "Fresh from the oven" },
    { src: img("1509042239860-f550ce710b93", 700), alt: "Cappuccino with latte art next to a plant", caption: "Slow mornings" },
    { src: img("1488477181946-6428a0291777", 700), alt: "Strawberry and cream desserts in jars", caption: "New: strawberry cream jars" },
  ],

  reviews: [
    { name: "Areeba N. (sample)", rating: 5, text: "Best Spanish latte in DHA, and the blueberry cheesecake is unreal. I come here every Saturday morning.", source: "Demo review" },
    { name: "Hamza T. (sample)", rating: 5, text: "I work from the upstairs floor three days a week. Wi-Fi never drops, even during loadshedding, and nobody rushes you.", source: "Demo review" },
    { name: "Mahnoor S. (sample)", rating: 5, text: "Prepared for my exams here with the Study Pass. Quiet, comfortable and the croissants kept me going.", source: "Demo review" },
    { name: "Daniyal R. (sample)", rating: 4, text: "Lovely interiors and great coffee. It gets busy on weekend evenings, so come early for a window table.", source: "Demo review" },
    { name: "Zoya K. (sample)", rating: 5, text: "Ordered a 2 lb fudge cake for my mother's birthday on WhatsApp. Delivered on time and everyone loved it.", source: "Demo review" },
    { name: "Saad M. (sample)", rating: 5, text: "The pancakes and iced rose latte combo is my weekend treat. Friendly staff who remember your order.", source: "Demo review" },
  ],
  reviewsNote: "These are sample reviews written for this demo. The names and reviews are fictional.",

  hours: [
    { day: "Monday", hours: "8:00 AM – 12:00 AM" },
    { day: "Tuesday", hours: "8:00 AM – 12:00 AM" },
    { day: "Wednesday", hours: "8:00 AM – 12:00 AM" },
    { day: "Thursday", hours: "8:00 AM – 12:00 AM" },
    { day: "Friday", hours: "8:00 AM – 12:30 PM, 2:30 PM – 1:00 AM" },
    { day: "Saturday", hours: "8:00 AM – 1:00 AM" },
    { day: "Sunday", hours: "9:00 AM – 1:00 AM" },
  ],

  contact: {
    phone: "+92 300 1234567",
    whatsapp: "923001234567",
    whatsappMessage: "Hi Brew & Bloom! I'd like to place an order.",
    email: "hello@brewandbloom.pk",
    address: "Shop 7, Lane 3, Bukhari Commercial, DHA Phase 6, Karachi",
    mapQuery: "Bukhari Commercial, DHA Phase 6, Karachi",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
    googleReviews: "",
  },

  sections: {
    about: true,
    menu: true,
    gallery: true,
    reviews: true,
    hours: true,
    contact: true,
  },

  demoNotice: "Demo website. Brew & Bloom Café is a fictional café created by CRK Solutions to show what we can build.",
  credit: true,
};

export default siteConfig;
