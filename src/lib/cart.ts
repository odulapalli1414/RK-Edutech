/**
 * Tiny cart store kept in the visitor's browser (localStorage).
 * Any part of the page can listen for the "cart:change" event to update itself.
 */

export type CartItem = { slug: string; qty: number };
export type CatalogueEntry = { name: string; category: string; price: number | null; image: string; url: string };
export type Catalogue = Record<string, CatalogueEntry>;

const KEY = "rk-cart";

export function getCart(): CartItem[] {
  try {
    const items = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(items) ? items.filter((i) => i && typeof i.slug === "string" && i.qty > 0) : [];
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("cart:change", { detail: items }));
}

export function addToCart(slug: string, qty = 1) {
  const items = getCart();
  const found = items.find((i) => i.slug === slug);
  if (found) found.qty = Math.min(999, found.qty + qty);
  else items.push({ slug, qty });
  save(items);
}

export function setQty(slug: string, qty: number) {
  save(getCart().map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(999, qty)) } : i)));
}

export function removeFromCart(slug: string) {
  save(getCart().filter((i) => i.slug !== slug));
}

export function clearCart() {
  save([]);
}

export const cartCount = () => getCart().reduce((n, i) => n + i.qty, 0);

/** Reads the product lookup that the layout embeds in the page. */
export function readCatalogue(): Catalogue {
  const el = document.getElementById("catalogue");
  return el ? JSON.parse(el.textContent || "{}") : {};
}

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

// Keep several open tabs in sync
window.addEventListener("storage", (e) => {
  if (e.key === KEY) window.dispatchEvent(new CustomEvent("cart:change", { detail: getCart() }));
});
