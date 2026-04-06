"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Waves } from "lucide-react";

interface ImageCarouselProps {
  images: string[];
  brand: string;
}

export function ImageCarousel({ images, brand }: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="card-placeholder w-full aspect-[4/3] flex items-center justify-center">
        <Waves size={64} className="text-white/30" strokeWidth={1.2} />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden" style={{ backgroundColor: "var(--card-border)" }}>
      <Image
        src={images[current]}
        alt={`${brand} wetsuit photo ${current + 1}`}
        fill
        className="object-cover transition-opacity duration-300"
        sizes="100vw"
        priority
      />

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white transition-opacity"
            style={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white transition-opacity"
            style={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Dots indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="w-2 h-2 rounded-full transition-all duration-200"
              style={{
                backgroundColor: i === current ? "#fff" : "rgba(255,255,255,0.45)",
                transform: i === current ? "scale(1.3)" : "scale(1)",
              }}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
