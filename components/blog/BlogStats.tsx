"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "120", suffix: "+", label: "Articles Published" },
  { value: "50", suffix: "k+", label: "Monthly Readers" },
  { value: "10", suffix: "+", label: "Expert Authors" },
  { value: "5", suffix: "yr", label: "Industry Experience" },
];

function useInView(ref: React.RefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}

function useCountUp(end: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number;
    const duration = 1200;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [end, start]);

  return count;
}

export default function BlogStats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInView(ref);

  return (
    <section
      ref={ref}
      className="text-white overflow-hidden"
      style={{ backgroundColor: "#171717" }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {stats.map((item, i) => {
          const count = useCountUp(Number(item.value), visible);

          return (
            <div
              key={i}
              className="relative flex flex-col items-center justify-center py-12 group transition-all duration-500 hover:bg-white/5"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.6s ease",
                transitionDelay: `${i * 150}ms`,
              }}
            >
              {/* Glow hover effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-b from-transparent via-white/5 to-transparent" />

              {/* Number */}
              <p className="text-3xl md:text-4xl font-black tracking-tight relative z-10 transition-transform duration-300 group-hover:scale-110">
                {count}
                {item.suffix}
              </p>

              {/* Label */}
              <p className="text-[10px] md:text-xs uppercase tracking-widest opacity-60 mt-2 group-hover:opacity-90 transition relative z-10">
                {item.label}
              </p>

              {/* Bottom line animation */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white/30 group-hover:w-full transition-all duration-500" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
