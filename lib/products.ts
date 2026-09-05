export type Availability = "Available" | "Pre-order" | "Coming Soon";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  image: string;
  availability: Availability;
};

export const products: Product[] = [
  {
    id: "lifetap-keychain",
    name: "LifeTap NFC Keychain",
    tagline: "Pocket-tough, always with your keys",
    description:
      "A pocket-tough aluminum disc with a built-in NFC chip. Snaps onto any keyring or bag zipper so your medical ID goes wherever you go.",
    price: "₱499",
    image: "/images/products/keychain.png",
    availability: "Pre-order",
  },
  {
    id: "lifetap-wristband",
    name: "LifeTap NFC Wristband",
    tagline: "Soft, water-resistant, runner-friendly",
    description:
      "Soft silicone and water-resistant, built for training, travel, and disasters. Stays comfortably on your wrist all day, every day.",
    price: "₱599",
    image: "/images/products/bracelet.png",
    availability: "Pre-order",
  },
  {
    id: "lifetap-card",
    name: "LifeTap Wallet Card",
    tagline: "Slides in beside your other IDs",
    description:
      "A credit-card sized PVC card with an embedded NFC chip. Slides straight into any wallet next to your IDs and cards.",
    price: "₱399",
    image: "/images/products/card.png",
    availability: "Coming Soon",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
