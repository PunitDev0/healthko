import Link from "next/link";
import BlogImage from "../BlogImage";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getArticleBySlug,
  formatDate,
  toBlocks,
  categorySlug,
  SITE_URL,
} from "@/lib/articles";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found | HealthKo" };

  const url = `${SITE_URL}/blog/${article.slug}`;
  return {
    title: article.seoTitle || `${article.title} | HealthKo Blog`,
    description: article.metaDescription || article.summary,
    ...(article.primaryKeyword ? { keywords: [article.primaryKeyword] } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.summary,
      url,
      type: "article",
      publishedTime: article.createdAt,
      modifiedTime: article.updatedAt,
      images: article.image ? [{ url: article.image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: article.image ? [article.image] : [],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  // The URL was changed in the admin panel: send old links to the new one.
  if (article.slug !== slug) permanentRedirect(`/blog/${article.slug}`);

  // Structured data: tells Google this page is a blog post (title, date, author, image).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    image: article.image ? [article.image] : undefined,
    datePublished: article.createdAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: article.author || "HealthKo" },
    publisher: { "@type": "Organization", name: "HealthKo" },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />


      <main className="max-w-3xl mx-auto pt-32 pb-20 px-6">
        <article>
          <div className="flex items-center gap-2 text-sm mb-4">
            <Link href={`/blog/category/${categorySlug(article.category)}`} className="bg-blue-50 text-blue-700 font-semibold px-3 py-2 rounded-full no-underline">{article.category}</Link>
            <span className="text-gray-400">{article.readTime}</span>
          </div>

          <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(28px, 4.5vw, 44px)", fontWeight: 800, lineHeight: 1.15, marginBottom: 16, letterSpacing: "-0.02em" }}>
            {article.title}
          </h1>

          <p className="text-sm text-gray-500 mb-8">
            By {article.author || "HealthKo"} · <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
          </p>

          <BlogImage
            src={article.image}
            alt={article.title}
            className="w-full rounded-3xl mb-10 object-cover h-[240px] sm:h-[400px]"
          />

          <p className="text-xl text-[#3D3D50] leading-relaxed mb-8 font-medium">{article.summary}</p>

          <div className="space-y-5 text-[17px] text-[#3D3D50] leading-relaxed">
            {toBlocks(article.content).map((b, i) =>
              b.type === "ul" ? <ul key={i} className="list-disc space-y-2 pl-6">{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>
                : b.type === "h2" ? <h2 key={i} className="pt-4 text-2xl font-bold text-[#0D0D1A]">{b.text}</h2>
                  : b.type === "h3" ? <h3 key={i} className="pt-2 text-xl font-bold text-[#0D0D1A]">{b.text}</h3>
                    : <p key={i} className="whitespace-pre-line">{b.text}</p>
            )}
          </div>
        </article>

        <div className="mt-16 bg-blue-600 text-white rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold">Need care at home?</p>
            <p className="text-sm text-blue-100">Book a doctor, nurse or attendant online.</p>
          </div>
          <Link href="/book" className="bg-white text-blue-700 font-bold py-3 px-5 rounded-xl no-underline text-center">
            Book a visit
          </Link>
        </div>
      </main>
    </div>
  );
}
