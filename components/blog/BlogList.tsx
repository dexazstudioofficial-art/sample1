"use client";

import Image from "next/image";
import { posts } from "@/data/blog";

export default function BlogList() {
  return (
    <section className="px-6 md:px-10 py-20 bg-white">
      {/* Heading */}
      <div className="mb-12">
        <p className="text-xs uppercase tracking-widest text-gray-500">Blog</p>
        <h2 className="text-4xl md:text-5xl font-black mt-2">
          Latest Articles
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <div
            key={post.id}
            className="group cursor-pointer border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500"
            style={{
              animation: "fadeUp 0.6s ease forwards",
              animationDelay: `${i * 150}ms`,
              opacity: 0,
            }}
          >
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500" />
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-xs text-gray-500 uppercase tracking-widest">
                {post.category}
              </p>

              <h3 className="mt-2 font-bold text-lg group-hover:underline">
                {post.title}
              </h3>

              <p className="text-sm text-gray-600 mt-2">{post.description}</p>

              {/* Meta */}
              <div className="mt-4 text-xs text-gray-400 flex justify-between">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* INLINE ANIMATION */}
      <style jsx>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
