"use client";

import Image from "next/image";
import { Star } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    quote:
      "The quality of the windows exceeded our expectations. The installation team was professional and completed the work in a single day.",
    name: "Rajesh Menon",
    location: "Homeowner, Chennai",
    project: "ECR",
    avatar: "/review.png",
  },
  {
    quote:
      "Pristine Windows transformed our apartment. The noise reduction is incredible — we barely hear the traffic outside anymore.",
    name: "Priya Krishnamurthy",
    location: "Homeowner, Anna Nagar",
    project: "OMR",
    avatar: "/review.png",
  },
  {
    quote:
      "We used them for our commercial project. Everything from design to installation was handled flawlessly.",
    name: "Suresh Babu",
    location: "Business Owner, T Nagar",
    project: "Guindy",
    avatar: "/review.png",
  },
  {
    quote:
      "After-sales support is amazing. A small issue was resolved within 24 hours. Highly recommend.",
    name: "Kavitha Sundaram",
    location: "Homeowner, Adyar",
    project: "Velachery",
    avatar: "/review.png",
  },
  {
    quote:
      "Exceptional finishing quality and modern design. Truly premium craftsmanship.",
    name: "Arvind Ramesh",
    location: "Homeowner, Besant Nagar",
    project: "Ashok Nagar",
    avatar: "/review.png",
  },
  {
    quote:
      "Transparent pricing and excellent communication throughout the project, making the entire process smooth, stress-free, and easy to understand.",
    name: "Meera Iyer",
    location: "Homeowner, Porur",
    project: "Porur",
    avatar: "/review.png",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-[#171717] text-white border-b border-white/10">
      <div className="px-6 md:px-10 lg:px-16 py-20 md:py-24">
        {/* HEADER */}
        <div className="mb-14 md:mb-16 text-center md:text-left">
          <p className="text-xs font-bold tracking-widest uppercase text-white/50 mb-3">
            What Clients Say
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight">
            Trusted by
            <br />
            <span className="italic font-light text-white/70">
              2,000+ Families
            </span>
          </h2>
        </div>

        {/* SWIPER */}
        <Swiper
          modules={[Pagination, Autoplay, FreeMode]}
          pagination={{ clickable: true }}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={5000}
          freeMode={{
            enabled: true,
            momentum: false,
          }}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="py-8 md:py-10"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index} className="!h-auto">
              <div
                className="
                  h-full p-6 md:p-8 rounded-2xl
                  bg-white/5 backdrop-blur-lg
                  border border-white/10

                  transition-all duration-300
                  scale-95 opacity-80
                  hover:scale-105 hover:opacity-100 hover:bg-white/10
                "
              >
                <StarRating />

                <p className="text-sm md:text-base leading-relaxed text-white/80 mb-6 italic md:text-justify text-left">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={44}
                    height={44}
                    style={{ width: "44px", height: "auto" }} // ✅ FIXED WARNING
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-white/60">{t.location}</p>
                  </div>
                </div>

                <p className="text-[10px] tracking-widest uppercase text-white/40 mt-4 pt-4 border-t border-white/10">
                  {t.project}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
