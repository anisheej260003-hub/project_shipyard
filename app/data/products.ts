
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Running shoes for everyday adventures.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "Lightweight running shoes.",
    specs: ["Knit upper", "Foam midsole", "320g", "Unisex sizing"],
    image: "/project_shipyard/products/wave-runner.jpg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless sound with powerful bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Wireless earbuds with clear sound.",
    specs: ["Noise cancellation", "8h battery", "USB-C", "IPX4"],
  	image: "/project_shipyard/products/pulse-buds.jpg",
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "Smart technology on your wrist.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#39b8a5",
    description: "A smartwatch for everyday activities.",
    specs: ["Fitness tracking", "Heart rate monitor", "Water resistant", "Touch display"],
    image: "/project_shipyard/products/nova-watch.jpg",
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Bring music into every room.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#f09b55",
    description: "Portable speaker with balanced sound.",
    specs: ["Bluetooth", "12h battery", "Portable", "USB-C"],
    	image: "/project_shipyard/products/orbit-speaker.jpg",
  },
  {
    id: "flex-charger",
    name: "Flex Charger",
    tagline: "Power up your everyday devices.",
    price: 39,
    category: "Gadgets",
    emoji: "🔌",
    accent: "#e8789b",
    description: "Compact everyday charger.",
    specs: ["Fast charging", "USB-C", "Compact", "Universal compatibility"],
    image: "/project_shipyard/products/flex-charger.jpg",
  },
  {
    id: "street-kicks",
    name: "Street Kicks",
    tagline: "Comfort meets street style.",
    price: 109,
    category: "Sneakers",
    emoji: "👟",
    accent: "#8aab68",
    description: "Casual sneakers made for daily comfort.",
    specs: ["Soft lining", "Rubber sole", "Lightweight", "Everyday style"],
     image: "/project_shipyard/products/street-kicks.jpg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
