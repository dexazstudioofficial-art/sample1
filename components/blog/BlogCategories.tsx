"use client";

const topics = [
  {
    title: "Home Design",
    desc: "Modern layouts, aesthetics & inspiration for better living spaces.",
  },
  {
    title: "UPVC Solutions",
    desc: "Windows, doors & materials explained in simple terms.",
  },
  {
    title: "Maintenance Tips",
    desc: "Keep your installations long-lasting and efficient.",
  },
  {
    title: "Trends & Ideas",
    desc: "Latest innovations shaping modern interiors.",
  },
];

export default function BlogTopics() {
  return (
    <section className="px-6 md:px-10 py-16 bg-white">
      {/* Heading */}
      <div
        className="mb-12 text-center"
        style={{
          animation: "fadeUp 0.6s ease forwards",
          opacity: 0,
        }}
      >
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Explore
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          What You’ll Learn
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((item, i) => (
          <div
            key={item.title}
            className="group relative border p-6 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500"
            style={{
              animation: "fadeUp 0.6s ease forwards",
              animationDelay: `${i * 120}ms`,
              opacity: 0,
            }}
          >
            {/* Hover background glow */}
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition duration-500" />

            {/* Content */}
            <h3 className="text-lg font-semibold mb-2 relative z-10 group-hover:translate-x-1 transition">
              {item.title}
            </h3>

            <p className="text-sm text-gray-600 relative z-10">{item.desc}</p>

            {/* Bottom line animation */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-black group-hover:w-full transition-all duration-500" />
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
