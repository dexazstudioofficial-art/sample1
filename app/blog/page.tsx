import type { Metadata } from "next";
import Header from "@/components/Header";
import SocialSidebar from "@/components/SocialSidebar";
import Footer from "@/components/Footer";

import BlogHero from "@/components/blog/BlogHero";
import BlogStats from "@/components/blog/BlogStats";
import BlogCategories from "@/components/blog/BlogCategories";
import BlogList from "@/components/blog/BlogList";
import BlogCTA from "@/components/blog/BlogCTA";

export const metadata: Metadata = {
  title: "Blog — Pristine Windows",
  description:
    "Insights, guides and expert advice on UPVC windows, doors, installation and maintenance across South India.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <SocialSidebar />

      <main>
        <BlogHero />
        <BlogStats />
        <BlogCategories />
        <BlogList />
        <BlogCTA />
      </main>

      <Footer />
    </div>
  );
}
