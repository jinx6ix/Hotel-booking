"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Accessibility } from "lucide-react";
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

interface HeroSliderProps {
  hotels: Hotel[];
}

export default function HeroSlider({ hotels }: HeroSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const featuredHotels = hotels.slice(0, 5);
  const activeHotel = featuredHotels[activeSlide];

  // Auto-rotate slides every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredHotels.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [featuredHotels.length]);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background image — one at a time */}
      <Image
        src={activeHotel.image}
        alt={activeHotel.name}
        fill
        className="object-cover transition-opacity duration-1000"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* Content — one hotel at a time */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center opacity-100 transition-opacity duration-1000">
        <div className="text-center w-full max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <Accessibility className="text-blue-300" size={20} />
            <span className="text-blue-200 font-medium">Wheelchair Accessible</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            {activeHotel.name}
          </h1>
          <p className="text-xl text-amber-200 mb-6 max-w-xl">
            {activeHotel.location}, Kenya
          </p>
          <p className="text-white/90 text-lg mb-10 max-w-2xl leading-relaxed">
            {activeHotel.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild variant="secondary" size="lg">
              <Link href={activeHotel.accessible ? `/accessible/${activeHotel.id}` : `/hotels/${activeHotel.id}`}>
                Book {activeHotel.name}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Talk to an Expert</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {featuredHotels.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className={`w-3 h-3 rounded-full transition-colors ${activeSlide === i ? "bg-amber-600" : "bg-white/50"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
