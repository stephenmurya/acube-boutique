export type ProductCategory =
  | "Dresses"
  | "Accessories"
  | "Tops"
  | "Sets"
  | "Outerwear"
  | "Footwear";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: string;
  description: string;
  material: string;
  mood: string;
  palette: [string, string];
  newArrival: boolean;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "abuja-sunset-maxi-dress",
    name: "Abuja Sunset Maxi Dress",
    category: "Dresses",
    price: "NGN 98,000",
    description:
      "A fluid evening silhouette with a softly structured waist and a movement-first hemline made for event dressing.",
    material: "Satin crepe with matte lining",
    mood: "Occasion Dressing",
    palette: ["#c68467", "#6e3527"],
    newArrival: true,
    featured: true,
  },
  {
    id: "wuse-statement-handbag",
    name: "Wuse Statement Handbag",
    category: "Accessories",
    price: "NGN 72,000",
    description:
      "A compact architectural bag with polished hardware and enough presence to anchor a monochrome look.",
    material: "Textured leather finish",
    mood: "Day To Night",
    palette: ["#847063", "#2f2521"],
    newArrival: true,
    featured: true,
  },
  {
    id: "kanem-silk-blouse",
    name: "Kanem Silk Blouse",
    category: "Tops",
    price: "NGN 64,000",
    description:
      "Glossy silk softness with a clean neckline and sculpted sleeve volume for polished weekday styling.",
    material: "Mulberry silk blend",
    mood: "Quiet Luxury",
    palette: ["#efe1cf", "#8b5f49"],
    newArrival: true,
    featured: true,
  },
  {
    id: "zaria-tailored-set",
    name: "Zaria Tailored Set",
    category: "Sets",
    price: "NGN 118,000",
    description:
      "A sharply tailored co-ord with relaxed trousers and a blazer cut to hold shape without stiffness.",
    material: "Premium suiting twill",
    mood: "Power Dressing",
    palette: ["#7a7166", "#23211f"],
    newArrival: false,
    featured: false,
  },
  {
    id: "aso-oke-trim-trench",
    name: "Aso-Oke Trim Trench",
    category: "Outerwear",
    price: "NGN 135,000",
    description:
      "A directional trench coat finished with subtle local textile detailing at the inner placket and cuff.",
    material: "Cotton gabardine with woven trim",
    mood: "Layered Statement",
    palette: ["#665a4f", "#b98970"],
    newArrival: false,
    featured: false,
  },
  {
    id: "jabi-gold-cuff",
    name: "Jabi Gold Cuff",
    category: "Accessories",
    price: "NGN 36,000",
    description:
      "A polished cuff that adds clean structure and a warm metallic flash to minimalist styling.",
    material: "Gold-tone plated alloy",
    mood: "After Dark",
    palette: ["#a98956", "#413225"],
    newArrival: false,
    featured: false,
  },
  {
    id: "moonlight-adire-kaftan",
    name: "Moonlight Adire Kaftan",
    category: "Dresses",
    price: "NGN 87,000",
    description:
      "A longline kaftan with a softly dramatic drape and artisanal print placement for elevated ease.",
    material: "Hand-finished adire cotton",
    mood: "Resort Ease",
    palette: ["#758193", "#1e2631"],
    newArrival: true,
    featured: false,
  },
  {
    id: "city-muse-heels",
    name: "City Muse Heels",
    category: "Footwear",
    price: "NGN 69,000",
    description:
      "A clean sculptural heel designed to pair with dresses, suiting, and sharply edited evening looks.",
    material: "Leather upper with square toe",
    mood: "Modern Evening",
    palette: ["#9a836f", "#3d3028"],
    newArrival: false,
    featured: false,
  },
  {
    id: "garki-linen-co-ord",
    name: "Garki Linen Co-ord",
    category: "Sets",
    price: "NGN 92,000",
    description:
      "Easy tailoring in breathable linen for refined daytime dressing that still reads polished in motion.",
    material: "Stone-washed linen blend",
    mood: "Warm Weather Tailoring",
    palette: ["#d2c0af", "#6c594d"],
    newArrival: false,
    featured: false,
  },
];

export const collectionFilters = [
  "All",
  "New Arrivals",
  "Dresses",
  "Accessories",
  "Tops",
  "Sets",
  "Outerwear",
  "Footwear",
] as const;
