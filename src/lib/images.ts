import { getImage } from "astro:assets";
import type { ProductImage } from "../data/products";
import { products } from "../data/products";
import { url } from "./url";

/** Resolve a local or remote product image to a URL at the given width. */
export async function imageUrl(img: ProductImage, width = 600): Promise<string> {
  if (typeof img === "string") return img;
  return (await getImage({ src: img, width: Math.min(width, img.width) })).src;
}

/** Small lookup used by the cart and checkout scripts in the browser. */
export async function productCatalogue() {
  return Object.fromEntries(
    await Promise.all(
      products.map(async (p) => [
        p.slug,
        { name: p.name, category: p.category, price: p.price ?? null, image: await imageUrl(p.images[0], 240), url: url(`/products/${p.slug}`) },
      ]),
    ),
  );
}
