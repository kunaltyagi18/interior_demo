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

export const testimonials = [
  { name: "Anika M. (Demo)", project: "Residential Interiors", rating: 5, quote: "We wanted our living room to feel warmer without losing the pieces we already loved. The new layout made it the room everyone settles into." },
  { name: "Rohan S. (Demo)", project: "Hospitality Design", rating: 5, quote: "The lighting was the detail that changed everything. Our bar now feels just as inviting at the first drink as it does late in the evening." },
  { name: "Meera K. (Demo)", project: "Furniture & Styling", rating: 4, quote: "The mix of vintage furniture and new upholstery feels collected over time. Even the pieces we brought from our old place feel right at home." },
  { name: "Arjun P. (Demo)", project: "Creative Spaces", rating: 5, quote: "They helped us make a small studio work for quiet mornings, team sessions, and client visits. The color gives it a personality of its own." },
  { name: "Naina R. (Demo)", project: "Material Selection", rating: 4, quote: "Seeing the samples in our own light made it much easier to choose. The walnut and soft plaster still catch my eye every time I walk in." },
] as const;

export const studioApproach = [
  { title: "Designed around real life", text: "We listen to how you use a space and plan rooms that fit your daily routines." },
  { title: "An eye for period detail", text: "We look to archives, auctions, and fabric libraries for ideas with lasting character." },
  { title: "Care through installation", text: "We bring layout, materials, and styling together, then manage the details through install day." },
] as const;

export const sourcing = ["Design Archives", "Vintage Auctions", "Fabric Libraries", "Furniture Sourcing", "Material Samples"] as const;

export const expertise = [
  { icon: "planning", label: ["Space", "Planning"] },
  { icon: "materials", label: ["Material", "Selection"] },
  { icon: "furniture", label: ["Furniture", "& Styling"] },
  { icon: "lighting", label: ["Lighting", "Design"] },
] as const;

export const journal = [
  {
    title: "What makes a conversation pit work?",
    project: projects[0],
    paragraphs: [
      "A conversation pit shifts the focus from the view to the people in the room. Low-backed seating keeps the landscape visible, and an uninterrupted terrazzo floor gives the sunken space a clear relationship to the rest of the house.",
      "At Sunset Lounge, burnt velvet wraps the seating area and an amber pendant gives it a center. The room comes into its own when the light drops and people turn toward one another.",
    ],
  },
  {
    title: "How to build a room around one bold color",
    project: projects[1],
    paragraphs: [
      "At Cobalt House, blue runs the length of the plan as a single wall of lacquered storage. Keeping that color on one architectural element gives the pale plaster, travertine, and desert light space to register.",
      "Chrome cantilever chairs and a red dining table supply the accents. Repeat the main color where it belongs and give contrasting details room around them.",
    ],
  },
  {
    title: "Designing a room that reads by lamplight",
    project: projects[2],
    paragraphs: [
      "A reading room can feel different from the rest of the house. At Velvet Library, forest-green paneling and walnut shelving make a quiet backdrop for moss velvet and oxblood leather.",
      "Instead of lighting the ceiling, we aimed brass picture lights at the shelves. The books, seating, and texture are what you notice as the room settles into evening.",
    ],
  },
] as const;
