import Link from "next/link";
import { notFound } from "next/navigation";
import VideoDoctors from "@/components/VideoDoctors";
import { SITE_URL } from "@/lib/articles";
import { getVideoTypes } from "@/lib/catalog";

export const revalidate = 300;

async function load(params) {
  const { type: slug } = await params;
  const types = await getVideoTypes();
  return { types, type: types?.find((t) => t.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { type } = await load(params);
  if (!type) return { title: "Video consultation | HealthKo" };
  const title = `${type.name} Doctor Online Consultation | HealthKo`;
  const description = (type.description || `Talk to a ${type.name} doctor on video. See the price and call a doctor who is online now.`).slice(0, 160);
  const url = `${SITE_URL}/video/${type.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}

export default async function VideoTypePage({ params }) {
  const { type, types } = await load(params);
  if (types && !type) notFound();
  return (
    <main className="site mx-auto min-h-dvh max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:pt-28">
      <Link href="/video" className="inline-flex min-h-11 items-center text-base font-bold text-[#1A5CFF] no-underline">All treatments</Link>
      {type ? (
        <>
          <h1 className="mt-2 text-4xl font-bold">{type.name}</h1>
          {type.description && <p className="mb-8 mt-3 max-w-2xl text-lg text-gray-600">{type.description}</p>}
          <VideoDoctors type={type} types={types} />
        </>
      ) : <p className="mt-4 text-lg">This page could not load. Please try again in a minute.</p>}
    </main>
  );
}
