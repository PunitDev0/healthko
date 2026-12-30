import HomeHero from "@/components/HomeHero";
import HomePage from "@/components/HomePage";
import { SITE_URL } from "@/lib/articles";
import { getCareCategories, getCareServices } from "@/lib/catalog";

export const revalidate = 300;
export const metadata = {
  title: "HealthKo | Book a Doctor, Nurse or Attendant at Home",
  description: "Book a doctor home visit, nursing care or a medical attendant at home in Delhi NCR. See prices, choose a time and book online, 24/7.",
  alternates: { canonical: SITE_URL },
};

export default async function Page() {
  const categories = (await getCareCategories()) || [];
  const lists = await Promise.all(categories.map((c) => getCareServices(c.id)));
  const services = categories.flatMap((c, i) => (lists[i]?.services || []).map((s) => ({ id: s._id, name: s.name, care: c.slug, careName: c.short })));
  return <HomePage hero={<HomeHero categories={categories} services={services} />} />;
}
