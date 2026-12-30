import { blogCategories, getArticles, SITE_URL } from "@/lib/articles";
import { CARE_SLUGS } from "@/lib/booking";
import { getVideoTypes } from "@/lib/catalog";

export const revalidate = 300;

export default async function sitemap() {
  const staticPages = ["", "/blog", "/about", "/contact", "/privacy", "/terms", "/refund"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === "/blog" ? "daily" : "monthly",
      priority: path === "" ? 1 : path === "/blog" ? 0.8 : 0.5,
    })
  );

  const articles = await getArticles();
  const articlePages = articles.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    lastModified: a.updatedAt || a.createdAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const bookPages = ["/book", ...CARE_SLUGS.map((slug) => `/book/${slug}`), "/video", ...((await getVideoTypes())?.types || []).map((t) => `/video/${t.slug}`)].map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly", priority: 0.9 }));
  const categoryPages = blogCategories(articles).map((c) => ({ url: `${SITE_URL}/blog/category/${c.slug}`, changeFrequency: "weekly", priority: 0.6 }));

  return [...staticPages, ...bookPages, ...categoryPages, ...articlePages];
}
