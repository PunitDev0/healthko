import Link from "next/link";
import { notFound } from "next/navigation";
import CallSupport from "@/components/CallSupport";
import ServiceCatalog from "@/components/ServiceCatalog";
import { SITE_URL } from "@/lib/articles";
import { CARE, CARE_SLUGS, hourly, priceOf } from "@/lib/booking";
import { getCareCategories, getCareServices } from "@/lib/catalog";

export const revalidate = 300;
export const dynamicParams = false;
export const generateStaticParams = () => CARE_SLUGS.map((category) => ({ category }));

export async function generateMetadata({ params }) {
  const care = CARE[(await params).category];
  if (!care) return {};
  const description = `${care.tagline}. See services and prices, choose a time and book online with HealthKo in Delhi NCR.`;
  const url = `${SITE_URL}/book/${care.slug}`;
  return { title: care.seoTitle, description, alternates: { canonical: url }, openGraph: { title: care.seoTitle, description, url, type: "website" } };
}

export default async function CarePage({ params }) {
  const care = CARE[(await params).category];
  if (!care) notFound();
  const categories = await getCareCategories();
  const category = categories?.find((c) => c.slug === care.slug);
  const data = category ? await getCareServices(category.id) : null;

  // Tells Google which services and prices are on this page.
  const jsonLd = data?.services.length ? {
    "@context": "https://schema.org",
    "@type": "Service",
    name: care.heading,
    serviceType: care.short,
    areaServed: "Delhi NCR",
    provider: { "@type": "MedicalBusiness", name: "HealthKo", url: SITE_URL },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: care.short,
      itemListElement: data.services.map((s) => ({
        "@type": "Offer", price: priceOf(s, hourly(s)?.slots[0].hours), priceCurrency: "INR",
        itemOffered: { "@type": "Service", name: s.name },
      })),
    },
  } : null;

  return (
    <main className="site mx-auto min-h-dvh max-w-6xl px-4 pb-40 pt-24 sm:px-6 md:pt-28">
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <nav aria-label="Services" className="-mx-4 mb-8 flex gap-2 overflow-x-auto [scrollbar-width:none] px-4 sm:mx-0 sm:px-0">
        {(categories || [category || care]).map((c) => (
          <Link key={c.slug} href={`/book/${c.slug}`} aria-current={c.slug === care.slug ? "page" : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-full border border-gray-300 bg-white px-5 text-base font-semibold text-gray-700 no-underline aria-[current=page]:border-[#1A5CFF] aria-[current=page]:bg-[#1A5CFF] aria-[current=page]:text-white">{c.short}</Link>
        ))}
      </nav>
      <h1 className="text-4xl font-bold">{care.heading}</h1>
      <p className="mb-8 mt-3 text-lg text-gray-600">{care.tagline}.</p>
      {data?.services.length ? (
        <ServiceCatalog care={care.slug} {...data} />
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">{categories ? `${care.short} is not open for online booking yet` : "Services could not load"}</h2>
          <p className="mb-2 mt-2 text-base text-gray-600">{categories ? "Call us and we will help you arrange it." : "Please try again in a minute, or call us to book."}</p>
          <CallSupport text="" />
        </div>
      )}
    </main>
  );
}
