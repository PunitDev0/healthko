import BookingDetail from "@/components/BookingDetail";
export default async function BookingPage({ params, searchParams }) {
  return <BookingDetail id={(await params).id} isNew={(await searchParams).new === "1"} />;
}
