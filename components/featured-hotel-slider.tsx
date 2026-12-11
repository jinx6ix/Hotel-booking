"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Accessibility } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Hotel {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  accessible: boolean;
  description: string;
}

interface FeaturedHotelSliderProps {
  hotels: Hotel[];
}

export default function FeaturedHotelSlider({ hotels }: FeaturedHotelSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      setScrollPosition(containerRef.current.scrollLeft);
    }
  }, []);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  const featured = hotels.slice(0, 5);

  return (
    <section className="mt-12">
      <h3 className="text-lg font-bold text-white mb-4 text-left max-w-2xl mx-auto">
        Featured accessible hotels
      </h3>
      <div className="relative max-w-2xl mx-auto">
        <motion.div
          ref={containerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
        >
          {featured.map((hotel) => (
            <Link
              key={hotel.id}
              href={hotel.accessible ? `/accessible/${hotel.id}` : `/hotels/${hotel.id}`}
              className="flex-shrink-0 w-80 cursor-pointer"
            >
              <div className="relative h-48 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-white/90 backdrop-blur text-gray-900 px-2 py-1 rounded-full text-[10px] font-bold">
                    ${hotel.price}/night
                  </span>
                </div>
                {hotel.accessible && (
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                    <Accessibility size={14} />
                    <span className="bg-white/90 backdrop-blur text-gray-900 px-2 py-1 rounded-full text-[10px] font-bold">
                      Accessible
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <h4 className="font-bold text-white text-sm leading-tight">
                  {hotel.name}
                </h4>
                <p className="text-white/70 text-xs mt-1 line-clamp-2">
                  {hotel.description}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <MapPin className="text-amber-400 text-xs mt-0.5" />
                  <span className="text-amber-300 text-xs font-medium">
                    {hotel.location}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
        {scrollPosition > 0 && (
          <button
            onClick={scrollLeft}
            className="absolute inset-y-0 left-0 z-20 flex items-center pl-2 bg-gradient-to-r from-white/90 to-transparent hover:bg-white transition"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <button
          onClick={scrollRight}
          className="absolute inset-y-0 right-0 z-20 flex items-center pr-2 bg-gradient-to-l from-white/90 to-transparent hover:bg-white transition"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
