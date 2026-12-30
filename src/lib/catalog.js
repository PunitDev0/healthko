// Services and prices, from the same server as the app and the admin panel.
// Read on the website's server, kept for at most 5 minutes.
import { API_BASE, REVALIDATE_SECONDS } from "./articles.js";
import { CARE, CARE_SLUGS } from "./booking.js";

async function read(path) {
  try {
    const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
    return res.ok ? await res.json() : null;
  } catch {
    return null; // server asleep / down
  }
}

/** Bookable categories in our order, or null when the server did not answer. */
export async function getCareCategories() {
  const json = await read("/categories?withNursing=true&withAttendant=true");
  if (!Array.isArray(json?.categories)) return null;
  return CARE_SLUGS.map((slug) => {
    const c = json.categories.find((x) => x.slug === slug && x.isActive !== false);
    return c ? { id: c._id, slug, image: c.image || null, ...CARE[slug] } : null;
  }).filter(Boolean);
}

/** Treatments for a video consultation, or null when the server did not answer. */
export async function getVideoTypes() {
  const json = await read("/categories?withNursing=true&withAttendant=true");
  if (!Array.isArray(json?.categories)) return null;
  const video = json.categories.find((c) => c.slug === "video-consultation" && c.isActive !== false);
  if (!video) return [];
  const subs = await read(`/subcategories?category=${video._id}&isActive=true&limit=200`);
  if (!Array.isArray(subs?.subCategories)) return null;
  return subs.subCategories
    .filter((t) => t.slug && t.price > 0)
    .map((t) => ({ id: t._id, slug: t.slug, name: t.name, description: t.description || "", image: t.imageUrl || null, price: t.price }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** { types, services } of one category, or null when the server did not answer. */
export async function getCareServices(categoryId) {
  const [subs, list] = await Promise.all([
    read(`/subcategories?category=${categoryId}&isActive=true&limit=200`),
    read(`/services?category=${categoryId}&isActive=true&sort=price_asc`),
  ]);
  if (!Array.isArray(list?.services)) return null;
  const services = list.services.map((s) => ({
    _id: s._id, name: s.name, description: s.description || "", price: s.price, duration: s.duration || null,
    image: s.image || null, type: s.subCategory?._id || null, hourlyPricing: s.hourlyPricing,
  }));
  const used = new Set(services.map((s) => s.type));
  const types = (subs?.subCategories || []).filter((t) => used.has(t._id)).map((t) => ({ id: t._id, name: t.name }));
  return { types, services };
}
