import { getArticles, SITE_URL } from "@/lib/articles";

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

  return [...staticPages, ...articlePages];
}
