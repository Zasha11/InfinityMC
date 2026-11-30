
import catFront from "@/assets/images/products/lucky-cat-squishy-front.png";
import catSide from "@/assets/images/products/lucky-cat-squishy-side.png";
import catBack from "@/assets/images/products/lucky-cat-squishy-back.png";
import peanutYellow from "@/assets/images/products/summer-breezer-peanut-yellow.png";
import peanutPink from "@/assets/images/products/summer-breezer-peanut-pink.png";
import peanutBlue from "@/assets/images/products/summer-breezer-peanut-blue.png";
import { Smile, type LucideIcon } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number | null;
  color: string;
  icon: LucideIcon;
  detail: string;
  badge: string;
  description: string;
  features: string[];
  images: { src: string; alt: string }[];
  photoNote?: string;
}

export const products: Product[] = [
  {
    id: "lucky-cat-squishy",
    name: "Lucky Cat Squishy",
    category: "Animal squishies",
    price: null,
    color: "bg-[#fff0b8]",
    icon: Smile,
    detail: "Cat-shaped squishy · A cheerful desk companion",
    badge: "New arrival",
    description: "A little charm for your everyday routine. Lucky Cat Squishy brings together a rounded cat shape, bright eyes, rosy cheeks, and sunny yellow patches for a character full of personality. Give it a gentle squeeze between tasks, let it keep you company beside your keyboard, or gift a little cuteness to a cat lover. From its sweet smile to its tiny curled tail, every angle gives you something to smile about.",
    features: [
      "Rounded cat design with a textured finish",
      "White body with yellow patches and rosy pink cheeks",
      "Sweet facial details and a curled tail at the back",
      "A squishy companion for desk and study breaks",
      "A playful gift idea for cat lovers",
    ],
    photoNote: "Front, side, and back views of Lucky Cat Squishy.",
    images: [
      { src: catFront.src, alt: "Front view of Lucky Cat Squishy with yellow patches, pink cheeks, and a smiling face on a pastel yellow background" },
      { src: catSide.src, alt: "Side view of Lucky Cat Squishy showing its rounded shape and yellow patches on a blush pink background" },
      { src: catBack.src, alt: "Back view of Lucky Cat Squishy showing its curled tail and pointed ears on a blush pink background" },
    ],
  },
  {
    id: "summer-breezer-squishy-peanut",
    name: "Summer Breezer Squishy Peanut",
    category: "Food squishies",
    price: null,
    color: "bg-[#ffe0a6]",
    icon: Smile,
    detail: "Peanut-shaped squishy · A little summer personality",
    badge: "New arrival",
    description: "Meet your desk’s newest little character. Summer Breezer Squishy Peanut pairs a playful peanut shape with a textured shell and a wonderfully expressive face. Give it a gentle squeeze during a study break, keep it beside your keyboard, or surprise someone with a quirky little gift. With sunny yellow, cheerful pink, and cool blue expressions pictured, it brings a splash of summer to your everyday routine.",
    features: [
      "Playful peanut shape with a textured shell design",
      "Expressive character faces with colourful details",
      "A squishy companion for desk and study breaks",
      "A fun gift idea for lovers of quirky desk accessories",
    ],
    photoNote: "Pictured designs feature yellow, pink, and blue facial details.",
    images: [
      { src: peanutYellow.src, alt: "Summer Breezer Squishy Peanut with an expressive yellow face on a warm yellow background" },
      { src: peanutPink.src, alt: "Summer Breezer Squishy Peanut with wide eyes and a pink smile on a pink background" },
      { src: peanutBlue.src, alt: "Summer Breezer Squishy Peanut with a blue smile on a light blue background" },
    ],
  },
];
export const categories = ["All products", "Animal squishies", "Food squishies"];
export const money = (value: number) => `RM ${value.toFixed(2)}`;

export type Cart = Record<string, number>;
