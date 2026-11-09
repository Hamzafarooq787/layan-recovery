export const phone = "07448 393654";
export const call = "tel:+447448393654";
export const whatsapp = "https://wa.me/447448393654";
export const email = "Kinghoms19@gmail.com";
export const address = "Church Street, Sheffield S1 2GL, UK";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://layan-recovery.vercel.app";

export const photos = {
  hero: { file: "yellow-flatbed-silver-car-street", alt: "Yellow recovery truck loading a silver car on a street" },
  car: { file: "silver-car-loading-flatbed-ramp", alt: "Silver car being winched onto a flatbed ramp" },
  breakdown: { file: "white-recovery-van-black-car-woodland", alt: "White recovery truck carrying a black car on a woodland road" },
  towing: { file: "van-towing-trailer-grey-suv-sheffield", alt: "White recovery van towing a grey SUV on a trailer in Sheffield" },
  jump: { file: "jump-start-cables-battery", alt: "Jump leads attached to a car battery under the bonnet" },
  tyre: { file: "roadside-wheel-change-hi-vis", alt: "Technician in high visibility clothing changing a wheel at the roadside" },
  keys: { file: "white-recovery-van-dark-suv", alt: "White recovery van carrying a dark SUV in a yard" },
  accident: { file: "accident-damaged-red-car", alt: "Damaged red car secured to a recovery bed" },
  distance: { file: "car-transporter-trailer-three-cars", alt: "Recovery truck and trailer carrying three cars" },
  yard: { file: "white-recovery-truck-black-car-yard", alt: "White recovery truck carrying a black car in a yard" },
  motorway: { file: "flatbed-recovery-teal-hatchback-motorway", alt: "White flatbed carrying a teal hatchback on a motorway" },
  yellow: { file: "yellow-car-transporter-two-cars", alt: "Yellow transporter carrying two cars" },
  wheel: { file: "flatbed-wheel-lift-close-up", alt: "Close-up of a car wheel loaded onto a yellow recovery bed" },
  autumn: { file: "recovery-truck-trailer-autumn", alt: "Recovery truck towing an SUV on a trailer beside autumn trees" },
} as const;

export const services = [
  { slug: "car-recovery", name: "Car Recovery", icon: "CarFront", photo: photos.car, copy: "Arrange collection when your car can’t be driven and needs moving to a garage or another agreed address." },
  { slug: "breakdown-recovery", name: "Breakdown Recovery", icon: "Wrench", photo: photos.breakdown, copy: "If your vehicle has stopped unexpectedly, tell us where you are and we’ll talk through recovery options." },
  { slug: "vehicle-towing", name: "Vehicle Towing", icon: "Truck", photo: photos.towing, copy: "Arrange a tow between addresses, with collection and handover details agreed before the move." },
  { slug: "jump-starts", name: "Jump Starts", icon: "Zap", photo: photos.jump, copy: "Ask about a mobile jump start if your car won’t start and you suspect a flat battery." },
  { slug: "tyre-damage-assistance", name: "Tyre Damage Assistance", icon: "CircleDot", photo: photos.tyre, copy: "Get help with a flat or damaged tyre, including spare-wheel assistance where suitable or vehicle recovery." },
  { slug: "lost-car-keys-help", name: "Lost Car Keys Help", icon: "KeyRound", photo: photos.keys, copy: "Discuss recovery to a locksmith, dealer or another agreed address if you can’t move your car without the keys." },
  { slug: "accident-recovery", name: "Accident Recovery", icon: "ShieldAlert", photo: photos.accident, copy: "Arrange collection of a damaged vehicle once the scene is safe and the vehicle can be moved." },
  { slug: "long-distance-recovery", name: "Long Distance Recovery", icon: "Route", photo: photos.distance, copy: "Discuss a longer recovery journey to or from Sheffield, with both locations agreed in advance." },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
