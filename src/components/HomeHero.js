import CareTiles from "./CareTiles";
import ServiceSearch from "./ServiceSearch";

/** First screen of the website: find a service and book it. */
export default function HomeHero({ categories, services }) {
  return (
    <section className="site bg-[#EEF3FF] pb-12 pt-28 md:pb-16 md:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">Medical care, at home or on video</h1>
        <p className="mb-8 mt-4 max-w-xl text-lg text-gray-700">Home visits by doctors, nurses and attendants in Delhi NCR. Video consultation from anywhere.</p>
        <ServiceSearch services={services} />
        {categories.length > 0 && <div className="mt-8"><CareTiles categories={categories} /></div>}
      </div>
    </section>
  );
}
