import reviewStats from "./review-stats.json";

export const SITE = {
  name: "Ignition Autocare",
  phone: "01977 807050",
  phoneHref: "tel:01977807050",
  email: "Info@ignitionautocare.co.uk",
  address: "Colorado Way, WF10 4FA",
  fullAddress: "Colorado Way, Glasshoughton, Castleford, West Yorkshire, WF10 4FA",
  bookingUrl: "https://book.ignitionautocare.uk/garage",
  /** International format, no + or spaces, as wa.me requires. */
  whatsapp: "447401302273",
  tagline:
    "29+ years of motor trade expertise. DVSA-approved MOT testing, servicing, diagnostics and tyres in Castleford, West Yorkshire.",
  hours: [
    { days: "Mon – Fri", time: "08:00 – 18:00" },
    { days: "Saturday", time: "08:00 – 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
};

/**
 * Legal entity behind the trading name. A limited company's website must show
 * its registered name, number, place of registration and registered office
 * (Company, LLP and Business Names Regulations 2015). Source: Companies House.
 */
export const COMPANY = {
  legalName: "Ignition Autocare Limited",
  number: "16161685",
  registeredIn: "England and Wales",
  registeredOffice: "21 Lee Way, Castleford, West Yorkshire, WF10 4TQ",
};

/** WhatsApp chat link with a pre-filled message. */
export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Aggregate Google rating. Single source of truth: update here only.
 *
 * The numbers come from lib/review-stats.json, which scripts/fetch-review-stats.mjs
 * refreshes from Google on every build, and a daily Netlify function
 * (netlify/functions/refresh-reviews.mjs) rebuilds the site when they change.
 * The review quotes themselves are curated, see TESTIMONIALS below.
 */
export const REVIEW_STATS = {
  rating: reviewStats.rating.toFixed(1),
  count: `${reviewStats.count}+`,
  /** e.g. "679+ Google Reviews" */
  get label() {
    return `${this.count} Google Reviews`;
  },
  reviewUrl: "https://maps.google.com/?q=Ignition+Autocare+Castleford",
};

export const BRANCHES = [
  {
    name: "Castleford",
    address: "Colorado Way, Glasshoughton, Castleford, West Yorkshire, WF10 4FA",
    phone: "01977 807050",
    phoneHref: "tel:01977807050",
    mapUrl: "https://maps.google.com/?q=Colorado+Way+Castleford+WF10+4FA",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2357.7!2d-1.357!3d53.726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zIgnition+Autocare+Castleford!5e0!3m2!1sen!2suk!4v1",
    hours: [
      { days: "Mon – Fri", time: "08:00 – 18:00" },
      { days: "Saturday", time: "08:00 – 16:00" },
      { days: "Sunday", time: "Closed" },
    ],
  },
];

export const SERVICE_LINKS = [
  { label: "MOT Testing", href: "/mot" },
  { label: "MOT Failure Repairs", href: "/mot-failure-repairs" },
  { label: "Car Servicing", href: "/car-servicing" },
  { label: "Repairs & Maintenance", href: "/car-repair" },
  { label: "Diagnostics", href: "/diagnostics" },
  { label: "Tyres", href: "/tyres" },
  { label: "Wheel Alignment", href: "/wheel-alignment" },
  { label: "Air Conditioning", href: "/air-conditioning" },
  { label: "Brake Repairs", href: "/brake-repairs" },
  { label: "Wet Belt Replacement", href: "/wet-belt-replacement" },
  { label: "Free Video Health Check", href: "/video-health-check" },
  { label: "Collection & Delivery", href: "/collection-delivery-service" },
  { label: "Courtesy Cars", href: "/courtesy-cars" },
  { label: "Vehicle Recovery", href: "/local-recovery" },
  { label: "Payment Options", href: "/payment-finance" },
];

/** mobileOnly: the desktop header row is full, so these show in the phone menu only. */
export const NAV_LINKS = [
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Bosch Accreditation", href: "/bosch-approved", mobileOnly: true },
  { label: "Areas We Cover", href: "/areas" },
  { label: "Fleet", href: "/fleet" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog", mobileOnly: true },
  { label: "About Us", href: "/about" },
  { label: "Meet the Team", href: "/meet-the-team", mobileOnly: true },
  { label: "Our New Workshop", href: "/new-workshop", mobileOnly: true },
  { label: "Jobs", href: "/careers", mobileOnly: true },
  { label: "Contact Us", href: "/contact-us" },
];

export const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Book Online", href: "/book" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Fleet & Business", href: "/fleet" },
  { label: "Reviews", href: "/reviews" },
  { label: "About Us", href: "/about" },
  { label: "Meet the Team", href: "/meet-the-team" },
  { label: "Blog", href: "/blog" },
  { label: "Areas We Cover", href: "/areas" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Free Video Health Check", href: "/video-health-check" },
  { label: "Courtesy Cars", href: "/courtesy-cars" },
  { label: "Payment Options", href: "/payment-finance" },
  { label: "Bosch Approved Garage", href: "/bosch-approved" },
  { label: "Our New Workshop", href: "/new-workshop" },
  { label: "Jobs", href: "/careers" },
];

export const HOME_FAQS = [
  {
    q: "Where can I book an MOT in Castleford?",
    a: "You can book your MOT in Castleford directly with Ignition Autocare online or by phone. We provide DVSA-approved MOT testing with transparent pricing.",
  },
  {
    q: "How much does an MOT cost in Castleford?",
    a: "The cost of an MOT in Castleford varies, but at Ignition Autocare we keep it affordable with clear, upfront prices. Enter your vehicle registration online to get an instant MOT price for your car or van.",
  },
  {
    q: "Do you offer car servicing in Castleford?",
    a: "Yes, we provide interim, full, and major car servicing in Castleford for all makes and models. Regular servicing helps improve fuel efficiency, extend engine life, and avoid costly repairs later.",
  },
  {
    q: "What other services do you provide besides MOTs?",
    a: "In addition to MOT testing, we specialise in brake repairs, wheel alignment, vehicle diagnostics, tyre fitting, air conditioning, and general car repairs at our Castleford garage.",
  },
  {
    q: "Can I book a same-day MOT or repair?",
    a: "Yes! At Ignition Autocare, we often have availability for same-day MOT bookings and urgent repairs. Call us directly and we'll do our best to fit you in.",
  },
  {
    q: "Do you provide a car collection and delivery service?",
    a: "Yes, we offer a free collection and delivery service so you can stay at home or work while we take care of your car. Ask when booking.",
  },
  {
    q: "Are your mechanics qualified to work on all car makes and models?",
    a: "Absolutely. Our team has over 29 years' experience covering everything from small hatchbacks to prestige vehicles, using Bosch diagnostic equipment throughout.",
  },
  {
    q: "Why choose an independent garage instead of a dealership?",
    a: "Independent garages like Ignition Autocare deliver the same level of expertise and diagnostics as dealerships, but at a fraction of the cost — with faster bookings and honest, personal service.",
  },
  {
    q: "Do you offer anything for NHS or Armed Forces staff?",
    a: "Yes. As a thank-you for their service, we give NHS workers and Armed Forces staff a free Costa voucher. Just show your ID when you drop off your car.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Andrea Smith",
    text: "I had my car booked in for a MOT and service. Unfortunately my car failed the MOT but a quote for the part was given on collection and the broken part shown to me. Rebooked the car in within a few days and even received a call the day before to confirm the part had arrived. I cannot fault them either with their communication, service and the general friendliness of all the staff.",
  },
  {
    name: "Jade Allsop",
    text: "I've took my car for servicing and MOT and the garage looks impressive and they were friendly. Reasonably priced and would highly recommend. They also give a video about your car servicing breaking down what they have done! Thank you to the team.",
  },
  {
    name: "Nadine Taylor",
    text: "Very very friendly, so caring and quick and helpful with their job. Didn't take them long and it is so useful near a Costa so you can get a coffee when dropping car off.",
  },
  {
    name: "Susan",
    text: "Took my car for air con issues. Kevin diagnosed the problem and gave a good price. The staff are polite, friendly and professional. I would definitely use this garage again.",
  },
  {
    name: "Matt Syphus",
    text: "Good service, needed urgent MOT and they fit me in.",
  },
  {
    name: "Paul Green",
    text: "I have took my car here and they are so very helpful and friendly. Good job Costa is over road as they don't take long.",
  },
  {
    name: "Molly Blakeston",
    text: "Very good service and did an excellent job on my car. Lovely staff, very helpful and good prices too.",
  },
];
