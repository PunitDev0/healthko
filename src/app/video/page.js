import VideoTypes from "@/components/VideoTypes";
import CallSupport from "@/components/CallSupport";
import { SITE_URL } from "@/lib/articles";
import { getVideoTypes } from "@/lib/catalog";

export const revalidate = 300;
export const metadata = {
  title: "Online Doctor Consultation on Video | HealthKo",
  description: "Talk to a doctor on video from your phone or computer. Choose a specialist, see the price and call a doctor who is online now.",
  alternates: { canonical: `${SITE_URL}/video` },
};

export default async function VideoPage() {
  const types = await getVideoTypes();
  return (
    <main className="site mx-auto min-h-dvh max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:pt-28">
      <h1 className="text-4xl font-bold">Video consultation</h1>
      <p className="mb-8 mt-3 max-w-xl text-lg text-gray-600">Choose what you need help with, then call a doctor who is online now.</p>
      {types?.length ? <VideoTypes types={types} /> : <p className="text-lg text-gray-600">{types ? "Video consultation is not available right now." : "The list could not load. Please try again in a minute."}</p>}
      <div className="mt-8"><CallSupport text="Need help choosing?" /></div>
    </main>
  );
}
