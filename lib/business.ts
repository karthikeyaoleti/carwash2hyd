export const business = {
  name: "CARWASH2HYD",
  tagline: "Your Car. Our Care.",
  location: "Raidurg, Hyderabad",
  phoneDisplay: "98492 02544",
  phoneHref: "tel:+919849202544",
  whatsappNumber: "919849202544",
  scheduleSummary: "26 service days per month · Wednesday weekly holiday",
  dailyServiceDays: 26,
  weeklyHoliday: "Wednesday",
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

export const onDemandPlans = [
  { vehicle: "Hatchback", price: 600 },
  { vehicle: "Sedan", price: 700 },
  { vehicle: "Mid-size SUV", price: 800 },
  { vehicle: "Premium SUV", price: 900 },
  { vehicle: "Luxury", price: 1200 },
] as const;

export type VehicleCategory = (typeof dailyPlans)[number]["vehicle"];
export type DailyVehicleCategory = VehicleCategory;
export type OnDemandVehicleCategory = (typeof onDemandPlans)[number]["vehicle"];
export type DoorstepArea = (typeof business.doorstepAreas)[number];

export type ServiceDetail = {
  name: string;
  description: string;
  image: string;
  alt: string;
};

export const serviceDetails = [
  {
    name: "Shampoo Wash",
    description:
      "Thorough exterior wash with gentle shampoo foam to lift road dust, traffic grime, and surface buildup.",
    image: "/images/service-shampoo-wash.jpg",
    alt: "Illustrative photograph of a car exterior being hand washed with shampoo foam",
  },
  {
    name: "Interior Cleaning",
    description:
      "Careful wipe-down and cleaning of the dashboard, door panels, console, and cabin surfaces.",
    image: "/images/service-interior-cleaning.jpg",
    alt: "Illustrative photograph of a car dashboard and cabin surfaces being cleaned with a microfiber cloth",
  },
  {
    name: "Vacuum Cleaning",
    description:
      "Detailed vacuuming across car seats, carpets, footwells, and floor mats to clear dust and debris.",
    image: "/images/service-vacuum-cleaning.jpg",
    alt: "Illustrative photograph of car seats and floor mats being vacuumed inside the cabin",
  },
  {
    name: "Interior Polishing",
    description:
      "Refined satin polishing on the dashboard and interior trim for a clean, well-maintained finish.",
    image: "/images/service-interior-polishing.jpg",
    alt: "Illustrative photograph of interior dashboard and trim being polished with an applicator pad",
  },
  {
    name: "Tyre Dressing",
    description:
      "Professional tyre sidewall cleaning and conditioning for an even, satin-dark finish.",
    image: "/images/service-tyre-dressing.jpg",
    alt: "Illustrative photograph of tyre dressing being applied to a car tyre sidewall",
  },
] as const satisfies readonly ServiceDetail[];

export const includedServices = [
  "Shampoo Wash",
  "Interior Cleaning",
  "Vacuum Cleaning",
  "Interior Polishing",
  "Tyre Dressing",
] as const;

export const dailyInclusions = includedServices;
export const onDemandServices = includedServices;

export type OnDemandService = (typeof onDemandServices)[number];

export type ServiceMode = "Daily Car Wash" | "On-Demand Car Wash";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
