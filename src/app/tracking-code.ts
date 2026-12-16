/*
 * ClickBright tracking code, pasted exactly as supplied.
 *
 * Do not edit, reformat, move or delete anything in this file unless
 * ClickBright asks for that specific change. Tracking is managed in GTM and
 * Stape, not in this codebase. src/app/layout.tsx renders it on production
 * builds: the head code at the top of <head>, the body code after <body>.
 *
 * Boteco Do Brasil: not supplied yet. Both are empty, so nothing renders.
 */

/** Head code: the head script's code, without its <script> tags. */
export const TRACKING_HEAD = String.raw``;

/** Body code: the noscript's inner HTML, without its <noscript> tags. */
export const TRACKING_BODY_NOSCRIPT = String.raw``;

/**
 * Stape server URL (the `o="…"` value in Stape's snippet), for the
 * server_container_url line layout.tsx puts above the head code. Empty until
 * the Stape snippet arrives.
 */
export const SST_SERVER_ORIGIN = "";
