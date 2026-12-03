/**
 * Builds an internal link that works wherever the site is hosted:
 * at the root of a domain (https://rkedutech.co.in/products)
 * or inside a folder (https://user.github.io/RK-Edutech/products).
 *
 * Always write internal links as url("/products"), never as a bare "/products".
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const url = (path: string) => base + (path.startsWith("/") ? path : `/${path}`);
