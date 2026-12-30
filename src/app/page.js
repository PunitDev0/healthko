import HomeHero from "@/components/HomeHero";
import HomePage from "@/components/HomePage";
import { SITE_URL } from "@/lib/articles";
import { getCareCategories, getCareServices, getVideoTypes } from "@/lib/catalog";
import { VIDEO } from "@/lib/video";

export const revalidate = 300;
export const metadata = {
  title: "HealthKo | Doctor at Home, Nursing Care and Video Consultation",
  description: "Book a doctor home visit, nursing care or a medical attendant at home in Delhi NCR, or call a doctor on video. Book online in a few minutes.",
  alternates: { canonical: SITE_URL },
};

export default async function Page() {
  const [care, video] = await Promise.all([getCareCategories(), getVideoTypes()]);
  const categories = care || [];
  const lists = await Promise.all(categories.map((c) => getCareServices(c.id)));
  const services = categories.flatMap((c, i) => (lists[i]?.services || []).map((s) => ({ id: s._id, name: s.name, care: c.slug, careName: c.short })));
  const all = [
    ...services.map((s) => ({ ...s, href: `/book/${s.care}#service-${s.id}` })),
    ...(video?.types || []).map((t) => ({ id: t.id, name: t.name, careName: VIDEO.short, href: `/video/${t.slug}` })),
  ];
  return <HomePage hero={<HomeHero categories={[...categories, ...(video?.types.length ? [VIDEO] : [])]} services={all} />} />;
}
