import Link from "next/link";
import BlogImage from "../BlogImage";
import { notFound } from "next/navigation";
import { ChevronLeft, Phone } from "lucide-react";
import {
  getArticleBySlug,
  formatDate,
  toParagraphs,
  SITE_URL,
} from "@/lib/articles";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found | HealthKo" };

  const url = `${SITE_URL}/blog/${article.slug}`;
  return {
    title: `${article.title} | HealthKo Blog`,
    description: article.summary,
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

      <nav className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center px-8 border-b bg-white/90 backdrop-blur-md border-black/5">
        <Link href="/blog" className="flex items-center gap-2 text-[#0D0D1A] font-bold text-xl no-underline">
          <ChevronLeft size={20} />
          <span>All articles</span>
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto pt-32 pb-20 px-6">
        <article>
          <div className="flex items-center gap-2 text-sm mb-4">
            <span className="bg-blue-50 text-blue-600 font-semibold px-3 py-1 rounded-full">{article.category}</span>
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
            {toParagraphs(article.content).map((para, i) => (
              <p key={i} className="whitespace-pre-line">{para}</p>
            ))}
          </div>
        </article>

        <div className="mt-16 bg-blue-600 text-white rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold">Need a doctor at home?</p>
            <p className="text-sm text-blue-100">HealthKo doctors reach your doorstep, 24/7.</p>
          </div>
          <a href="tel:+919818381295" className="bg-white text-blue-600 font-bold py-3 px-5 rounded-xl no-underline flex items-center gap-2 justify-center">
            <Phone size={16} /> Call +91 9818381295
          </a>
        </div>
      </main>
    </div>
  );
}
