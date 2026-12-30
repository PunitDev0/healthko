// The server's lists in the shape the pages use. Without prices for the page
// itself (anyone can read that), with prices after login.
export const servicesPath = (categoryId) => `/services?category=${categoryId}&isActive=true&sort=price_asc`;
export const videoTypesPath = (categoryId) => `/subcategories?category=${categoryId}&isActive=true&limit=200`;

export const toServices = (json) => (json?.services || []).map((s) => ({
  _id: s._id, name: s.name, description: s.description || "", price: s.price, duration: s.duration || null,
  image: s.image || null, type: s.subCategory?._id || null, hourlyPricing: s.hourlyPricing,
}));

export const toVideoTypes = (json) => (json?.subCategories || [])
  .filter((t) => t.slug && t.price > 0)
  .map((t) => ({ id: t._id, slug: t.slug, name: t.name, description: t.description || "", image: t.imageUrl || null, price: t.price }))
  .sort((a, b) => a.name.localeCompare(b.name));

/** Removes every price; for anything put in a public page. */
export const withoutPrices = (list) => list.map((x) => {
  const copy = { ...x };
  delete copy.price;
  delete copy.hourlyPricing;
  return copy;
});
