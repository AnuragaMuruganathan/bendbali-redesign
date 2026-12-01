export const siteUrl = "https://bendbali.com";
export const bookingUrl = `${siteUrl}/timetable`;
export const appointmentUrl = `${siteUrl}/appointment`;
export const classesUrl = `${siteUrl}/class`;
export const packagesUrl = `${siteUrl}/package`;

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "Assisted stretch", id: "assisted" },
  { label: "Classes", id: "classes" },
  { label: "Pricing", id: "pricing" },
  { label: "Timetable", id: "timetable" },
  { label: "Visit us", id: "visit" },
];

export const sessions = [
  {
    title: "Assisted Stretch — PNF",
    copy: "Advanced stretching and muscle activation for measurable mobility.",
    image: "/images/pnf.jpg",
    position: "center 38%",
  },
  {
    title: "Padel Power",
    copy: "Rotation, hips and shoulders—built for racket sports.",
    image: "/images/padel.jpg",
    position: "center 35%",
  },
  {
    title: "Full Body Reset",
    copy: "Head-to-toe guided stretching for deep release and better movement.",
    image: "/images/full-body.jpg",
    position: "center 42%",
  },
];

export const groupClasses = [
  {
    title: "Morning Yoga Flow",
    copy: "Breath-led vinyasa, deep stretching and gentle strength to start your day.",
    image: "/images/yoga.jpg",
    meta: "Vinyasa, breath and deep stretch",
    position: "center 42%",
  },
  {
    title: "Mobility Stretch",
    copy: "Controlled movement to unlock stiffness and improve everyday range of motion.",
    image: "/images/mobility.jpg",
    meta: "Mobility, flexibility and control",
    position: "center 40%",
  },
];

export type PackageType = "regular" | "specialist";

export const pricing: Record<
  PackageType,
  { sessions: string; price: string; validity: string; credits: string }[]
> = {
  regular: [
    { sessions: "3 regular sessions", price: "Rp990,000", validity: "Valid for 2 months", credits: "3 appointment credits" },
    { sessions: "4 regular sessions", price: "Rp1,250,000", validity: "Valid for 2 months", credits: "4 appointment credits" },
    { sessions: "12 regular sessions", price: "Rp3,500,000", validity: "Valid for 6 months", credits: "12 appointment credits" },
  ],
  specialist: [
    { sessions: "3 specialist sessions", price: "Rp1,170,000", validity: "Valid for 2 months", credits: "3 appointment credits" },
    { sessions: "6 specialist sessions", price: "Rp2,340,000", validity: "Valid for 4 months", credits: "6 appointment credits" },
    { sessions: "9 specialist sessions", price: "Rp3,510,000", validity: "Valid for 6 months", credits: "9 appointment credits" },
  ],
};
