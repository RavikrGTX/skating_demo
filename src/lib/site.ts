export const SITE_CONFIG = {
  name: "Brilliant Speed Skating Academy",
  shortName: "Brilliant",
  subtitle: "Speed Skating Academy",
  city: "Hyderabad, Telangana",
  phoneDisplay: "+91 95533 93769",
  phoneLink: "tel:+919553393769",
  whatsappUrl: `https://wa.me/919553393769?text=${encodeURIComponent(
    "Hi Brilliant Speed Skating Academy, I want to know about skating classes."
  )}`,
  timing: "Morning & Evening batches",
  copyrightYear: 2026,
} as const;

// Real photos from the Inter School Roller Skating Championship 2026 (organised by the academy).
// All are portrait (3:4), so wide slots pair them with an object-position focus class.
export const IMAGES = {
  raceStart: "/images/girls_race.jpeg", // two academy girls sprinting off the line
  sprintDuel: "/images/2kids_skating_compitition.jpeg", // two boys racing side by side
  soloStride: "/images/boy_nice_still.jpeg", // single skater in a low racing stance
  medalCeremony: "/images/medal_awarding_pic.jpeg", // coach placing a medal on a skater
  podiumGirls: "/images/acheivements1.jpeg", // girls podium in front of the championship banner
  podiumBoys: "/images/achievements2.jpeg", // boys podium in front of the championship banner
  trophiesTeam: "/images/skating_achievments1.jpeg", // LANDSCAPE: three skaters with trophies and coach
  trophiesPair: "/images/skating_achievements2.jpg", // two girls with tiger trophies and coach
} as const;

// Real speed skating video IDs with autoplay support (replace anytime with your own academy videos)
export const VIDEOS = [
  {
    id: "laaLm2iWXoo", // Inline Speed Skating Championship Highlights
    title: "High Velocity Track Racing & Sprints",
  },
  {
    id: "1E7wXwN5f0w", // Speed Skating Technique & Drills
    title: "Junior Stride & Balance Drills",
  },
] as const;
