import CallSupport from "@/components/CallSupport";
import CareTiles from "@/components/CareTiles";
import { SITE_URL } from "@/lib/articles";
import { getCareCategories, getVideoTypes } from "@/lib/catalog";
import { VIDEO } from "@/lib/video";

export const revalidate = 300;
export const metadata = {
  title: "Book a Doctor at Home or on Video | HealthKo",
  description: "Book a doctor home visit, nursing care or a medical attendant at home in Delhi NCR, or talk to a doctor on video. See the price and book online.",
  alternates: { canonical: `${SITE_URL}/book` },
};

export default async function BookPage() {
  const [care, video] = await Promise.all([getCareCategories(), getVideoTypes()]);
  const categories = [...(care || []), ...(video?.length ? [VIDEO] : [])];
  return (
    <main className="site mx-auto min-h-dvh max-w-6xl px-4 pb-20 pt-28 sm:px-6">
      <h1 className="text-4xl font-bold">What do you need?</h1>
      <p className="mb-8 mt-3 max-w-xl text-lg text-gray-600">Choose a service, see the price, and book a time that suits you.</p>
      {categories.length ? <CareTiles categories={categories} /> : <p className="text-lg">Online booking is not available right now.</p>}
      <div className="mt-8"><CallSupport /></div>
    </main>
  );
}
