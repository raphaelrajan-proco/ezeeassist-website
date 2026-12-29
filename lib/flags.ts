/**
 * Environment-driven feature flags.
 *
 * **Every flag here is OFF unless the variable is exactly `"true"`.** An
 * unset, empty, misspelled or `"TRUE"` value all read as off, which is the
 * safe direction for a flag whose job is to keep a page out of production.
 *
 * `NEXT_PUBLIC_` is required, not cosmetic: `Navbar` and `AboutContent`
 * are `"use client"`, so a server-only variable would be `undefined` in
 * their bundles and the links would keep rendering while the route itself
 * 404s. One variable read in one place keeps the route, the sitemap and
 * the links from ever disagreeing.
 *
 * The cost of `NEXT_PUBLIC_` is that Next inlines it at build time, so
 * changing it in Vercel needs a redeploy to take effect. That is the right
 * trade here: this flag changes a handful of times a year, not per request.
 */

/**
 * Serves `/careers`, lists it in the sitemap, and shows the links into it
 * from the nav and the About page.
 *
 * Off: `/careers` returns a real 404 via `notFound()` and nothing on the
 * site points at it. Deliberately a 404 rather than a `noindex` page or a
 * redirect, because a 404 is what makes Google, the AI crawlers and the
 * third-party job boards drop the page rather than keep showing a stale
 * copy of it. For the same reason there is no `Disallow: /careers` in
 * robots.ts: a blocked crawler never sees the 404 and the listing can sit
 * in the index indefinitely.
 *
 * The page and its job content stay in the repo untouched. Turning this
 * back on is setting the variable and redeploying.
 */
export const CAREERS_ENABLED = process.env.NEXT_PUBLIC_CAREERS_ENABLED === "true";
