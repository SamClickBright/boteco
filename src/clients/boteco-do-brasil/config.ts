import type { ClientConfig, ImageAsset } from "@/config/types";

/**
 * Boteco Do Brasil, 62 Trongate, Merchant City, Glasgow G1 5EP. A Brazilian
 * bar, restaurant and late-night Latin club, open every day until 3am.
 * Owner and director: Luigi Aseni.
 *
 * Edit this file to change copy, images, colours, thresholds and contact
 * details. Secrets (GHL webhook URL, Meta CAPI token) go in env vars, never here.
 *
 * Sources: the onboarding checklist (Google Doc "Boteco De Brasil — Onboarding
 * Call Checklist"), the sales call (9 Dec 2026) and onboarding call (10 Dec
 * 2026) with Luigi, and botecodobrasil.com.
 *
 * THE OFFER (from the onboarding call):
 * - Free hire of the back area: half the venue, 60 comfortable covers, for up
 *   to 4 hours (e.g. 6pm to 10pm). Monday to Friday; Friday finishes by 10pm
 *   because the club night starts charging at 11pm. Saturday 11am to 4pm only,
 *   with very little flexibility (Celtic match-day crowds). No Saturday nights.
 * - A minimum spend applies (£2,000, with flexibility Monday to Wednesday) but
 *   Luigi said keep it "in the back of mind, don't push too hard". Minimum
 *   30 guests, also not pushed. So the page says "no hire fee, a minimum spend
 *   on food and drink" without a figure, and nothing is turned away.
 * - £300 deposit at the viewing, redeemable on the bill (the rep pre-frames it
 *   on the call). The page only says a deposit holds the date.
 * - Free entry to the club for a Friday group that stays on.
 * - No prices on the page: Luigi prices at the viewing.
 *
 * PAGE (redesigned 16 Dec 2026 after the user rejected the quiz build): a
 * single-page enquiry form after The Bank's page (hirethebankswindon.co.uk):
 * the offer and a three-field form (name, phone, email) first, then what's
 * included, who it's for, photos, how it works and questions. ClickBright's
 * rep calls every lead within minutes and qualifies on the call, so nothing
 * else is asked. Not the website's look: forest green, cream and mango,
 * Onest throughout, and one Copacabana wave band.
 *
 * TO CONFIRM WITH THE CLIENT (assumptions until then):
 * - Photos: from Boteco's TagVenue listing (watermark strip cropped off) and
 *   botecodobrasil.com. Ask for originals, especially of the back room set up
 *   for a private party, and the AV screens.
 * - Proof: no reviews are shown yet. Ask for the Google rating, two or three
 *   guest quotes, and permission to name past hosts (the Brazilian consulate,
 *   Strathclyde University groups, the Scottish Licensed Trade awards
 *   after-party, all mentioned on the sales call).
 * - The thank-you page says the team calls "usually within minutes on
 *   weekdays": check it matches the rep's hours.
 * - Contact phone: 0333 057 0475 (website). A 0141 406 4561 number is listed
 *   for private events elsewhere. Only shown after an enquiry is sent.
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
  barCrowd: {
    src: `${IMG}/bar-crowd.jpg`,
    alt: "A busy night in the bar under red neon",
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
  sambaNight: {
    src: `${IMG}/samba-night.jpg`,
    alt: "Samba dancers performing in the middle of a party crowd",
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
    // No call buttons before an enquiry: ad traffic goes through the funnel,
    // and ClickBright's rep calls every lead back within minutes.
    hidePhone: true,
    email: "management@botecodobrasil.com",
    address: "62 Trongate, Glasgow G1 5EP",
    instagramUrl: "https://www.instagram.com/botecodobrasil/",
    facebookUrl: "https://www.facebook.com/botecodobrasilglasgow",
  },

  branding: {
    // The white lettering of the Boteco logo, cut out of its black badge.
    logoLight: { src: `${IMG}/logo-white.png`, alt: "Boteco Do Brasil", width: 720, height: 555 },
    logoDark: { src: `${IMG}/logo-white.png`, alt: "Boteco Do Brasil", width: 720, height: 555 },
    favicon: `${IMG}/icon.png`,
    // The one professionally shot photo: sharp, warm, and it says "party".
    heroImage: PHOTO.birthday,
    // The offer is the headline, as on The Bank: free hire is what converts.
    headline: "Free private hire at Boteco Do Brasil",
    subheadline:
      "Take over our back room for your party, Monday to Friday. Up to 60 guests, your own bar and Brazilian food, with no fee to hire it.",
    ctaTitle: "Check your date",
    ctaText: "Leave your details and we’ll call you to check availability.",
    ctaButton: "Check availability",
    trustPoints: ["No hire fee", "Up to 60 guests", "Merchant City, Glasgow"],
    keyFacts: [
      { label: "Venue hire", value: "Free" },
      { label: "Guests", value: "Up to 60" },
      { label: "Days", value: "Mon – Fri" },
    ],
    reassurance: "Leave your name and number and we’ll call you to check your date. No hire fee, no obligation.",
  },

  theme: {
    colors: {
      // Not the website's red and yellow. Deep forest green (the tiled walls
      // of a Rio boteco, the Mata Atlântica), sand-cream text, and mango kept
      // for the one thing to tap. Contrast: text 13.5:1, muted 9.5:1 (7.9:1 on
      // the form card), button text on mango 7.5:1, input borders 3.5:1.
      brand: "#F6F0E6",
      brandContrast: "#0E2A22",
      accent: "#9FD8B8",
      accentSoft: "#1D4639",
      accentContrast: "#0E2A22",
      background: "#0E2A22",
      surface: "#16392E",
      text: "#F6F0E6",
      mutedText: "#BFD0C6",
      border: "#2F5547",
      panel: "#0A211A",
      panelContrast: "#F6F0E6",
      panelAccent: "#9FD8B8",
      danger: "#FFB4A3",
      action: "#FF9E45",
      actionContrast: "#0E2A22",
      input: "#6E8C80",
    },
    // One clean modern grotesk for everything, set large and tight.
    fonts: { display: "onest", body: "onest" },
    mode: "dark",
    frame: "rounded",
  },

  funnel: {
    // Single-page enquiry form (16 Dec 2026, user's call): name, phone and
    // email only; the rep asks about the occasion, date and numbers on the
    // call. The quiz options below are unused but kept so it can switch back.
    mode: "form",
    eventLayout: "tiles",
    eventTypes: [
      { id: "birthday", label: "Birthday party", image: PHOTO.birthday },
      { id: "work-party", label: "Work night out", image: PHOTO.nightOut },
      { id: "corporate", label: "Corporate event", image: PHOTO.foodSpread },
      { id: "society", label: "Club or society", image: PHOTO.barCrowd },
      { id: "celebration", label: "Celebration", image: PHOTO.dancing },
      { id: "other", label: "Something else", image: PHOTO.samba },
    ],

    // Nothing is turned away: the back room seats 60, and 30 is the minimum
    // Luigi keeps "in the back of mind". Bands outside 30 – 60 go through as
    // needs_review so the rep can suggest the right option on the call.
    guestRanges: [
      { id: "under-20", label: "Under 20", min: 1, max: 19 },
      { id: "20-29", label: "20 – 29", min: 20, max: 29 },
      { id: "30-45", label: "30 – 45", min: 30, max: 45 },
      { id: "46-60", label: "46 – 60", min: 46, max: 60 },
      { id: "61-100", label: "61 – 100", min: 61, max: 100 },
      { id: "100-plus", label: "Over 100", min: 101, max: null },
    ],

    // Relative timeframes never go stale, so nothing needs rolling forward
    // each month (a chore on Rhum Tavern and The Nook). GHL also stores the
    // submission date, and the rep calls within minutes.
    timeframes: [
      { id: "next-4-weeks", label: "Next 4 weeks", crmLabel: "Within 4 weeks" },
      { id: "1-3-months", label: "1 – 3 months" },
      { id: "3-6-months", label: "3 – 6 months" },
      { id: "6-months-plus", label: "Over 6 months", crmLabel: "6 months or more" },
      { id: "unsure", label: "Not sure yet", description: "Happy to be guided" },
    ],
    allowExactDate: true,

    // No budget question: the minimum spend is talked through on the call.
    budgetRanges: [],

    // No callback step and no time preference: the rep calls straight away.
    callback: {
      optional: true,
      weekdays: [1, 2, 3, 4, 5],
      daysToShow: 5,
      slots: [],
    },

    qualification: {
      minGuests: 30,
      maxGuests: 60,
      minBudget: 0,
      belowMinGuests: "needs_review",
      aboveMaxGuests: "needs_review",
      belowMinBudget: "needs_review",
      borderline: "needs_review",
      minLeadDays: 7,
      shortNotice: "needs_review",
      // Free hire is Monday to Friday. A weekend date still goes through,
      // flagged for the rep (Saturday 11am – 4pm is sometimes possible).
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
      event: {
        title: "What’s the occasion?",
        subtitle: "Pick one to start.",
      },
      guests: {
        title: "How many guests?",
        subtitle: "A rough number is fine. The room holds up to 60.",
      },
      date: {
        title: "When’s your party?",
        subtitle: "Free hire is Monday to Friday. A rough idea is fine.",
      },
      contact: {
        title: "Who should we call?",
        subtitle: "We’ll call to check your date and book a time for you to see the room.",
      },
    },
    offDayNote: "Free hire is Monday to Friday. Saturday daytime is sometimes possible, so carry on and we’ll talk it through when we call.",
    submitLabel: "Check availability",
    phoneHint: "We’ll call this number to check your date.",
    thankYouCall: {
      title: "Keep your phone close",
      text: "Our team will call to check your date and book a time for you to see the room, usually within minutes on weekdays.",
    },
  },

  tracking: {
    // ClickBright's GTM / Stape code goes in src/app/tracking-code.ts once
    // supplied. Leave gtmId and metaPixelId empty here so nothing loads twice.
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  landing: {
    about: {
      title: "The back room is yours",
      body: "Take over the back of Boteco Do Brasil for up to four hours, with room for 60. There’s no fee to hire it: your group spends on food and drink, and we look after the rest.",
      image: PHOTO.dishes,
      features: [
        {
          icon: "glass",
          title: "A bar just for your group",
          text: "We set up a private bar in the room, so nobody queues at the front.",
        },
        {
          icon: "utensils",
          title: "Brazilian food your way",
          text: "Sharing petiscos, a buffet, or two or three courses, with vegetarian and vegan choices.",
        },
        {
          icon: "music",
          title: "Music, mics and screens",
          text: "A DJ, karaoke or a quiz, plus two 55-inch screens and a projector for presentations.",
        },
        {
          icon: "flame",
          title: "Stay for the club",
          text: "Hiring on a Friday? Your group gets free entry to our Latin club night afterwards.",
        },
      ],
    },

    occasions: {
      title: "Made for",
      items: [
        { name: "Birthdays", text: "18ths to 60ths, with cake, balloons and giant numbers if you want them." },
        { name: "Work nights out", text: "Team socials, leaving dos and Christmas parties with your own bar." },
        { name: "Corporate events", text: "Present on the big screens, then food and drinks for the team." },
        { name: "Societies and clubs", text: "Uni societies, sports teams and dance groups. Ask about a salsa class." },
      ],
    },

    gallery: {
      title: "Food and the venue",
      images: [PHOTO.platters, PHOTO.foodSpread, PHOTO.front],
    },

    howItWorks: {
      title: "How it works",
      steps: [
        { title: "Leave your details", text: "Name, number and email. That’s it." },
        { title: "We call you", text: "We check your date, your numbers and what you’d like." },
        {
          title: "Come and see the room",
          text: "Viewings Monday to Friday 3pm to 7pm, and Saturday 11am to 4pm.",
        },
      ],
    },

    faqs: {
      title: "Questions",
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
          question: "Can we add entertainment?",
          answer:
            "Yes: samba dancers, a salsa class, a cocktail masterclass, a DJ, karaoke, a face painter, balloons and a photographer. We’ll go through it on the call.",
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
      text: "In the middle of Glasgow’s Merchant City, a short walk from Argyle Street station.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Boteco+Do+Brasil+62+Trongate+Glasgow+G1+5EP",
    },
  },

  seo: {
    title: "Free Private Hire in Glasgow | Boteco Do Brasil, Merchant City",
    description:
      "Hire the back room at Boteco Do Brasil for free: up to 60 guests, Monday to Friday, with a private bar, Brazilian food, DJ and karaoke. Check your date in under a minute.",
    // Paid-traffic page: keep it out of search so it doesn't compete with botecodobrasil.com.
    noindex: true,
  },
};

export default config;
