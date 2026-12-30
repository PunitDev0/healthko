// Blog data comes from the HealthKo backend. Articles are added/edited in the
// admin panel (Articles page), so a new blog shows here without touching this code.

export const API_BASE = (
  process.env.HEALTHKO_API_URL || "https://healthko-backend-wkby.onrender.com/api"
).replace(/\/$/, "");

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://healthko.in"
).replace(/\/$/, "");

// Pages re-check the backend at most every 5 minutes (Next.js ISR cache).
export const REVALIDATE_SECONDS = 300;

export async function getArticles() {
  try {
    const res = await fetch(`${API_BASE}/articles?limit=100`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    // Backend asleep/down: show an empty list instead of crashing the page.
    return [];
  }
}

export async function getArticleBySlug(slug) {
  try {
    const res = await fetch(
      `${API_BASE}/articles/slug/${encodeURIComponent(slug)}`,
      { next: { revalidate: REVALIDATE_SECONDS } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** "Nursing Care" -> "nursing-care" (address of a blog category page). */
export const categorySlug = (name) =>
  String(name || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Blog categories that have articles: [{ name, slug, count }], biggest first. */
export function blogCategories(articles = []) {
  const map = new Map();
  for (const a of articles) {
    const slug = categorySlug(a.category);
    if (!slug) continue;
    const c = map.get(slug) || { name: a.category, slug, count: 0 };
    c.count += 1;
    map.set(slug, c);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/**
 * Article text -> blocks. Plain text as before (an empty line starts a new
 * paragraph), plus "## heading", "### small heading" and "- list" lines.
 */
export function toBlocks(content = "") {
  const blocks = [];
  let open = false; // the last paragraph / list still accepts lines
  for (const raw of String(content).replace(/\r/g, "").split("\n")) {
    const text = raw.trim();
    const heading = /^(#{1,3})\s+(.+?)\s*#*$/.exec(text);
    const item = /^[-*•]\s+(.+)$/.exec(text);
    const last = blocks[blocks.length - 1];
    if (!text) open = false;
    else if (heading) {
      blocks.push({ type: heading[1].length === 3 ? "h3" : "h2", text: heading[2] });
      open = false;
    } else if (item) {
      if (last?.type === "ul") last.items.push(item[1]);
      else blocks.push({ type: "ul", items: [item[1]] });
      open = true;
    } else if (open && last?.type === "ul") last.items[last.items.length - 1] += ` ${text}`;
    else if (open && last?.type === "p") last.text += `\n${text}`;
    else {
      blocks.push({ type: "p", text });
      open = true;
    }
  }
  return blocks;
}
