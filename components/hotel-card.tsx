"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Hotel } from "@/lib/data";
import { Button } from "@/components/ui/button";

interface HotelCardProps {
  hotel: Hotel;
  index?: number;
}

export function HotelCard({ hotel, index = 0 }: HotelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative rounded-3xl overflow-hidden border border-gray-200 bg-white"
    >
      <div className="relative h-60 overflow-hidden">
        <Image
          src={hotel.image || "/placeholder.svg"}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          quality={80}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-white/85 backdrop-blur text-amber-800 px-3 py-1 rounded-full text-xs font-bold tracking-tight shadow-sm">
            ${hotel.price}/night
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={14} className="text-amber-600 flex-shrink-0" />
          <span className="text-sm font-medium text-gray-600">{hotel.location}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
          {hotel.name}
        </h3>

        <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
          {hotel.description}
        </p>

        <Button asChild variant="secondary" size="sm" className="w-full">
          <Link href={`/hotels/${hotel.id}`}>See {hotel.name}</Link>
        </Button>
      </div>
    </motion.div>
  );
}