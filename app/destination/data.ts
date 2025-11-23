export type Destination = {
  name: string;
  images: {
    png: string;
  };
  description: string;
  distance: string;
  travel: string;
};

export const destinations: Destination[] = [
  {
    name: "Moon",
    images: { png: "/images/destinations/Moon.png" },
    description:
      "See our planet as you've never seen it before. A perfect relaxing trip away to regain perspective and return refreshed.",
    distance: "384,400 km",
    travel: "3 days",
  },
  {
    name: "Mars",
    images: { png: "/images/destinations/Mars.png" },
    description:
      "Don't forget to pack your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in the solar system.",
    distance: "225 mil. km",
    travel: "9 months",
  },
  {
    name: "Europa",
    images: { png: "/images/destinations/Europa.png" },
    description:
      "A beautiful ice-covered moon with a possible subsurface ocean. A winter lover’s dream.",
    distance: "628 mil. km",
    travel: "3 years",
  },
  {
    name: "Titan",
    images: { png: "/images/destinations/Titan.png" },
    description:
      "The only moon with a dense atmosphere similar to Earth. Expect stunning views of Saturn’s rings.",
    distance: "1.6 bil. km",
    travel: "7 years",
  },
];
