import type { Metadata } from "next";
import { StoreShell } from "@/components/store/store-shell";

export const metadata: Metadata = {
  title: "InfinityMall | Squishies with personality",
  description:
    "Meet Lucky Cat Squishy and Summer Breezer Squishy Peanut. Discover playful characters, browse their photos, and find a little joy for your everyday breaks.",
};

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreShell>{children}</StoreShell>;
}
