import type { Metadata } from "next";
import Header from "@/components/Header";
import SocialSidebar from "@/components/SocialSidebar";
import Footer from "@/components/Footer";
import SubPageTemplate, {
  type SubPageSpec,
} from "@/components/products/sub-pages/SubPageTemplate";

export const metadata: Metadata = {
  title: "PVC U-Channels — SAM Enterprises",
};

const data: SubPageSpec = {
  category: "uPVC Accessories",
  title: "PVC U-Channels",
  tagline: "Strong Support. Clean Finish.",
  heroImage: "/channal.png",
  description:
    "Our high-quality PVC U-Channels are designed for precise edge finishing, structural support, and clean installation aesthetics across PVC systems. Built for durability in Chennai’s humid and coastal climate.",

  features: [
    "High-grade rigid PVC for long-lasting durability",
    "UV-resistant formulation prevents discoloration",
    "Precision-engineered U-profile for perfect fitting",
    "Waterproof and termite-proof material",
    "Lightweight yet strong structural support",
    "Available in multiple sizes and thickness options",
  ],

  specs: [
    { label: "Material", value: "Rigid PVC, UV-stabilized" },
    { label: "Finish", value: "Matte / Gloss options available" },
    { label: "Standard Length", value: "6 meters per piece" },
    { label: "Width Range", value: "10 mm to 50 mm" },
    { label: "Thickness", value: "1.2 mm – 3 mm variants" },
    { label: "Color Options", value: "White, Grey, Custom shades" },
    { label: "Warranty", value: "5 years against manufacturing defects" },
  ],

  variants: [
    {
      name: "Standard U-Channel",
      image: "/channal-1.png",
      tags: ["Basic support", "White finish", "Indoor use"],
      description:
        "Ideal for standard window and door frame finishing applications.",
    },
    {
      name: "Reinforced U-Channel",
      image: "/channal-2.png",
      tags: ["Extra thickness", "High strength", "Outdoor use"],
      description:
        "Designed for heavy-duty installations requiring additional structural stability.",
    },
    {
      name: "Premium UV-Protected U-Channel",
      image: "/channal-3.png",
      tags: ["UV resistant", "Color stable", "Weatherproof"],
      description:
        "Best choice for coastal and sun-exposed installations with long-term color retention.",
    },
  ],

  whyPoints: [
    {
      number: "01",
      title: "Perfect Edge Finish",
      desc: "Ensures clean, professional finishing for all uPVC window and door installations.",
    },
    {
      number: "02",
      title: "Weather Resistant",
      desc: "Designed to withstand humidity, heat, and coastal environmental conditions.",
    },
    {
      number: "03",
      title: "Long Life Material",
      desc: "High-grade PVC ensures durability without warping, rusting, or cracking.",
    },
    {
      number: "04",
      title: "Easy Installation",
      desc: "Lightweight and precision-cut profiles allow quick and hassle-free fitting.",
    },
  ],

  relatedLinks: [
    {
      href: "/products/upvc-windows/sliding-windows",
      label: "Sliding Windows",
    },
    {
      href: "/products/upvc-windows/casement-windows",
      label: "Casement Windows",
    },
    { href: "/products/upvc-doors/sliding-doors", label: "Sliding Doors" },
    { href: "/products/accessories/glass-types", label: "Glass Types" },
  ],
};

export default function PVCUChannelsPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <SocialSidebar />
      <main className="pt-0">
        <SubPageTemplate data={data} />
      </main>
      <Footer />
    </div>
  );
}
