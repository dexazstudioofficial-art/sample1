"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Check, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import EnquiryModal from "@/components/EnquiryModal";

/* ✅ Local Product type (no dependency) */
type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  specs: string[];
  features?: string[];
  description?: string;
};

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [showEnquiry, setShowEnquiry] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <>
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
          aria-label={product.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 bg-background w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.96 }}
          >
            {/* Image */}
            <div className="relative w-full md:w-[45%] min-h-[260px] overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col p-8 md:p-10 overflow-y-auto">
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4"
              >
                <X size={18} />
              </button>

              <p className="text-xs uppercase text-muted-foreground mb-3">
                {product.category}
              </p>

              <h2 className="text-2xl font-bold mb-4">
                {product.name}
              </h2>

              <p className="text-sm text-muted-foreground mb-6">
                {product.description}
              </p>

              {/* Specs */}
              <div className="mb-6">
                <p className="text-xs uppercase mb-2">Specifications</p>
                <div className="flex flex-wrap gap-2">
                  {product.specs.map((spec) => (
                    <span key={spec} className="text-xs border px-2 py-1">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <p className="text-xs uppercase mb-2">Features</p>
                <ul className="space-y-2">
                  {product.features?.map((feat) => (
                    <li key={feat} className="flex gap-2 text-sm">
                      <Check size={14} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                onClick={() => setShowEnquiry(true)}
                className="bg-green-500 text-white px-4 py-3 flex items-center gap-2"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* ✅ FIX: Type mismatch handled */}
      {showEnquiry && (
        <EnquiryModal
          product={product as any}
          onClose={() => setShowEnquiry(false)}
        />
      )}
    </>
  );
}