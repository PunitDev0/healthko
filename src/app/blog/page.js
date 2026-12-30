import ArticleCards, { CategoryLinks } from "@/components/ArticleCards";
import { blogCategories, getArticles, SITE_URL } from "@/lib/articles";

export const revalidate = 300;

export const metadata = {
  title: "Health Blog – Tips from Doctors | HealthKo",
  description:
    "Simple health tips, medicine guides, nutrition and lifestyle advice from the HealthKo team. Doctor at home in Delhi, 24/7.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Health Blog | HealthKo",
    description:
      "Simple health tips, medicine guides, nutrition and lifestyle advice from the HealthKo team.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", minHeight: "100vh" }}>

      <main className="max-w-6xl mx-auto pt-32 pb-20 px-6">
        <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, marginBottom: 12, letterSpacing: "-0.03em" }}>
          Health Blog
        </h1>
        <p className="text-xl text-gray-500 mb-12">
          Simple health tips and guides from the HealthKo team.
        </p>

        <CategoryLinks categories={blogCategories(articles)} />

        {articles.length === 0 ? (
          <p className="text-gray-500">New articles are coming soon. Please check back later.</p>
        ) : (
          <ArticleCards articles={articles} />
        )}
      </main>
    </div>
  );
}
