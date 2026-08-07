export type Product = {
  slug: string;
  name: string;
  description?: string;
  price?: number;
  modelUrl: string;
  iosModelUrl?: string;
  imageUrl?: string;
};

export const products: Product[] = [
  {
    slug: "noguchi-coffee-table",
    name: "Bàn cà phê Noguchi",
    modelUrl: "/models/noguchi_coffee_table.glb",
    iosModelUrl: "/models/Noguchi_Coffee_Table.usdz",
  },
  {
    slug: "office-chair",
    name: "Ghế văn phòng",
    modelUrl: "/models/office_chair.glb",
    iosModelUrl: "/models/Office_chair.usdz",
  },
  {
    slug: "sofa-3230",
    name: "Sofa 3230",
    modelUrl: "/models/sofa_3230.glb",
    iosModelUrl: "/models/Sofa_3230.usdz",
  },
  {
    slug: "bed",
    name: "Giường ngủ",
    modelUrl: "/models/bed.glb",
    iosModelUrl: "/models/Bed.usdz",
  },
  {
    slug: "mirror-for-bedroom",
    name: "Gương phòng ngủ",
    modelUrl: "/models/mirror_for_bedroom.glb",
    iosModelUrl: "/models/Mirror_for_bedroom.usdz",
  },
  {
    slug: "ship-cannon",
    name: "Súng thần công trang trí",
    modelUrl: "/models/ship_cannon.glb",
    iosModelUrl: "/models/Ship_cannon.usdz",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
