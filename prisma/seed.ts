import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ── Admin ────────────────────────────────────────────
  const passwordHash = await bcrypt.hash(
    process.env.ADMIN_SEED_PASSWORD || "Admin@Pristine2024!",
    12,
  );

  await prisma.admin.upsert({
    where: { email: "admin@pristinewindows.in" },
    update: {},
    create: {
      email: "admin@pristinewindows.in",
      passwordHash,
      name: "Super Admin",
      role: "superadmin",
    },
  });

  // ── Site Settings ─────────────────────────────────────
  const settings = [
    {
      key: "site_name",
      value: "SAM Enterprises",
      type: "text",
      group: "general",
      label: "Site Name",
    },
    {
      key: "site_tagline",
      value: "Premium UPVC Solutions",
      type: "text",
      group: "general",
      label: "Tagline",
    },
    {
      key: "logo_text_main",
      value: "SAM",
      type: "text",
      group: "general",
      label: "Logo Text (Main)",
    },
    {
      key: "logo_text_sub",
      value: "ENTERPRISES",
      type: "text",
      group: "general",
      label: "Logo Text (Sub)",
    },
    {
      key: "logo_image",
      value: "",
      type: "image",
      group: "general",
      label: "Logo Image",
    },
    {
      key: "established_year",
      value: "2008",
      type: "text",
      group: "general",
      label: "Established Year",
    },
    {
      key: "phone_primary",
      value: "+91 98765 43210",
      type: "text",
      group: "contact",
      label: "Primary Phone",
    },
    {
      key: "phone_office",
      value: "+91 44 2345 6789",
      type: "text",
      group: "contact",
      label: "Office Phone",
    },
    {
      key: "email_info",
      value: "info@samenterprises.in",
      type: "text",
      group: "contact",
      label: "Info Email",
    },
    {
      key: "email_sales",
      value: "sales@samenterprises.in",
      type: "text",
      group: "contact",
      label: "Sales Email",
    },
    {
      key: "address_line1",
      value: "42 Industrial Estate, Phase II",
      type: "text",
      group: "contact",
      label: "Address Line 1",
    },
    {
      key: "address_line2",
      value: "Ambattur, Chennai, Tamil Nadu 600096",
      type: "text",
      group: "contact",
      label: "Address Line 2",
    },
    {
      key: "whatsapp_number",
      value: "919876543210",
      type: "text",
      group: "contact",
      label: "WhatsApp Number",
    },
    {
      key: "social_instagram",
      value: "https://instagram.com/",
      type: "url",
      group: "social",
      label: "Instagram URL",
    },
    {
      key: "social_facebook",
      value: "https://facebook.com/",
      type: "url",
      group: "social",
      label: "Facebook URL",
    },
    {
      key: "social_linkedin",
      value: "https://linkedin.com/",
      type: "url",
      group: "social",
      label: "LinkedIn URL",
    },
    {
      key: "social_youtube",
      value: "",
      type: "url",
      group: "social",
      label: "YouTube URL",
    },
    {
      key: "meta_description",
      value:
        "Custom-fabricated UPVC doors and windows engineered for energy efficiency, acoustic comfort, and lasting elegance.",
      type: "text",
      group: "seo",
      label: "Meta Description",
    },
    {
      key: "meta_keywords",
      value:
        "UPVC windows, UPVC doors, sliding windows, casement windows, Chennai",
      type: "text",
      group: "seo",
      label: "Meta Keywords",
    },
  ];

  for (const s of settings) {
    await prisma.siteSettings.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // ── Page Content ──────────────────────────────────────
  const pageContent = [
    {
      page: "home",
      section: "hero",
      key: "heading",
      value: "Windows\nThat Define\nYour Space.",
    },
    {
      page: "home",
      section: "hero",
      key: "subheading",
      value:
        "Custom-fabricated UPVC doors and windows engineered for energy efficiency, acoustic comfort, and lasting elegance.",
    },
    {
      page: "home",
      section: "hero",
      key: "cta_primary",
      value: "Get Free Consultation",
    },
    {
      page: "home",
      section: "hero",
      key: "cta_secondary",
      value: "Explore Products",
    },
    { page: "home", section: "stats", key: "stat1_value", value: "2,000+" },
    { page: "home", section: "stats", key: "stat1_label", value: "Projects" },
    { page: "home", section: "stats", key: "stat2_value", value: "15+" },
    { page: "home", section: "stats", key: "stat2_label", value: "Years" },
    { page: "home", section: "stats", key: "stat3_value", value: "10yr" },
    { page: "home", section: "stats", key: "stat3_label", value: "Warranty" },
    { page: "home", section: "stats", key: "stat4_value", value: "98%" },
    {
      page: "home",
      section: "stats",
      key: "stat4_label",
      value: "Satisfaction",
    },
    {
      page: "about",
      section: "hero",
      key: "heading",
      value: "Crafting Quality Since 2008.",
    },
    {
      page: "about",
      section: "hero",
      key: "subheading",
      value:
        "From a small fabrication unit in Chennai to South India's most trusted UPVC fenestration company.",
    },
    {
      page: "contact",
      section: "hero",
      key: "heading",
      value: "Let's Discuss Your Project",
    },
    {
      page: "contact",
      section: "hero",
      key: "subheading",
      value:
        "Whether you're planning a new build, renovation, or replacement project, our team is ready to help.",
    },
  ];

  for (const pc of pageContent) {
    await prisma.pageContent.upsert({
      where: {
        page_section_key: { page: pc.page, section: pc.section, key: pc.key },
      },
      update: {},
      create: { ...pc, type: "text" },
    });
  }

  // ── Products ──────────────────────────────────────────
  const products = [
    {
      slug: "sliding-windows",
      name: "Sliding Windows",
      category: "Sliding Windows",
      subCategory: "UPVC Windows",
      description:
        "Smooth-gliding UPVC sliding windows with precision-engineered tracks for effortless operation and maximum ventilation.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      specs: JSON.stringify([
        "Double Track",
        "Triple Track",
        "Mosquito Mesh Option",
        "Toughened Glass",
      ]),
      features: JSON.stringify([
        "Energy efficient",
        "Noise reduction",
        "Low maintenance",
        "UV resistant",
      ]),
      tags: JSON.stringify(["windows", "sliding", "popular"]),
      isActive: true,
      sortOrder: 1,
    },
    {
      slug: "casement-windows",
      name: "Casement Windows",
      category: "Casement Windows",
      subCategory: "UPVC Windows",
      description:
        "Top-hinged or side-hinged casement windows offering excellent ventilation control and a sleek modern look.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
      specs: JSON.stringify([
        "Inward Opening",
        "Outward Opening",
        "Top Hung",
        "Side Hung",
      ]),
      features: JSON.stringify([
        "Maximum ventilation",
        "Weatherproof seal",
        "Multi-point locking",
        "Thermal insulation",
      ]),
      tags: JSON.stringify(["windows", "casement"]),
      isActive: true,
      sortOrder: 2,
    },
    {
      slug: "fixed-windows",
      name: "Fixed Windows",
      category: "Fixed Windows",
      subCategory: "UPVC Windows",
      description:
        "Non-opening fixed windows that maximise natural light while maintaining security and thermal performance.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
      specs: JSON.stringify([
        "Single Pane",
        "Double Glazed",
        "Bay Window",
        "Panoramic",
      ]),
      features: JSON.stringify([
        "Maximum light",
        "Superior insulation",
        "Custom shapes",
        "Sound proof",
      ]),
      tags: JSON.stringify(["windows", "fixed"]),
      isActive: true,
      sortOrder: 3,
    },
    {
      slug: "sliding-doors",
      name: "Sliding Doors",
      category: "Sliding Doors",
      subCategory: "UPVC Doors",
      description:
        "Space-saving UPVC sliding doors ideal for balconies, patios, and internal room dividers.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
      specs: JSON.stringify([
        "2-Track",
        "3-Track",
        "4-Track",
        "Anti-lift rollers",
      ]),
      features: JSON.stringify([
        "Space saving",
        "Smooth operation",
        "Multi-point lock",
        "Dust proof",
      ]),
      tags: JSON.stringify(["doors", "sliding"]),
      isActive: true,
      sortOrder: 4,
    },
    {
      slug: "french-doors",
      name: "French Doors",
      category: "French Doors",
      subCategory: "UPVC Doors",
      description:
        "Elegant UPVC French doors that create a seamless connection between indoor and outdoor living spaces.",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
      specs: JSON.stringify([
        "Double Leaf",
        "Triple Glazed",
        "Multi-point lock",
        "Low threshold",
      ]),
      features: JSON.stringify([
        "Elegant design",
        "Energy efficient",
        "Weather sealed",
        "Easy installation",
      ]),
      tags: JSON.stringify(["doors", "french"]),
      isActive: true,
      sortOrder: 5,
    },
    {
      slug: "folding-doors",
      name: "Folding Doors",
      category: "Folding Doors",
      subCategory: "UPVC Doors",
      description:
        "Bi-fold UPVC doors that fold flat against the wall for a wide-open connection to outdoor spaces.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      specs: JSON.stringify([
        "2-Panel",
        "3-Panel",
        "4-Panel",
        "Thermally broken frame",
      ]),
      features: JSON.stringify([
        "Maximum opening",
        "Thermally broken",
        "Secure locking",
        "Low threshold",
      ]),
      tags: JSON.stringify(["doors", "folding"]),
      isActive: true,
      sortOrder: 6,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
    console.log(`  ✓ Product: ${p.name}`);
  }

  console.log("\n✅ Seed complete!");
  console.log("🔑 Admin login: admin@pristinewindows.in");
  console.log("🔑 Password:    Admin@Pristine2024!");
  console.log("⚠️  Change the password after first login!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

// ── Services ──────────────────────────────────────────
const services = [
  {
    slug: "supply-install",
    number: "01",
    title: "Supply & Installation",
    description:
      "End-to-end fabrication and professional installation of UPVC windows and doors at your site.",
    icon: "Award",
    badge: null,
    isActive: true,
    sortOrder: 1,
  },
  {
    slug: "custom-fabrication",
    number: "02",
    title: "Custom Fabrication",
    description:
      "Bespoke UPVC profiles cut and assembled to your exact architectural specifications.",
    icon: "Wrench",
    badge: null,
    isActive: true,
    sortOrder: 2,
  },
  {
    slug: "renovation",
    number: "03",
    title: "Renovation & Replacement",
    description:
      "Seamless replacement of old aluminium or wooden frames with modern UPVC systems.",
    icon: "RefreshCw",
    badge: "Popular",
    isActive: true,
    sortOrder: 3,
  },
  {
    slug: "maintenance",
    number: "04",
    title: "Annual Maintenance",
    description:
      "Scheduled maintenance contracts to keep your UPVC installations in peak condition year-round.",
    icon: "Shield",
    badge: null,
    isActive: true,
    sortOrder: 4,
  },
  {
    slug: "consultation",
    number: "05",
    title: "Design Consultation",
    description:
      "Expert advice on profile selection, glass specification, and hardware choices for your project.",
    icon: "Users",
    badge: null,
    isActive: true,
    sortOrder: 5,
  },
  {
    slug: "commercial",
    number: "06",
    title: "Commercial Projects",
    description:
      "Large-scale UPVC fenestration solutions for builders, developers, and commercial clients.",
    icon: "Building2",
    badge: null,
    isActive: true,
    sortOrder: 6,
  },
];
for (const s of services) {
  await prisma.service.upsert({
    where: { slug: s.slug },
    update: {},
    create: { ...s, image: "" },
  });
  console.log(`  ✓ Service: ${s.title}`);
}

// ── Team Members ──────────────────────────────────────
const team = [
  {
    name: "Rajesh Kumar",
    role: "Founder & CEO",
    bio: "With 20+ years in the UPVC industry, Rajesh founded SAM Enterprises to bring European fenestration quality to Indian homes.",
    isLeader: true,
    sortOrder: 1,
  },
  {
    name: "Priya Sharma",
    role: "Head of Operations",
    bio: "Priya oversees all project delivery and quality assurance, ensuring every installation meets our exacting standards.",
    isLeader: false,
    sortOrder: 2,
  },
  {
    name: "Arun Venkat",
    role: "Lead Fabricator",
    bio: "Arun leads our fabrication team with 15 years of hands-on experience in precision UPVC cutting and assembly.",
    isLeader: false,
    sortOrder: 3,
  },
];
for (const m of team) {
  const existing = await prisma.teamMember.findFirst({
    where: { name: m.name },
  });
  if (!existing) {
    await prisma.teamMember.create({
      data: { ...m, image: "", isActive: true },
    });
    console.log(`  ✓ Team: ${m.name}`);
  }
}

// ── Testimonials ──────────────────────────────────────
const testimonials = [
  {
    name: "Anand Krishnamurthy",
    location: "Chennai",
    project: "Home Renovation — 24 Sliding Windows",
    quote:
      "The quality of SAM's UPVC windows is outstanding. Zero rattling, perfect sealing, and the team was professional throughout.",
    rating: 5,
    sortOrder: 1,
  },
  {
    name: "Meera Subramanian",
    location: "Coimbatore",
    project: "New Villa — Doors & Windows Package",
    quote:
      "We replaced all our old aluminium windows with SAM's UPVC range. The difference in noise reduction is remarkable.",
    rating: 5,
    sortOrder: 2,
  },
  {
    name: "Vikram Naidu",
    location: "Hyderabad",
    project: "Commercial Office — 48 Units",
    quote:
      "Highly recommend SAM Enterprises for commercial projects. On-time delivery, zero defects, and excellent after-sales support.",
    rating: 5,
    sortOrder: 3,
  },
  {
    name: "Lakshmi Iyer",
    location: "Bangalore",
    project: "Apartment Renovation",
    quote:
      "The sliding windows are buttery smooth and the mosquito mesh is a great touch. Very happy with the investment.",
    rating: 5,
    sortOrder: 4,
  },
];
for (const t of testimonials) {
  const existing = await prisma.testimonial.findFirst({
    where: { name: t.name },
  });
  if (!existing) {
    await prisma.testimonial.create({
      data: { ...t, avatar: "", isActive: true },
    });
    console.log(`  ✓ Testimonial: ${t.name}`);
  }
}
