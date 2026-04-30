"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ProductModal from "./ProductModal";

type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  specs: string[];
};

export default function ProductCatalogue() {
  const [products, setProducts] = useState<Product[]>([]);
  const [active, setActive] = useState<string>("All");
  const [selected, setSelected] = useState<Product | null>(null);

  // 🔥 Fetch from API
  useEffect(() => {
  fetch("/api/cms/products")
    .then((res) => res.json())
    .then((data) => {
      console.log("API DATA:", data); // 👈 important

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        console.error("Invalid API response:", data);
        setProducts([]);
      }
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      setProducts([]);
    });
}, []);

  // 🔥 Dynamic categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <>
      {/* Tabs */}
      <div className="border-b border-border sticky top-16 md:top-20 bg-background z-30">
        <div className="px-6 md:px-10 lg:px-16">
          <div className="flex gap-0 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-4 text-xs uppercase ${
                  active === cat ? "text-black font-bold" : "text-gray-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelected(product)}
              className="cursor-pointer"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={product.image || "/placeholder.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <p className="text-sm">{product.category}</p>
                <h3 className="font-bold">{product.name}</h3>

                <div className="flex flex-wrap gap-2 mt-2">
                  {product.specs?.map((spec, i) => (
                    <span key={i} className="text-xs border px-2 py-1">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}