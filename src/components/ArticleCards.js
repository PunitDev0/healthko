import Link from "next/link";
import BlogImage from "@/app/blog/BlogImage";
import { categorySlug, formatDate } from "@/lib/articles";

export function CategoryLinks({ categories, active }) {
  const cls = "flex min-h-11 shrink-0 items-center rounded-full border border-gray-300 bg-white px-5 text-base font-semibold text-gray-700 no-underline aria-[current=page]:border-[#1A5CFF] aria-[current=page]:bg-[#1A5CFF] aria-[current=page]:text-white";
  return (
    <nav aria-label="Blog categories" className="-mx-6 mb-10 flex gap-2 overflow-x-auto [scrollbar-width:none] px-6 sm:mx-0 sm:flex-wrap sm:px-0">
      <Link href="/blog" className={cls} aria-current={active ? undefined : "page"}>All</Link>
      {categories.map((c) => <Link key={c.slug} href={`/blog/category/${c.slug}`} className={cls} aria-current={active === c.slug ? "page" : undefined}>{c.name}</Link>)}
    </nav>
  );
}

export default function ArticleCards({ articles }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <article key={a._id} data-category={categorySlug(a.category)} className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white">
          <div className="aspect-[16/9] overflow-hidden bg-gray-100"><BlogImage src={a.image} alt={a.title} loading="lazy" className="h-full w-full object-cover" /></div>
          <div className="p-6">
            <p className="mb-3 text-sm font-semibold text-[#1A5CFF]">{a.category}</p>
            <h2 className="mb-2 text-xl font-bold leading-snug"><Link href={`/blog/${a.slug}`} className="text-inherit no-underline after:absolute after:inset-0 group-hover:text-[#1A5CFF]">{a.title}</Link></h2>
            <p className="mb-4 line-clamp-3 text-base text-gray-600">{a.summary}</p>
            <p className="text-sm text-gray-500">{formatDate(a.createdAt)}, {a.readTime}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
