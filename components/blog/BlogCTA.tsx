"use client";

import Link from "next/link";
import React from "react";

const BlogCTA: React.FC = () => {
  return (
    <section className="relative text-white text-center py-24 overflow-hidden">
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(0,0,0,0.25), transparent 50%),
            linear-gradient(135deg, #9F743E 0%, #7A552C 50%, #5A3D1E 100%)
          `,
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 px-6"
        style={{
          animation: "fadeUp 0.8s ease forwards",
          opacity: 0,
        }}
      >
        <h2 className="text-3xl md:text-4xl font-black mb-4">
          Let’s Build Your Perfect Space
        </h2>

        <p className="opacity-90 mb-8 max-w-xl mx-auto text-sm md:text-base">
          Have a project in mind? Get expert advice and a customized solution
          tailored to your home or workspace.
        </p>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-block px-8 py-3 bg-white text-black font-medium rounded-md transition-all duration-300 hover:bg-gray-100 hover:scale-105 active:scale-95 shadow-lg"
        >
          Get a Quote
        </Link>
      </div>

      {/* Floating Glow */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-white/20 blur-3xl rounded-full"
        style={{
          animation: "float 6s ease-in-out infinite",
        }}
      />

      {/* Inline Animations */}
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

        @keyframes float {
          0%,
          100% {
            transform: translate(-50%, 0px);
          }
          50% {
            transform: translate(-50%, -15px);
          }
        }
      `}</style>
    </section>
  );
};

export default BlogCTA;
