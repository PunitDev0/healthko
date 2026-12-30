// What a booking's status means to the patient.
import { personFor, whenLabel } from "./booking.js";

export const isVideo = (order) => String(order?.address || "").trim().toLowerCase() === "online";
export const isOpen = (order) => ["paid", "notified", "accepted", "assigned", "arrived", "in-progress"].includes(order?.status);

/** { title, text, tone } for a booking; tracking = answer of /orders/:id/tracking. */
export function statusOf(order, tracking) {
  const who = personFor(order?.careType);
  const name = order?.assignedDoctor?.fullName || `Your ${who}`;
  switch (order?.status) {
    case "pending": return { title: "Payment not completed", text: "This visit is not booked yet.", tone: "gray" };
    case "paid":
    case "notified":
      return isVideo(order)
        ? { title: "Booking confirmed", text: "Open the HealthKo app to join your video consultation.", tone: "blue" }
        : { title: "Booking confirmed", text: `We are assigning ${who === "attendant" ? "an" : "a"} ${who} for you.`, tone: "blue" };
    case "accepted":
    case "assigned":
      if (isVideo(order)) return { title: "Doctor assigned", text: "Open the HealthKo app to join your video consultation.", tone: "blue" };
      if (tracking?.scheduled && !tracking.countdown) return { title: `${name} will visit you`, text: whenLabel(order.appointmentDateTime), tone: "blue" };
      return { title: `${name} is on the way`, text: tracking?.etaMinutes ? `Reaching in about ${tracking.etaMinutes} min` : "Will reach you shortly.", tone: "blue" };
    case "arrived": return { title: `${name} has arrived`, text: "The visit will begin shortly.", tone: "blue" };
    case "in-progress": return { title: "Visit in progress", text: "Share the end code only when the visit is finished.", tone: "blue" };
    case "completed": return { title: "Visit completed", text: "", tone: "green" };
    case "cancelled": return { title: "Booking cancelled", text: "If you paid, the amount is refunded to your HealthKo wallet.", tone: "gray" };
    case "failed_no_doctor": return { title: `No ${who} was available`, text: "If you paid, the amount is refunded to your HealthKo wallet.", tone: "gray" };
    default: return { title: "Booking", text: "", tone: "gray" };
  }
}
