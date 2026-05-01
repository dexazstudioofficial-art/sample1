"use client";

import Image from "next/image";

export default function BlogHero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Zoom Animation */}
        <div
          className="w-full h-full"
          style={{
            animation: "zoomOut 2s ease-out forwards",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=1600"
            alt="Blog"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 pb-12 md:pb-16 text-white">
        {/* Label */}
        <p
          className="uppercase text-xs md:text-sm tracking-widest mb-4 opacity-80"
          style={{
            animation: "fadeUp 0.8s ease-out forwards 0.2s",
            opacity: 0,
          }}
        >
          Blog
        </p>

        {/* Heading */}
        <h1 className="font-black tracking-tight leading-none mb-4 md:mb-6">
          <span
            className="block text-4xl sm:text-5xl md:text-7xl lg:text-8xl"
            style={{
              animation: "fadeUp 0.8s ease-out forwards 0.4s",
              opacity: 0,
            }}
          >
            Insights &
          </span>

          <span
            className="block italic font-extralight text-4xl sm:text-5xl md:text-7xl lg:text-8xl"
            style={{
              animation: "fadeUp 0.8s ease-out forwards 0.6s",
              opacity: 0,
            }}
          >
            Ideas
          </span>
        </h1>

        {/* Description */}
        <p
          className="text-sm md:text-base max-w-md md:max-w-xl leading-relaxed opacity-90"
          style={{
            animation: "fadeUp 0.8s ease-out forwards 0.8s",
            opacity: 0,
          }}
        >
          Expert advice, design inspiration, and real-world guides for modern
          homes.
        </p>

        {/* Floating Glow */}
        <div
          className="absolute right-10 bottom-10 w-32 h-32 bg-white/10 blur-3xl rounded-full"
          style={{
            animation: "float 6s ease-in-out infinite",
          }}
        />
      </div>

      {/* 🔥 INLINE KEYFRAMES (NO CONFIG NEEDED) */}
      <style jsx>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(40px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomOut {
          0% {
            transform: scale(1.15);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}
