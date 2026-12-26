import Link from "next/link";
import BlogImage from "./BlogImage";
import { ChevronLeft } from "lucide-react";
import { getArticles, formatDate, SITE_URL } from "@/lib/articles";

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
      <nav className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center px-8 border-b bg-white/90 backdrop-blur-md border-black/5">
        <Link href="/" className="flex items-center gap-2 text-[#0D0D1A] font-bold text-xl no-underline">
          <ChevronLeft size={20} />
          <span>HealthKo</span>
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto pt-32 pb-20 px-6">
        <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, marginBottom: 12, letterSpacing: "-0.03em" }}>
          Health Blog
        </h1>
        <p className="text-xl text-gray-500 mb-12">
          Simple health tips and guides from the HealthKo team.
        </p>

        {articles.length === 0 ? (
          <p className="text-gray-500">New articles are coming soon. Please check back later.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a._id}
                href={`/blog/${a.slug}`}
                className="group block rounded-3xl border border-gray-100 overflow-hidden bg-white hover:shadow-lg transition-shadow no-underline text-inherit"
              >
                <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
                  <BlogImage
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs mb-3">
                    <span className="bg-blue-50 text-blue-600 font-semibold px-3 py-1 rounded-full">{a.category}</span>
                    <span className="text-gray-400">{a.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#0D0D1A] mb-2 leading-snug">{a.title}</h2>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">{a.summary}</p>
                  <p className="text-xs text-gray-400">{formatDate(a.createdAt)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
