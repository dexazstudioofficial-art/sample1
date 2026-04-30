import type { Metadata } from "next";
import Header from "@/components/Header";
import SocialSidebar from "@/components/SocialSidebar";
import Footer from "@/components/Footer";
import SubPageTemplate, {
  type SubPageSpec,
} from "@/components/products/sub-pages/SubPageTemplate";

export const metadata: Metadata = { title: "PVC Valves — SAM Enterprises" };

const data: SubPageSpec = {
  category: "Industrial PVC Products",
  title: "PVC Valves",
  tagline: "Precision Flow. Industrial Strength. Zero Corrosion.",
  heroImage: "/valves.png",
  description:
    "PVC valves are essential components in fluid control systems, designed for reliable regulation, isolation, and backflow prevention in water supply, irrigation, chemical, and industrial piping networks.",

  features: [
    "High-strength UPVC body resistant to corrosion and chemicals",
    "Precision-engineered flow control with smooth operation",
    "Zero-leak sealing using EPDM / Viton O-rings",
    "Compatible with water, acids, alkalis, and industrial fluids",
    "Lightweight design for easy installation and handling",
    "Available in manual and automated configurations",
    "UV-stabilized material suitable for outdoor installations",
  ],

  specs: [
    { label: "Material", value: "UPVC / CPVC Industrial Grade" },
    {
      label: "Valve Types",
      value: "Ball Valve / Butterfly Valve / Check Valve / Flush Valve",
    },
    { label: "Pressure Rating", value: "PN10 / PN16 (Up to 16 Bar)" },
    {
      label: "Temperature Range",
      value: "0°C to 60°C (UPVC), up to 95°C (CPVC)",
    },
    { label: "Size Range", value: "½ inch to 4 inch (Custom available)" },
    { label: "End Connections", value: "Threaded / Socket / Flanged" },
    { label: "Seal Material", value: "EPDM / Viton / NBR O-Ring" },
    {
      label: "Operation Type",
      value: "Manual Lever / Gear / Actuated (Optional)",
    },
    { label: "Standards", value: "ISO / ASTM / DIN Compliant" },
    { label: "Warranty", value: "5–10 Years depending on application" },
  ],

  variants: [
    {
      name: "PVC Ball Valve",
      image: "/valves-1.png",
      tags: ["Quarter Turn", "Leak Proof", "High Flow"],
      description:
        "Used for quick shut-off and precise flow regulation in water and chemical pipelines.",
    },
    {
      name: "PVC Butterfly Valve",
      image: "/valves-2.png",
      tags: ["Compact Design", "Large Diameter", "Low Torque"],
      description:
        "Ideal for large pipeline systems requiring lightweight and space-saving flow control.",
    },
    {
      name: "PVC Check Valve",
      image: "/valves-3.png",
      tags: ["Non-Return", "Backflow Protection", "Automatic Operation"],
      description:
        "Prevents reverse flow, protecting pumps, tanks, and sensitive equipment.",
    },
  ],

  whyPoints: [
    {
      number: "01",
      title: "Corrosion-Free Performance",
      desc: "Engineered to resist rust, scaling, and chemical degradation in harsh environments.",
    },
    {
      number: "02",
      title: "Reliable Flow Control",
      desc: "Ensures accurate regulation of liquids with minimal pressure loss.",
    },
    {
      number: "03",
      title: "Industrial Durability",
      desc: "Designed for long service life even under continuous operation.",
    },
    {
      number: "04",
      title: "Cost Efficient",
      desc: "Low maintenance and long lifespan reduce overall system costs.",
    },
  ],

  relatedLinks: [
    { href: "/products/industrial-pipes/pvc-pipes", label: "PVC Pipes" },
    {
      href: "/products/industrial-fittings/pvc-fittings",
      label: "PVC Fittings",
    },
    {
      href: "/products/industrial-accessories/valve-accessories",
      label: "Valve Accessories",
    },
    { href: "/products/industrial-fittings/cpvc-pipes", label: "CPVC Pipes" },
  ],
};

export default function PVCValvesPage() {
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
