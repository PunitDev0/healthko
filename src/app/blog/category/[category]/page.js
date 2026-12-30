import { notFound } from "next/navigation";
import ArticleCards, { CategoryLinks } from "@/components/ArticleCards";
import { blogCategories, categorySlug, getArticles, SITE_URL } from "@/lib/articles";

export const revalidate = 300;

async function load(params) {
  const { category } = await params;
  const articles = await getArticles();
  const categories = blogCategories(articles);
  return { articles, categories, current: categories.find((c) => c.slug === category) };
}

export async function generateMetadata({ params }) {
  const { current } = await load(params);
  if (!current) return { title: "Blog | HealthKo", robots: { index: false } };
  const title = `${current.name} Articles | HealthKo Health Blog`;
  const description = `Read HealthKo articles on ${current.name.toLowerCase()}: simple tips and guides from the HealthKo team.`;
  const url = `${SITE_URL}/blog/category/${current.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}

export default async function BlogCategoryPage({ params }) {
  const { articles, categories, current } = await load(params);
  if (!current) notFound();
  return (
    <main className="site mx-auto min-h-dvh max-w-6xl px-6 pb-20 pt-28">
      <h1 className="mb-8 text-4xl font-bold">{current.name}</h1>
      <CategoryLinks categories={categories} active={current.slug} />
      <ArticleCards articles={articles.filter((a) => categorySlug(a.category) === current.slug)} />
    </main>
  );
}
