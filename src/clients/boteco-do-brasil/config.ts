import type { ClientConfig, ImageAsset } from "@/config/types";

/**
 * Boteco Do Brasil, 62 Trongate, Merchant City, Glasgow G1 5EP. A Brazilian
 * bar, restaurant and late-night Latin club, open every day until 3am.
 *
 * Edit this file to change copy, images, colours, thresholds and contact
 * details. Secrets (GHL webhook URL, Meta CAPI token) go in env vars, never here.
 * This repo is public: keep the venue's pricing and deal terms out of it.
 *
 * THE OFFER: free hire of the back area (60 comfortable covers) for up to 4
 * hours, Monday to Friday; Friday finishes by 10pm, before the club night.
 * Saturday daytime (11am to 4pm) only now and then; no Saturday nights. A
 * minimum spend on food and drink applies and a deposit holds the date; the
 * figures are in ClickBright's onboarding notes and are only discussed on the
 * call. No prices on the page.
 *
 * PAGE (16 Dec 2026, the user's third brief): `funnel.mode: "card"`, after
 * the free-quote.uk landing pages ClickBright's user wants as the standard:
 * questions in a white card over a full-width photo, a navy strip of ticks,
 * then centred sections. The card asks occasion, guests, when, a rough food
 * and drink budget, the best time to call, then name, phone and email.
 * Nothing is turned away: off-target answers go to GHL as `needs_review`.
 *
 * TO CONFIRM WITH THE CLIENT:
 * - Proof: `landing.rating` and `landing.reviews` are empty, so the rating
 *   badge and reviews section don't show. Add a real Google rating and two or
 *   three guest quotes (with permission) to switch them on.
 * - Callback times: Morning, Afternoon and Evening (to 8pm). Check the rep
 *   covers evenings.
 * - Photos: from Boteco's TagVenue listing and website. Ask for originals.
 * - Contact phone: 0333 057 0475 (website). Only shown after an enquiry.
 */

const IMG = "/clients/boteco-do-brasil";

const PHOTO = {
  partyCrowd: {
    src: `${IMG}/party-crowd.jpg`,
    alt: "A packed party at Boteco Do Brasil, arms in the air under the red walls and Brazilian flags",
    position: "50% 40%",
  },
  birthday: {
    src: `${IMG}/birthday-cake.jpg`,
    alt: "A birthday cake with sparklers carried past the neon Boteco heart and gold balloons",
    position: "58% 42%",
  },
  nightOut: {
    src: `${IMG}/night-out.jpg`,
    alt: "A group with drinks under the yellow walls and Brazilian flag at Boteco",
    position: "45% 50%",
  },
  foodSpread: {
    src: `${IMG}/food-spread.jpg`,
    alt: "A table of Brazilian sharing plates: coxinhas, pão de queijo, grilled meats and dips",
  },
  dancing: {
    src: `${IMG}/dancing-flag.jpg`,
    alt: "Couples dancing salsa in front of a Brazilian flag",
    position: "30% 50%",
  },
  samba: {
    src: `${IMG}/samba-dancers.jpg`,
    alt: "Samba dancers in feathered carnival costume",
    position: "50% 35%",
  },
  cocktailBar: {
    src: `${IMG}/cocktail-bar.jpg`,
    alt: "The cocktail bar, decorated with Brazilian colours and bunting",
    position: "50% 40%",
  },
  dishes: {
    src: `${IMG}/brazilian-dishes.jpg`,
    alt: "Brazilian seafood stew, rice and sides on a wooden table",
  },
  front: {
    src: `${IMG}/trongate-front.jpg`,
    alt: "The red front of Boteco Do Brasil on Trongate, with tables outside",
  },
  platters: {
    src: `${IMG}/sharing-platters.jpg`,
    alt: "Two sharing platters of grilled fish, steak and chips",
  },
} satisfies Record<string, ImageAsset>;

const SITE = "https://www.botecodobrasil.com";

const config: ClientConfig = {
  id: "boteco-do-brasil",

  venue: {
    name: "Boteco Do Brasil",
    location: "Merchant City, Glasgow",
    timezone: "Europe/London",
    currency: "GBP",
    countryCode: "GB",
    phoneCountryCode: "44",
    websiteUrl: SITE,
  },

  contact: {
    phone: "0333 057 0475",
    phoneHref: "+443330570475",
    // No call buttons before an enquiry: ClickBright's rep calls every lead.
    hidePhone: true,
    email: "management@botecodobrasil.com",
    address: "62 Trongate, Glasgow G1 5EP",
    instagramUrl: "https://www.instagram.com/botecodobrasil/",
    facebookUrl: "https://www.facebook.com/botecodobrasilglasgow",
  },

  branding: {
    // The white lettering of the Boteco logo, cut out of its black badge.
    logoLight: { src: `${IMG}/logo-white.png`, alt: "Boteco Do Brasil", width: 720, height: 555 },
    logoDark: { src: `${IMG}/logo-dark.png`, alt: "Boteco Do Brasil", width: 720, height: 555 },
    favicon: `${IMG}/icon.png`,
    heroImage: PHOTO.birthday,
    // *word* is underlined in the hero headline.
    headline: "*Free* Private Hire for Your Party in Glasgow",
    subheadline: "Take over our back room for up to 60 guests, Monday to Friday, with your own bar and Brazilian food.",
    ctaTitle: "Check Your Date for Free Private Hire",
    // The closing section's headline.
    ctaText: "Check your date today",
    ctaButton: "Check My Date",
    trustPoints: ["No hire fee", "Up to 60 guests", "Merchant City, Glasgow"],
    keyFacts: [
      { label: "Venue hire", value: "Free" },
      { label: "Guests", value: "Up to 60" },
      { label: "Days", value: "Mon – Fri" },
    ],
    // The small pill under the card title.
    reassurance: "(takes 30 seconds)",
  },

  theme: {
    colors: {
      // The free-quote.uk palette, which happens to be Brazil's flag: white
      // page, near-black text, green for buttons, navy strips, gold stars.
      // Button green #15803D carries white text at 5.0:1; body grey 7.6:1;
      // input borders 3.0:1. The brighter #4EBA66 is only for decoration
      // (card border, tick circles, step icons).
      brand: "#101828",
      brandContrast: "#FFFFFF",
      accent: "#15803D",
      accentSoft: "#E8F5EC",
      accentContrast: "#FFFFFF",
      background: "#FFFFFF",
      surface: "#F6F7F9",
      text: "#101828",
      mutedText: "#4A5565",
      border: "#E5E7EB",
      panel: "#0A2540",
      panelContrast: "#FFFFFF",
      panelAccent: "#7DD39A",
      danger: "#C2410C",
      action: "#15803D",
      actionContrast: "#FFFFFF",
      input: "#8B95A7",
    },
    fonts: { display: "inter", body: "inter" },
    mode: "light",
    frame: "rounded",
  },

  funnel: {
    mode: "card",
    eventLayout: "tiles",
    eventTypes: [
      { id: "birthday", label: "Birthday party", emoji: "🎂", image: PHOTO.birthday },
      { id: "work-party", label: "Work night out", emoji: "🍻", image: PHOTO.nightOut },
      { id: "corporate", label: "Corporate event", emoji: "💼", image: PHOTO.foodSpread },
      { id: "society", label: "Society or club", emoji: "🎓", image: PHOTO.partyCrowd },
      { id: "celebration", label: "Celebration", emoji: "🥂", image: PHOTO.dancing },
      { id: "other", label: "Something else", emoji: "🎉", image: PHOTO.samba },
    ],

    // The back room seats 60; 30 is the soft minimum. Outside 30 – 60 goes
    // through as needs_review for the rep.
    guestRanges: [
      { id: "under-20", label: "Under 20", emoji: "👥", min: 1, max: 19 },
      { id: "20-29", label: "20 – 29", emoji: "👥", min: 20, max: 29 },
      { id: "30-45", label: "30 – 45", emoji: "🎊", min: 30, max: 45 },
      { id: "46-60", label: "46 – 60", emoji: "🎊", min: 46, max: 60 },
      { id: "61-100", label: "61 – 100", emoji: "🪩", min: 61, max: 100 },
      { id: "100-plus", label: "Over 100", emoji: "🪩", min: 101, max: null },
    ],

    // Relative, so nothing needs rolling forward each month.
    timeframes: [
      { id: "next-4-weeks", label: "Within a month", emoji: "⏰", crmLabel: "Within 4 weeks" },
      { id: "1-3-months", label: "In 1 – 3 months", emoji: "📅" },
      { id: "3-6-months", label: "In 3 – 6 months", emoji: "🗓️" },
      { id: "6-months-plus", label: "Later than that", emoji: "🔭", crmLabel: "6 months or more" },
      { id: "unsure", label: "Not sure yet", emoji: "🤔" },
    ],
    allowExactDate: false,

    // Food and drink only (there's no hire fee). Nothing is turned away:
    // under £1,000 or "not sure" goes to GHL as needs_review.
    budgetRanges: [
      { id: "under-500", label: "Under £500", emoji: "🍻", min: 0, max: 499 },
      { id: "500-1000", label: "£500 – £1,000", emoji: "🍹", min: 500, max: 999 },
      { id: "1000-2000", label: "£1,000 – £2,000", emoji: "🍾", min: 1000, max: 1999 },
      { id: "2000-plus", label: "£2,000+", emoji: "🥂", min: 2000, max: null },
      { id: "unsure", label: "Not sure yet", emoji: "🤔", min: 0, max: null },
    ],

    // The time is asked in the card; the day is "any" (the rep calls as soon as they can).
    callback: {
      optional: true,
      weekdays: [1, 2, 3, 4, 5],
      daysToShow: 5,
      slots: [
        { id: "morning", label: "Morning", emoji: "🌅", description: "9am – 12pm", until: 12 },
        { id: "afternoon", label: "Afternoon", emoji: "☀️", description: "12pm – 5pm", until: 17 },
        { id: "evening", label: "Evening", emoji: "🌙", description: "5pm – 8pm", until: 20 },
      ],
    },

    qualification: {
      minGuests: 30,
      maxGuests: 60,
      minBudget: 1000,
      belowMinGuests: "needs_review",
      aboveMaxGuests: "needs_review",
      belowMinBudget: "needs_review",
      borderline: "needs_review",
      minLeadDays: 7,
      shortNotice: "needs_review",
      offerWeekdays: [1, 2, 3, 4, 5],
      offDay: "needs_review",
    },

    outcomes: {
      qualified: {
        headline: "Thanks {firstName}, you’re on the list.",
        body: "Your free hire enquiry is with our events team.",
      },
      needs_review: {
        headline: "Thanks {firstName}, you’re on the list.",
        body: "Your enquiry is with our events team, and we’ll talk through the best way to host your group.",
      },
      not_suitable: {
        headline: "Thanks {firstName}.",
        body: "We’ve passed your details to our events team and they’ll be in touch if we can help.",
      },
    },

    stepCopy: {
      event: { title: "What’s the occasion?", subtitle: "" },
      guests: { title: "How many guests are you expecting?", subtitle: "A rough number is fine." },
      date: { title: "When is your party?", subtitle: "Free hire runs Monday to Friday." },
      budget: {
        title: "Roughly what’s your budget for food and drink?",
        subtitle: "There’s no hire fee. This just helps us plan the right package.",
      },
      callback: {
        title: "When’s the best time to call you?",
        subtitle: "We’ll call to check your date and book a viewing.",
      },
      contact: {
        title: "Where should we call you?",
        subtitle: "Last step. We’ll call at the time you picked.",
      },
    },
    submitLabel: "Check Availability",
    thankYouCall: {
      title: "Keep your phone close",
      text: "Our team will call at the time you picked to check your date and book a time for you to see the room.",
    },
  },

  tracking: {
    // ClickBright's GTM / Stape code goes in src/app/tracking-code.ts once
    // supplied. Leave gtmId and metaPixelId empty here so nothing loads twice.
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  landing: {
    badges: [
      { icon: "wallet", label: "No hire fee" },
      { icon: "users", label: "Up to 60 guests" },
      { icon: "glass", label: "Your own private bar" },
    ],

    howItWorks: {
      title: "Your party, sorted in 3 steps",
      steps: [
        {
          title: "Tell us about your party",
          text: "Answer a few quick questions: the occasion, your numbers and when you’d like it.",
        },
        {
          title: "We call you",
          text: "At the time you pick, we check your date, answer your questions and book you in to see the room.",
        },
        {
          title: "Party night",
          text: "Your own room, your own bar and Brazilian food, with no fee to hire the space.",
        },
      ],
    },

    about: {
      title: "Everything you need for a great night",
      body: "Take over the back of Boteco Do Brasil for up to four hours, with room for 60. There’s no fee to hire it: your group spends on food and drink, and we look after the rest.",
      image: PHOTO.dishes,
      features: [
        {
          icon: "glass",
          title: "A bar just for you",
          text: "We set up a private bar in the room, so nobody queues at the front.",
          image: PHOTO.cocktailBar,
        },
        {
          icon: "utensils",
          title: "Brazilian food",
          text: "Sharing petiscos, a buffet, or two or three courses, with veggie and vegan choices.",
          image: PHOTO.dishes,
        },
        {
          icon: "music",
          title: "Music, mics and screens",
          text: "A DJ, karaoke or a quiz, plus two 55-inch screens and a projector.",
          image: PHOTO.dancing,
        },
        {
          icon: "flame",
          title: "Stay for the club",
          text: "Hiring on a Friday? Your group gets free entry to our Latin club night.",
          image: PHOTO.partyCrowd,
        },
      ],
    },

    addOns: {
      title: "Add something special",
      intro: "Ask about any of these when we call.",
      items: [
        { emoji: "💃", name: "Samba dancers", text: "In full carnival costume" },
        { emoji: "🍹", name: "Cocktail masterclass", text: "Caipirinhas and mojitos" },
        { emoji: "🕺", name: "Salsa class", text: "Everyone up dancing" },
        { emoji: "🎧", name: "DJ" },
        { emoji: "🎤", name: "Karaoke or a quiz" },
        { emoji: "🎈", name: "Balloons and giant numbers" },
        { emoji: "🎨", name: "Face painter" },
        { emoji: "📸", name: "Photographer" },
      ],
    },

    gallery: {
      title: "Brazilian food, cocktails and a proper party",
      images: [PHOTO.partyCrowd, PHOTO.dishes, PHOTO.cocktailBar, PHOTO.platters, PHOTO.foodSpread, PHOTO.front],
    },

    faqs: {
      title: "Frequently asked questions",
      items: [
        {
          question: "Is the room really free to hire?",
          answer:
            "Yes, there’s no hire fee. We ask for a minimum spend on food and drink, which depends on the day and your group. We’ll talk it through when we call.",
        },
        {
          question: "Which days can I book?",
          answer:
            "Monday to Friday, for up to four hours. Friday parties finish by 10pm, before our club night starts. Saturday daytime, 11am to 4pm, is sometimes possible: ask when we call.",
        },
        {
          question: "How many people can come?",
          answer:
            "The back room holds 60 comfortably. For a bigger group, tell us your numbers and we’ll talk through the options.",
        },
        {
          question: "What food do you serve?",
          answer:
            "Brazilian food from our own kitchen: sharing petiscos, a buffet, or a two or three-course dinner with steak, fish, and vegetarian and vegan dishes.",
        },
        {
          question: "How do I secure my date?",
          answer:
            "Come and see the room first. If you’d like to go ahead, a deposit holds your date, and it comes off your final bill.",
        },
      ],
    },

    visit: {
      title: "62 Trongate, Merchant City",
      text: "In the middle of Glasgow’s Merchant City, a short walk from Argyle Street station. Open every day until 3am.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Boteco+Do+Brasil+62+Trongate+Glasgow+G1+5EP",
    },
  },

  seo: {
    title: "Free Private Hire in Glasgow | Boteco Do Brasil, Merchant City",
    description:
      "Hire the back room at Boteco Do Brasil for free: up to 60 guests, Monday to Friday, with a private bar and Brazilian food. Check your date in 30 seconds.",
    // Paid-traffic page: keep it out of search so it doesn't compete with botecodobrasil.com.
    noindex: true,
  },
};

export default config;
