import test from "node:test";
import assert from "node:assert/strict";
import * as b from "../src/lib/booking.js";
import { confirmPayment, paymentOutcome } from "../src/lib/payment.js";
import { blogCategories, toBlocks } from "../src/lib/articles.js";
import { statusOf } from "../src/lib/bookingStatus.js";

const NOW = Date.parse("2026-12-31T20:00:00Z"); // 1 Jan 2027, 1:30 AM in India
const nurse = { _id: "n", name: "Nurse", price: 1999, hourlyPricing: { enabled: true, slots: [{ hours: 8, price: 6999 }, { hours: 2, price: 1999 }], perHourPrice: 999, minHours: 1, maxHours: 24 } };
const visit = { _id: "v", name: "Visit", price: 2999, hourlyPricing: { enabled: false, slots: [] } };

test("days and times are India time, across a year change", () => {
  const days = b.bookingDays(NOW);
  assert.equal(days[0].key, "2027-01-01");
  assert.match(days[1].label, /Tomorrow \(Sat, 2 Jan\)/);
  assert.equal(b.timeSlots("2027-01-01", NOW)[0].label, "1:45 AM", "slots that have started are gone");
  assert.equal(b.timeSlots("2027-01-02", NOW).length, 96);
  assert.equal(b.appointmentIso({ when: "slot", day: "2027-01-02", time: "15:30" }, NOW), "2027-01-02T10:00:00.000Z");
  assert.equal(b.appointmentIso({ when: "slot", day: "2027-01-01", time: "01:00" }, NOW), null, "past");
  assert.equal(b.appointmentIso({ when: "slot", day: "2027-01-01", time: "" }, NOW), null);
  assert.equal(b.appointmentIso({ when: "asap" }, NOW), new Date(NOW + 900_000).toISOString());
  assert.equal(b.whenLabel("2027-01-02T10:00:00Z"), "Sat, 2 Jan, 3:30 PM");
});

test("hours: slot price, custom price, not allowed", () => {
  assert.equal(b.hourly(nurse).slots[0].hours, 2);
  assert.equal(b.priceOf(nurse, 8), 6999);
  assert.equal(b.priceOf(nurse, 5), 4995);
  for (const bad of [0, 25, 2.5, "x", undefined]) assert.equal(b.priceOf(nurse, bad), null);
  assert.equal(b.priceOf(visit), 2999);
});

test("cart: quantity, hours replace, one kind of care, price refresh", () => {
  let c = b.addToCart(b.EMPTY_CART, "home-visit", visit);
  c = b.addToCart(c, "home-visit", visit);
  assert.equal(b.cartTotal(c), 5998);
  assert.deepEqual(b.setQuantity(c, "v", 0), b.EMPTY_CART);
  c = b.addToCart(c, "nursing-care-at-home", nurse, 2);
  c = b.addToCart(c, "nursing-care-at-home", nurse, 8);
  assert.deepEqual(c, { care: "nursing-care-at-home", items: [{ id: "n", name: "Nurse", price: 6999, quantity: 1, hours: 8 }] });
  assert.equal(b.setQuantity(c, "n", 3).items[0].quantity, 1);
  assert.equal(b.refreshCart(c, [nurse]).changed, false);
  const dearer = { ...nurse, hourlyPricing: { ...nurse.hourlyPricing, slots: [{ hours: 8, price: 7500 }] } };
  assert.deepEqual([b.refreshCart(c, [dearer]).cart.items[0].price, b.refreshCart(c, [dearer]).changed], [7500, true]);
  assert.deepEqual(b.refreshCart(c, []), { cart: b.EMPTY_CART, changed: true });
  assert.equal(b.addToCart(b.EMPTY_CART, "x", nurse, 99), b.EMPTY_CART);
});

test("form checks, birth date and the app's date format", () => {
  const ok = { patientName: "A", dob: "1950-01-31", gender: "female", issue: "x", pin: { lat: 1, lng: 1 }, address: "H 1, Malviya Nagar", when: "asap" };
  assert.equal(b.checkoutProblem(ok, NOW), null);
  assert.deepEqual(b.birthDate("1950-01-31", NOW), { dob: "31/1/1950", age: 76 });
  assert.equal(b.dateBoxValue("31/1/1950"), "1950-01-31");
  assert.equal(b.birthDate("2030-01-01", NOW), null);
  for (const [patch, field] of [[{ patientName: " " }, "patientName"], [{ dob: "" }, "dob"], [{ gender: "" }, "gender"], [{ issue: "" }, "issue"], [{ pin: null }, "address"], [{ address: "x" }, "address"], [{ when: "slot" }, "time"]]) {
    assert.equal(b.checkoutProblem({ ...ok, ...patch }, NOW).field, field);
  }
});

test("app popup: right store, once a day", () => {
  assert.equal(b.phoneKind("Mozilla/5.0 (Linux; Android 15)"), "android");
  assert.equal(b.phoneKind("Mozilla/5.0 (iPhone; CPU iPhone OS 18)"), "ios");
  assert.equal(b.phoneKind("Mozilla/5.0 (Macintosh)", 5), "ios");
  assert.equal(b.phoneKind("Mozilla/5.0 (Windows NT 10.0)"), null);
  assert.equal(b.popupDue(null, NOW), true);
  assert.equal(b.popupDue(String(NOW - 3600_000), NOW), false);
  assert.equal(b.popupDue(String(NOW - 25 * 3600_000), NOW), true);
});

test("payment: only the server confirms; a clear no is never repeated", async () => {
  assert.equal(paymentOutcome({ status: 409, code: "PAYMENT_NOT_CAPTURED" }), "processing");
  assert.equal(paymentOutcome({ status: 400 }), "rejected");
  let n = 0;
  const wait = async () => {};
  assert.equal(await confirmPayment(async () => { if (++n < 3) throw { status: 0 }; }, { wait }), "confirmed");
  n = 0;
  assert.equal(await confirmPayment(async () => { n++; throw { status: 400 }; }, { wait }), "rejected");
  assert.equal(n, 1);
});

test("blog text: old plain articles stay the same, headings and lists work", () => {
  assert.deepEqual(toBlocks("One\ntwo\n\nThree"), [{ type: "p", text: "One\ntwo" }, { type: "p", text: "Three" }]);
  assert.deepEqual(toBlocks("## Tips\n- a\n- b\nText"), [{ type: "h2", text: "Tips" }, { type: "ul", items: ["a", "b Text"] }]);
  assert.deepEqual(toBlocks(""), []);
  assert.deepEqual(blogCategories([{ category: "Nursing Care" }, { category: "Diet" }, { category: "Nursing Care" }]).map((c) => [c.slug, c.count]), [["nursing-care", 2], ["diet", 1]]);
});

test("booking status words follow who comes", () => {
  assert.match(statusOf({ status: "paid", careType: "attendant" }).text, /assigning an attendant/);
  assert.match(statusOf({ status: "assigned", careType: "nursing" }, { etaMinutes: 12 }).title, /Your nurse is on the way/);
  assert.match(statusOf({ status: "assigned", appointmentDateTime: "2027-01-02T10:00:00Z" }, { scheduled: true, countdown: false }).text, /3:30 PM/);
});

test("video: price rule, doctor order, missing money, call end words", async () => {
  const v = await import("../src/lib/video.js");
  const types = [{ name: "General Physician", slug: "general-physician", price: 599 }];
  assert.equal(v.videoPriceOf({ videoPrice: 800, specialization: "General Physician" }, types), 800);
  assert.equal(v.videoPriceOf({ specialization: " general physician" }, types), 599);
  assert.equal(v.videoPriceOf({ specialization: "X", consultationFee: 450 }, types), 450);
  assert.equal(v.videoPriceOf({ specialization: "X" }, types), null);
  const d = (id, onlineStatus, isBusy, extra) => ({ _id: id, user: { _id: id }, onlineStatus, isBusy, specialization: "General Physician", ...extra });
  const all = [d("off", "offline", false), d("busy", "online", true), d("free", "online", false), d("skin", "online", false, { specialization: "Skin" }), { _id: "nouser" }];
  assert.deepEqual(v.doctorsFor(all, "General Physician").map((x) => x._id), ["free", "busy", "off"]);
  assert.equal(v.doctorsFor(all).length, 4);
  assert.deepEqual([v.shortfall(0, 599), v.shortfall(100.5, 599), v.shortfall(700, 599)], [599, 499, 0]);
  assert.match(v.callEndText({ name: "Dr A", reason: "no_answer" }), /not charged/);
  assert.match(v.callEndText({ name: "Dr A", endedBy: "doctor" }), /could not take/);
  assert.equal(v.callEndText({ name: "Dr A", connected: true, endedBy: "doctor" }), "The call has ended.");
  assert.equal(v.callClock(65), "1:05");
});

test("payment due only for finished pay-later visits", async () => {
  const { amountDue } = await import("../src/lib/bookingStatus.js");
  assert.equal(amountDue({ totalAmount: 900, payAfterService: { method: "online" } }), 900);
  assert.equal(amountDue({ totalAmount: 900, payAfterService: { method: "online", paidAt: "x" } }), 0);
  assert.equal(amountDue({ totalAmount: 900, payAfterService: { method: "cash" } }), 0);
  assert.equal(amountDue({ totalAmount: 900 }), 0);
});

test("public pages carry no price", async () => {
  const { toServices, toVideoTypes, withoutPrices } = await import("../src/lib/lists.js");
  const s = toServices({ services: [{ _id: "1", name: "Fever", price: 2499, hourlyPricing: { enabled: true, slots: [{ hours: 4, price: 999 }] } }] });
  const v = toVideoTypes({ subCategories: [{ _id: "2", slug: "gp", name: "GP", price: 800 }] });
  assert.equal(s[0].price, 2499);
  const open = JSON.stringify([...withoutPrices(s), ...withoutPrices(v)]);
  assert.match(open, /Fever/);
  assert.doesNotMatch(open, /price|2499|999|800|hourly/i);
});

test("another patient's number must be verified before paying", async () => {
  const { checkoutProblem, isMobile } = await import("../src/lib/booking.js");
  const f = { patientName: "Ram", dob: "1950-01-31", gender: "male", issue: "Fever", pin: { lat: 28, lng: 77 }, address: "H-12, Malviya Nagar", when: "asap" };
  assert.equal(checkoutProblem(f), null);
  assert.equal(checkoutProblem({ ...f, other: true, phone: "" }).field, "patientPhone");
  assert.match(checkoutProblem({ ...f, other: true, phone: "9876500066", verifiedPhone: "9876500077" }).message, /OTP/);
  assert.equal(checkoutProblem({ ...f, other: true, phone: "9876500066", verifiedPhone: "9876500066" }), null);
  assert.equal(isMobile("1234567890"), false);
});
