/**
 * Builds an internal link that works wherever the site is hosted:
 * at the root of a domain (https://rkedutech.co.in/testimonials)
 * or inside a folder (https://user.github.io/RK-Edutech/testimonials).
 *
 * Always write internal links as url("/testimonials"), never as a bare "/testimonials".
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const url = (path: string) => base + (path.startsWith("/") ? path : `/${path}`);
