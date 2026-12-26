// Blog data comes from the HealthKo backend. Articles are added/edited in the
// admin panel (Articles page), so a new blog shows here without touching this code.

const API_BASE = (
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

// Admin panel content is plain text: blank lines separate paragraphs.
export function toParagraphs(content = "") {
  return content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
