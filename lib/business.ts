export const business = {
  name: "CARWASH2HYD",
  tagline: "Your Car. Our Care.",
  location: "Raidurg, Hyderabad",
  phoneDisplay: "98492 02544",
  phoneHref: "tel:+919849202544",
  whatsappNumber: "919849202544",
  dailyServiceAreas: ["Raidurg, Hyderabad"],
  doorstepAreas: [
    "Gachibowli",
    "Financial District",
    "Kondapur",
    "Raidurg",
    "Kokapet",
  ],
} as const;

export const dailyPlans = [
  { vehicle: "Hatchback", price: 700 },
  { vehicle: "Sedan", price: 800 },
  { vehicle: "Mid-size SUV", price: 900 },
  { vehicle: "Premium SUV", price: 1000 },
  { vehicle: "Luxury", price: 1500 },
] as const;

export const dailyInclusions = [
  "Exterior mopping & wash",
  "Interior cleaning",
  "Vacuum cleaning",
  "Interior polishing",
  "Tyre dressing",
] as const;

export const onDemandServices = [
  "Shampoo wash",
  "Interior vacuum cleaning",
  "Interior polishing",
  "Tyre dressing",
] as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
