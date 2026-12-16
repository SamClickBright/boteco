# Design and UX audit: Boteco Do Brasil

## Redesign, 16 December 2026: single-page enquiry form

The user rejected the quiz build: the photo cards, the TagVenue crowd photos, Bricolage and the black, yellow and red palette read as dated and messy. Brief: copy The Bank's page structure, an enquiry form instead of a funnel, as few questions as possible, modern and clean, and nothing from botecodobrasil.com's look. Skill used: frontend-design.

| Choice | Why |
| --- | --- |
| Forest green #0E2A22, cream #F6F0E6, mango #FF9E45 for the button only | Rio boteco tiles and the Mata Atlântica rather than the website's red and yellow; one colour means "tap here" |
| Onest for everything, semibold and tight for headings | One clean modern grotesk; personality comes from size and spacing, not a novelty face |
| One Copacabana wave band | The single decorative device; everything else is type, space and photos |
| Three fields (name, phone, email) in the hero card | The rep qualifies on the call; the form starts on the first phone screen |
| Photos cut to the sharpest few: the professional birthday shot, the Brazilian dishes, two food shots and the front | The TagVenue crowd shots were soft and cluttered |
| No photo cards with text on them, no numbered markers except the real three-step sequence, sentence case throughout | Generated-page tells |

Checked at 390 x 844 and 1440 x 900: errors show under each field and focus moves to the first one; Return on the email field sends; the sticky button shows below the form and hides at the closing section; a test enquiry reached the mock webhook. Contrast: text 13.5:1, muted 9.5:1 (7.9:1 on the card), button text 7.5:1, input borders 3.5:1.

## First build, 15 December 2026: four-step quiz (replaced)


**Date:** 15 December 2026
**Scope:** the landing page, the four-step funnel and the thank-you page, checked in the browser at 390 x 844, 390 x 664 (Instagram's in-app browser) and 1440 x 900, against a local mock GHL webhook.
**Skills used:** audit-as-ux-eng, audit-as-a11y-eng. One combined report here instead of `reviews/audit-as-ux-eng.md` and `reviews/audit-as-a11y-eng.md`, as on The Nook.

## Brief

Free hire of the 60-cover back room is the offer, as on The Bank. ClickBright's rep calls every lead within minutes, so the brief was volume: as little friction as possible, and nothing turned away.

## What changed from The Nook and the earlier builds

| Lesson from | Was | Now |
| --- | --- | --- |
| The Nook (no genuine enquiries from ~£250) | Five or six steps, budget question, callback day and time | Four steps: occasion, guests, when, name / phone / email. No budget, no callback picker |
| The Nook | Prices and minimum spends on the page | None. FAQ says "no hire fee, a minimum spend on food and drink" without a figure |
| Rhum Tavern, The Nook | Month-named timeframes rolled forward by hand every month | Relative timeframes ("Next 4 weeks"), never stale |
| Rhum Tavern | Photos hotlinked from the venue's site, which dropped files | Photos resized and served from `public/` |
| The Bank | 378px photos forced small thumbnails | Photos 800 to 1600px, big photo tiles |
| Thank-you page | "The call comes from {venue number}" | ClickBright's rep calls, so the card says "Keep your phone close" and names no number |
| All | Hard stops (exit screen) | No exit: every lead reaches GHL, off-target ones flagged `needs_review` |

## UX findings (audit-as-ux-eng)

| # | Finding | Fix |
| --- | --- | --- |
| 1 | An exact Saturday or Sunday date gave no feedback, though free hire is Monday to Friday and Luigi wants to avoid disappointing Saturday groups | A note under the date ("Free hire is Monday to Friday. Saturday daytime is sometimes possible…") that doesn't block; the lead goes to GHL as `needs_review`, reason `outside_offer_days` (`qualification.offerWeekdays`, `funnel.offDayNote`) |
| 2 | Timeframe and guest labels wrapped onto two lines in half-width buttons ("In the next 4 weeks", "More than 100") | Shorter labels, and the date step goes one answer per row when any label is over 10 characters |
| 3 | "Who should we call?" asked for email before phone | Phone second, email last; Return on the last field sends |
| 4 | Thank-you body and call card said the same thing | Body says the enquiry is with the team; the card says what happens next |
| 5 | The closing "Check my date" button was cream (The Nook's workaround for a green-on-green button) | Yellow, the one action colour, whenever it stands out on the panel |
| 6 | GHL summary ended "Call Any day, Any time" when no call time is asked | Left out when nothing was picked |

Journey: ad → photo band with the offer and all six occasion tiles on one screen (fits 390 x 664) → tap → guests (2 of 4) → when (3 of 4) → name, phone, email (4 of 4) → thank-you. Back and the browser's back button move between steps; progress survives a refresh; a send error shows the venue's number.

Accepted trade-off: "free hire" is the headline and the minimum spend is only in the FAQ and on the call. That's the brief (Luigi: keep it in the back of mind) and the rep pre-frames it, but watch the viewing show-up rate.

## Accessibility findings (audit-as-a11y-eng)

| # | Finding | WCAG | Fix |
| --- | --- | --- | --- |
| 1 | The weekend note was mounted with its text, so `role="status"` might not be announced | 4.1.3 Status Messages | Live region always mounted, text added when it applies; the date input points to it with `aria-describedby` |

Contrast (WCAG AA): body text 18.2:1, muted text 13.6:1 (12.4:1 on cards), button text on yellow 13.3:1, red marks 6.3:1, panel red 7.8:1, error text 9.5:1, answer and input borders 5.1:1 (1.4.11 asks 3:1). The `#4D4038` line colour (1.9:1) is only for section dividers, not control edges.

Keyboard walkthrough: Tab reaches each answer; picking by keyboard doesn't auto-advance (Continue appears); the contact fields go name → phone → email → send; focus moves to each new question's heading; errors are announced and focus goes to the first bad field. Unchanged from The Nook: labelled radios, `autocomplete` and `inputmode` on inputs, 16px+ input text, `prefers-reduced-motion` respected.

## Still to do

- Social proof: no reviews yet (none verified). Get the Google rating and two or three guest quotes from Luigi.
- Real photos of the back room set for a private party, and of the screens.
