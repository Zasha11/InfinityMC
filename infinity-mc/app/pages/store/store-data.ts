import { BookOpen, Pencil, Coffee, BriefcaseBusiness } from "lucide-react";

export const products = [
  {
    id: "notebook",
    name: "The Everyday Notebook",
    category: "Stationery",
    price: 38,
    color: "bg-[#eee3d3]",
    icon: BookOpen,
    detail: "A5 · Dotted pages",
    badge: "Bestseller",
    description: "A little space for your next big idea. The Everyday Notebook brings notes, sketches, and daily plans together in a simple A5 format, with dotted pages that give your thoughts room to grow.",
    features: ["A5 format for your desk or bag", "Dotted pages for writing and sketching", "An everyday companion for notes and plans"],
    images: [
      { src: "/products/notebook-1.jpg", alt: "Grey notebooks arranged on a light surface" },
      { src: "/products/notebook-2.jpg", alt: "Open dotted notebook with writing essentials" },
      { src: "/products/notebook-3.jpg", alt: "Dotted notebook with pens on a wooden desk" },
    ],
  },
  {
    id: "pen",
    name: "The Studio Pen",
    category: "Stationery",
    price: 24,
    color: "bg-[#ebe1ce]",
    icon: Pencil,
    detail: "Matte finish · Black ink",
    badge: "",
    description: "Make room for the simple pleasure of putting pen to paper. The Studio Pen pairs a quiet matte finish with black ink, ready for meeting notes, quick reminders, and the ideas worth keeping.",
    features: ["Understated matte finish", "Black ink for everyday writing", "A simple addition to your stationery collection"],
    images: [
      { src: "/products/pen-1.jpg", alt: "Minimal black pen against a white background" },
      { src: "/products/pen-2.jpg", alt: "Black pen photographed on a light surface" },
      { src: "/products/pen-3.jpg", alt: "Writing tools beside a spiral notebook" },
    ],
  },
  {
    id: "mug",
    name: "The Morning Mug",
    category: "Desk essentials",
    price: 58,
    color: "bg-[#ead7cb]",
    icon: Coffee,
    detail: "Ceramic · 350 ml",
    badge: "New arrival",
    description: "A slower start to a busy day. The Morning Mug is a simple ceramic companion for your coffee, tea, or afternoon pause. Its 350 ml capacity makes it an easy favourite to keep close at your desk.",
    features: ["Ceramic construction", "350 ml capacity", "An everyday size for coffee or tea"],
    images: [
      { src: "/products/mug-1.jpg", alt: "White ceramic mug on a pale background" },
      { src: "/products/mug-2.jpg", alt: "Simple white mug photographed in soft light" },
      { src: "/products/mug-3.jpg", alt: "Ceramic mug resting on a white table" },
    ],
  },
  {
    id: "folio",
    name: "The Workday Folio",
    category: "Accessories",
    price: 89,
    color: "bg-[#e5ddd4]",
    icon: BriefcaseBusiness,
    detail: "A4 · Everyday organiser",
    badge: "",
    description: "Bring a little order to your workday. The Workday Folio keeps A4 documents and daily notes together in one considered organiser, ready to move with you from your desk to your next meeting.",
    features: ["Designed for A4 documents", "Keeps workday papers together", "A practical organiser for meetings and daily use"],
    images: [
      { src: "/products/folio-1.jpg", alt: "Brown leather organiser with a wrap closure" },
      { src: "/products/folio-2.jpg", alt: "Open notebook resting on a brown organiser" },
      { src: "/products/folio-3.jpg", alt: "Brown notebook cover with an elastic closure" },
    ],
  },
];
export const categories = [
  "All products",
  "Stationery",
  "Desk essentials",
  "Accessories",
];
export const money = (value: number) => `RM ${value.toFixed(2)}`;

export type Product = (typeof products)[number];
export type Cart = Record<string, number>;
