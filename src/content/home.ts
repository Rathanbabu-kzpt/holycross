// Home page content. Images in /public/images are free stock photos of Indian children (placeholders, chosen with
// no ties/badges/school names and no buildings) —
// swap them for real Holy Cross campus photos (keep the same file names, or update the paths here).

export const slides = [
  {
    image: "/images/campus-1.jpg",
    building: true,
    eyebrow: "Our campus",
    title: "Welcome to",
    highlight: "Holy Cross",
    text: "Bright classrooms and open spaces in Ghanpur (Stn.), where children learn, play and grow.",
    cta: { label: "Explore Facilities", href: "/facilities" },
    label: "Our School",
  },
  {
    image: "/images/campus-2.jpg",
    building: true,
    eyebrow: "Visit us",
    title: "Come and see",
    highlight: "our campus",
    text: "Meet our teachers, walk through the school and find out if it is the right place for your child.",
    cta: { label: "Plan a Visit", href: "/contact" },
    label: "Campus",
  },
  {
    image: "/images/banner-1.jpg",
    eyebrow: "Admissions open · 2027–28",
    title: "Where every child",
    highlight: "shines brighter",
    text: "A joyful, values-driven school in Ghanpur (Stn.) where curiosity is celebrated and every child is known by name.",
    cta: { label: "Apply for Admission", href: "/admissions#apply" },
    label: "Admissions",
  },
  {
    image: "/images/banner-2.jpg",
    eyebrow: "Academic excellence",
    title: "Learning that",
    highlight: "lights the way",
    text: "Experienced teachers, smart classrooms and hands-on learning from Nursery to Class X.",
    cta: { label: "Explore Facilities", href: "/facilities" },
    label: "Academics",
  },
  {
    image: "/images/banner-trophies.jpg",
    eyebrow: "Wisdom is Light",
    title: "Building minds,",
    highlight: "shaping character",
    text: "We nurture discipline, kindness and confidence alongside strong academics.",
    cta: { label: "Discover Our Story", href: "/about" },
    label: "Our Values",
  },
  {
    image: "/images/banner-activities.jpg",
    eyebrow: "Beyond the classroom",
    title: "Play, create and",
    highlight: "grow together",
    text: "Sports, arts, clubs and celebrations that help every child find their spark.",
    cta: { label: "See Activities", href: "/activities" },
    label: "Activities",
  },
];

// School photos for the moving strip: first half is the top row, second half the bottom row.
export const galleryStrip = ["01", "03", "06", "08", "10", "07", "02", "04", "09", "05", "11", "12"].map(
  (n) => `/images/school-${n}.jpg`
);
