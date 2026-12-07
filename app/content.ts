export const studioUrl = "https://powderblue-alligator-428563.hostingersite.com";
export const enquiryUrl = studioUrl + "/contact/#enquiry";

export const navigation = [
  ["Home", "#top"],
  ["About Us", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Contact Us", "#contact"],
] as const;

export const projects = [
  { slug: "sunset-lounge", name: "Sunset Lounge", category: "Residential", alt: "Burnt-orange conversation pit in a canyon home at sunset" },
  { slug: "cobalt-house", name: "Cobalt House", category: "Residential", alt: "Sunlit interior with cobalt shelving, a red dining table, and chrome chairs" },
  { slug: "velvet-library", name: "Velvet Library", category: "Residential", alt: "Forest-green library with walnut shelves and a moss velvet sofa" },
  { slug: "riviera-apartment", name: "Riviera Apartment", category: "Residential", alt: "Turquoise seating and sea views in a terracotta-floored apartment" },
  { slug: "studio-74", name: "Studio 74", category: "Creative", alt: "Creative workspace with a violet platform, saffron seating, and coral walls" },
  { slug: "nightcap-bar", name: "Nightcap Bar", category: "Hospitality", alt: "Oxblood cocktail bar with a curved walnut counter and amber glass shelving" },
] as const;

export const categories = ["All", "Residential", "Hospitality", "Creative"] as const;
export type Category = (typeof categories)[number];

export const services = [
  { category: "Residential", name: "Residential Interiors", image: "velvet-library", description: "Rooms with memory, color, and modern comfort, built to be lived in." },
  { category: "Hospitality", name: "Hospitality Design", image: "nightcap-bar", description: "Bars and gathering spaces with a distinct character and a reason to linger." },
  { category: "Creative", name: "Creative Spaces", image: "studio-74", description: "Expressive places to work and make, with a palette that earns its place." },
] as const;

export const process = [
  ["Discover", "We walk the rooms, listen hard, and learn how you actually live."],
  ["Collect", "We gather ideas from archives, auctions, and fabric libraries."],
  ["Compose", "Plans, palettes, and materials come together into one confident scheme."],
  ["Complete", "We manage the details through install day, down to the last brass screw."],
] as const;

export const perspectives = [
  { image: "vignette", alt: "Vintage orange rotary phone and an amber lamp on a walnut console", quote: "We keep the character. We improve the living.", caption: "Our point of view" },
  { image: "riviera-apartment", alt: projects[3].alt, quote: "Nostalgic in reference, contemporary in everything you touch.", caption: "How we design" },
  { image: "sunset-lounge", alt: projects[0].alt, quote: "From first sketch to final styling, every project is built to be lived in.", caption: "What guides us" },
] as const;
