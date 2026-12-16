# Private-hire lead funnel: Boteco Do Brasil, Glasgow

A reusable, multi-step enquiry funnel for venues. One question per screen, photo cards, auto-advance on tap, a qualification score, and delivery straight into a GoHighLevel workflow. One codebase serves many venues: each Vercel project picks a client config with `CLIENT_ID`.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Vercel. No CMS, no database.

```
Occasion → Guests → Date / timeframe → Name, phone, email → Thank-you
```

**Boteco Do Brasil, card layout (16 Dec 2026, current).** `funnel.mode: "card"` (`src/components/landing/`), after the free-quote.uk landing pages the user wants as the standard: Inter, a white question card with a green border over a full-width photo, emoji answer tiles, a progress bar, a navy strip of ticks, then centred sections with pill labels (how it works, what's included, add-ons, gallery, FAQ, find us, closing call to action). The card asks occasion, guests, when, a rough food and drink budget and the best time to call, then name, phone and email; GHL gets every answer (callback day "any", the chosen time). Nothing is turned away. The rating badge and reviews render only when `landing.rating` / `landing.reviews` are set with real figures.

**Boteco Do Brasil, single-page enquiry form (16 Dec 2026, replaced the same day).** The quiz was replaced, at the user's request, by a one-page form after The Bank's page: the offer, then a card asking only name, phone and email (`funnel.mode: "form"`, `src/components/enquiry/`), then what's included, who it's for, photos, how it works and questions, with a phone-only sticky button once the form scrolls away. It posts to the same `/api/lead`; in form mode the quiz answers arrive blank, GHL gets `source: "Private hire enquiry form"` and the tag `private-hire-form`, and the summary tells the rep to ask about the occasion, date and numbers. The bot timer is 1.5s for the form (autofill is quick) and 4s for the quiz. Look: forest green, cream and mango, Onest throughout, one Copacabana wave band (`.waves` in globals.css), the white logo cut out of its black badge. The quiz config is still there, so `mode: "quiz"` switches back.

**Boteco Do Brasil, free-hire funnel (first build, 15 Dec 2026).** Cloned from The Nook (github.com/SamClickBright/thenook) at 4348998, so fixes can be cherry-picked either way. The offer is free hire of the 60-cover back room, Monday to Friday, with a minimum spend that's talked through on the call. Built for volume: ClickBright's rep calls every lead within minutes, so the funnel asks four things and turns nobody away. Three config options make that possible: an empty `funnel.budgetRanges` drops the budget step (GHL gets an empty `budget`), `funnel.callback.optional` with no `slots` asks for no call time, and `funnel.thankYouCall` replaces the thank-you call card, which otherwise says the call comes from the venue's number. Timeframes are relative ("Next 4 weeks"), so nothing rolls forward monthly. The contact step asks for phone before email. `contact.hidePhone` keeps call buttons off everything before the thank-you page.

---

## Quick start

```bash
npm install
cp .env.example .env.local      # set GHL_WEBHOOK_URL (or use the mock below)
npm run dev                     # http://localhost:3000
```

Test without touching the CRM:

```bash
npm run mock:webhook            # prints every payload on http://localhost:4545/hook
```

Then set `GHL_WEBHOOK_URL=http://localhost:4545/hook` in `.env.local`. `FAIL_FIRST=2 npm run mock:webhook` makes the first two requests fail, to watch the retries work.

API checks (22 cases: outcomes, validation, bots, duplicates, rate limit) against a running server:

```bash
bash scripts/api-test.sh http://localhost:3000
```

---

## Adding a new venue

1. Copy `src/clients/boteco-do-brasil/` to `src/clients/<new-id>/` and edit `config.ts`.
2. Put logos/photos in `public/clients/<new-id>/` (or use URLs from the GHL media library).
3. Register it in `src/clients/index.ts`.
4. New Vercel project from the same repo, with `CLIENT_ID=<new-id>` and that venue's `GHL_WEBHOOK_URL`.

The build fails with a clear message if a config is wrong (duplicate ids, bad colours, bad GTM id…), so mistakes never reach a live page.

### What the config controls

| Area | Fields |
| --- | --- |
| Venue | name, location, timezone, currency, website, privacy policy (optional: without one, the built-in `/privacy` notice is used) |
| Contact | phone (display + E.164), email, address, socials |
| Branding | light/dark logo, favicon, hero image, optional full-bleed `mobileHeroImage`, eyebrow, headline (`*words*` render in accent italics), subheadline, trust points, reassurance line, optional key facts (statement-style panel instead of the arched photo) and panel background photo. Optional `ctaTitle` (title over the first question and the closing section), `ctaText` (line under the first answers, desktop only), `ctaButton` (label of the buttons that return to the questions) and `heroOffer` (one line under the headline in the phone photo band, which then also carries the logo so question 1 starts high up the screen) |
| Theme | 10 colour tokens (+ optional panel / danger colours), display + body font (pick from `src/lib/fonts.ts`), light or dark mode, arched or rounded photo frames |
| Funnel | event types (with photos, as big cards, thumbnail rows or a 3-up photo grid: `eventLayout: "tiles"`), guest ranges, timeframes, exact-date toggle, budget ranges, callback days/slots (`callback.optional` drops the day step and makes the time a choice on the contact step), `submitLabel`, `thankYouNote`, optional per-step titles |
| Qualification | min guests, capacity, min budget, outcome for each rule, short-notice days. Event types can override min/max guests and min budget |
| Outcome copy | headline + body for each outcome (`{firstName}` placeholder) |
| Landing info | stats, trust badges, spaces with prices, about + features, package menus (tabs, optionally on a light "paper" band), entertainment price lists, gallery, how it works, FAQs, location. Shown below the funnel; each block is optional |
| Colour roles | `theme.colors.action` is the one colour for buttons, picked answers and progress, so the next step always stands out. `theme.colors.paper` is the palette for `tone: "paper"` sections |
| Way back to the questions | Once a visitor scrolls past the funnel, a bar with `branding.ctaButton` ("Check availability" by default) follows them (bottom on phones, top on desktop) until the closing call to action |
| Hard stop | `funnel.exit`: when the answers so far score `not_suitable`, the visitor sees this screen (alternatives + "Change my answer") instead of the next question. Nothing is sent to the CRM. Leave it out to let every enquiry through |
| Tracking | GTM id + optional first-party origin, Meta Pixel id, Consent Mode default, which outcomes count as conversions, hashed contact data for CAPI |
| SEO | title, description, noindex |

### How qualification works

Every range the guest picks has a `min` and `max`. Against each threshold the range is:

- **below**: the whole range is under the minimum → uses `belowMinGuests` / `belowMinBudget`
- **above**: the whole range is over capacity → uses `aboveMaxGuests`
- **borderline**: it straddles the line (e.g. "£2k – £5k" against a £3k minimum) → uses `borderline`

Exact dates sooner than `minLeadDays` use `shortNotice`, and any timeframe can force an outcome (e.g. "just browsing" → `needs_review`). The worst result wins: `not_suitable` > `needs_review` > `qualified`.

With `funnel.exit` set, the browser scores the answers after every step and stops at the first `not_suitable` (The Nook used a budget under £1,000; Boteco has no exit), firing a `funnel_exit` dataLayer event with the step and reason.

The browser never decides: the API re-scores every submission with the server's copy of the config. Every lead goes to GHL whatever the outcome, so the venue still sees low-budget enquiries and can choose what to do with them. The visitor never sees an internal label, only the outcome copy.

---

## GoHighLevel setup

1. **Create the custom fields** below (Settings → Custom Fields → Contact). Put them in one folder, e.g. "Private hire enquiry".
2. **Automation → Workflows → Create workflow → Trigger: Inbound Webhook.** Copy the URL.
3. Put it in `GHL_WEBHOOK_URL` (Vercel env vars, **Production** only). It is never sent to the browser.
4. Send one test enquiry, then in the trigger click **Fetch sample requests** to load the keys.
5. Add **Create/Update Contact**: map `first_name`, `last_name`, `email`, `phone`, then each custom field to its key from the table.
6. Branch on `lead_outcome` (If/Else) to tag, assign, notify or start nurture per outcome.

### Custom fields (Boteco Do Brasil)

Dropdown values must match exactly, including spaces and the plain hyphen. Copy them from here. The funnel sends these exact strings, built from `src/clients/boteco-do-brasil/config.ts`; if an answer's wording changes there, add the new option in GHL too.

| GHL field | Type | Webhook key | Values the funnel sends |
| --- | --- | --- | --- |
| Event Type | Dropdown (single) | `event_type` | `Birthday party`<br>`Work night out`<br>`Corporate event`<br>`Club or society`<br>`Celebration`<br>`Something else` |
| Guest Count | Dropdown (single) | `guest_count` | `Under 20 guests`<br>`20 - 29 guests`<br>`30 - 45 guests`<br>`46 - 60 guests`<br>`61 - 100 guests`<br>`Over 100 guests` |
| Event Timeframe | Dropdown (single) | `event_timeframe` | `Within 4 weeks`<br>`1 - 3 months`<br>`3 - 6 months`<br>`6 months or more`<br>`Not sure yet`<br>or the month of their date (e.g. `March 2027`), so use a Single line field if you'd rather not add months |
| Event Date | Date & time (collect: Date) | `event_date` | `2027-03-17`, or blank when they chose a timeframe |
| Lead Outcome | Dropdown (single) | `lead_outcome_label` | `Qualified`<br>`Needs review` (`Not suitable` never arrives: nothing is turned away) |
| Lead Outcome Reasons | Single line | `lead_outcome_reasons` | e.g. `guests_below_minimum, short_notice` (under 30 or over 60 guests, a date within 7 days) or `outside_offer_days` (an exact date on a Saturday or Sunday) |
| Enquiry Summary | Multi line | `summary` | one line with every answer, for notes and notifications |
| UTM Source, UTM Medium, UTM Campaign, UTM Content, UTM Term | Single line | `utm_source` … `utm_term` | from the ad link |
| Facebook Click ID | Single line | `fbclid` | needed later for offline conversions to Meta |
| Landing Page | Single line | `page_url` | |
| Enquiry ID | Single line | `submission_id` | UUID, to find a submission in the logs |

Not used here: `budget` (always blank), `callback_day` (always "Any day") and `callback_time` (always "Any time"). The rep calls straight away and talks the minimum spend through on the call.

### Payload (flat JSON)

| Key | Example |
| --- | --- |
| `first_name`, `last_name`, `full_name` | Sarah, Jones, Sarah Jones |
| `email`, `phone` | sarah@…, `+447700900123` (always E.164) |
| `event_type`, `event_type_id` | Wedding reception, `wedding` |
| `guest_count`, `guest_count_min`, `guest_count_max` | 51 - 80 guests, 51, 80 (`max` is null for the top band) |
| `event_date` | `2027-06-12` (blank if a month was chosen) |
| `event_timeframe`, `event_timeframe_id` | June 2027 / January 2027, `exact` / `jan-2027` |
| `budget`, `budget_min`, `budget_max` | £3,000 - £6,000, 3000, 5999 |
| `callback_day`, `callback_date`, `callback_time`, `callback_time_id` | Tuesday 8 December 2026, `2026-12-08`, Evening (5pm - 8pm), `evening` |
| `lead_outcome`, `lead_outcome_label`, `lead_outcome_reasons` | `qualified`, Qualified, `budget_borderline` |
| `tags` | `private-hire-funnel, lead-qualified, event-wedding` |
| `summary` | One line for notes/notifications |
| `venue`, `client_id`, `source`, `page_url` | |
| `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `referrer` | first-touch attribution for the session |
| `submission_id`, `submitted_at` | UUID, ISO timestamp |

Keep keys stable once a workflow is mapped.

---

## Tracking

Nothing personal ever goes into the dataLayer, the pixel or a URL: only option ids, step names and outcomes. Tracking scripts load only on production builds; set `DISABLE_TRACKING=1` on Vercel Preview. `NEXT_PUBLIC_TRACKING_DEBUG=1` logs every event to the console.

### dataLayer events

| Event | When | Params |
| --- | --- | --- |
| `funnel_view` | Funnel loads | `venue`, `resumed_at_step` |
| `funnel_step_complete` | Each step finished | `step_id`, `step_number`, `answer` (option id) |
| `funnel_submit_error` | Send failed | `error_type` |
| `funnel_exit` | Answers ruled the enquiry out (`funnel.exit`) | `step_id`, `answer`, `reasons` |
| `exit_action` | Button on the exit screen | `action` |
| `funnel_complete` | Thank-you page, every outcome | `lead_outcome`, `event_type`, `guest_band`, `budget_band`, `timeframe`, `event_id` |
| `generate_lead` | Thank-you page, conversion outcomes only | same + `currency` |
| `click_to_call` | Any phone link | `location` |
| `cta_click` | A "Check availability" button below the funnel | `location` (`sticky_bar`, `how_it_works`, `footer_cta`) |
| `packages_tab` | A package menu tab | `tab` |

Conversion events fire once per enquiry: refreshing or revisiting `/thank-you` doesn't re-fire them.

### Meta

- **Pixel:** set `tracking.metaPixelId` only if the pixel isn't already in GTM, otherwise events double-count. The funnel fires `PageView`, a custom `FunnelStart`, and `Lead` (conversion outcomes only), and only through its own pixel: `metaEvent()` does nothing unless that pixel loaded (`window.__phfOwnPixel`). With the pixel in GTM (the usual setup), the site never calls `fbq` itself, so GTM's Lead tag on `generate_lead` is the only browser Lead.
- **Conversions API:** set `META_CAPI_ACCESS_TOKEN` (and `META_PIXEL_ID` if the pixel id isn't in the config). The API route sends a server-side `Lead` after the response, using the same `event_id` as the browser so Meta counts it once. Email, phone and name are SHA-256 hashed on the server before sending. Turn that off with `tracking.capiSendHashedContact: false` if the venue's privacy policy doesn't cover it.
- If the pixel runs in GTM, add `{{DLV - event_id}}` as the **Event ID** on the GTM Lead tag (triggered by `generate_lead`) so dedup still works.
- Use `META_CAPI_TEST_EVENT_CODE` to watch events arrive in Events Manager → Test events, then remove it.

### GTM / server-side GTM

**Boteco Do Brasil:** no tracking code yet. When ClickBright supplies the GTM / Stape head and body snippets, paste them exactly as supplied into `src/app/tracking-code.ts` (`TRACKING_HEAD` without its `<script>` tags, `TRACKING_BODY_NOSCRIPT` without its `<noscript>` tags) and set `SST_SERVER_ORIGIN` to the `o="…"` value in Stape's snippet. `src/app/layout.tsx` renders the `gtag('set', {server_container_url})` line in its own script above the head code (see the root CLAUDE.md for why), and renders nothing while those values are empty. Leave `tracking.gtmId` and `tracking.metaPixelId` empty, or things load twice. Stape's first-party cookies need the funnel served on the same domain as the Stape subdomains. Tracking isn't done until the live site shows GA4 hits going to the sst domain, not `*.google-analytics.com`, and the `FPID` and `FPLC` cookies appear.

Set `tracking.gtmId`. For a first-party or server-side container that serves `gtm.js`, set `tracking.gtmOrigin` (e.g. `https://sst.example.co.uk`). `tracking.consentDefault` sends a Consent Mode v2 default before GTM loads; leave it out if a CMP inside GTM handles consent.

---

## Privacy notice

If a venue has no privacy policy, leave `venue.privacyPolicyUrl` out and the funnel links to a built-in `/privacy` page generated from the config (who you are, what's collected, who it's shared with, rights, ICO for UK venues). It adapts to the tracking settings. **Have the venue review it** before going live; it's a plain-English starting point, not legal advice.

## Security and reliability

- Webhook URL and tokens live only in server env vars (`server-only` modules); verified absent from the built page.
- Strict server validation (zod) built from the config, so only real option ids are accepted. Dates and callback days are checked in the venue's timezone.
- Same-origin check (`ALLOWED_ORIGINS` adds more), JSON only, 16 KB body cap.
- Bots: hidden honeypot field + minimum completion time. Both get a fake success and are never forwarded.
- Duplicates: per-run `submissionId` (double clicks, retries, refreshes) plus a 30-minute fingerprint of email + phone + event + date (second tab, going back and resending). Repeats get the original response and aren't re-sent.
- Rate limit: 5 submissions per IP per 10 minutes.
- GHL delivery: 8 s timeout, up to 3 attempts with backoff on network errors, 408/425/429 and 5xx. If all fail, the visitor sees a retry message with the phone number, and the same submission can be retried safely.
- Logs are JSON lines with submission id, outcome and status, never personal data.
- Security headers: nosniff, referrer policy, permissions policy, HSTS, `frame-ancestors` (set `ALLOWED_FRAME_ANCESTORS` to embed in an iframe).

**Note:** with no database, the rate limit and duplicate memory live per server instance. Vercel reuses instances (Fluid compute) so this catches real-world repeats, but for a hard limit across all instances add a Vercel Firewall rule: **Firewall → Rate limiting → path `/api/lead`, 10 requests / 10 min / IP**.

---

## Deploying to Vercel

1. Push this folder to a Git repo and import it in Vercel (framework: Next.js, defaults are fine).
2. Environment variables:

| Variable | Production | Preview |
| --- | --- | --- |
| `CLIENT_ID` | `boteco-do-brasil` | `boteco-do-brasil` |
| `GHL_WEBHOOK_URL` | client's live webhook | a test workflow's webhook, or leave unset |
| `DISABLE_TRACKING` | (unset) | `1` |
| `META_CAPI_ACCESS_TOKEN` | token | (unset) |
| `SITE_URL` | the funnel's domain | (unset) |

3. Add a custom domain (e.g. a `hire.` subdomain of a Boteco domain, matching the Stape subdomains) and point the ad campaigns at it.
4. Submit one real test enquiry and check it arrives in the GHL workflow's execution log.

---

## Project map

```
src/clients/<id>/config.ts     ← everything a venue edits
src/clients/index.ts           ← registry + build-time config checks
src/config/types.ts            ← config schema (documented)
src/app/page.tsx               ← funnel
src/app/thank-you/page.tsx     ← confirmation page
src/app/api/lead/route.ts      ← validation → scoring → GHL → CAPI
src/components/funnel/         ← funnel UI (steps, cards, side photo panel)
src/lib/qualification.ts       ← scoring rules
src/lib/server/                ← schema, guards, GHL, payload, Meta CAPI (server-only)
scripts/mock-webhook.mjs       ← local GHL stand-in
scripts/api-test.sh            ← API test suite
```
