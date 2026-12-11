"use client";

import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "@/components/search-bar";
import { HotelCard } from "@/components/hotel-card";
import { AmenitiesFilter } from "@/components/amenities-filter";
import { PopularSearchesEnhanced } from "@/components/popular-searches";
import { hotels } from "@/lib/data";
import { Button } from "@/components/ui/button";

const destinations = [
  { id: "maasai-mara", name: "Maasai Mara", description: "The Great Migration and big cats", image: "/maasai-mara.jpeg", slug: "maasai-mara", priceFrom: 380 },
  { id: "amboseli", name: "Amboseli", description: "Elephants beneath Kilimanjaro", image: "/amboseli.avif", slug: "amboseli", priceFrom: 350 },
  { id: "tsavo", name: "Tsavo East & West", description: "Red elephants and vast wilderness", image: "/tsavo-east.jpeg", slug: "tsavo-east", priceFrom: 190 },
  { id: "samburu", name: "Samburu", description: "The Special Five in the north", image: "/samburu.webp", slug: "samburu", priceFrom: 320 },
  { id: "nakuru", name: "Lake Nakuru", description: "Flamingos and rhinos at the lake", image: "/lake-nakuru-lodge.jpg", slug: "nakuru", priceFrom: 220 },
  { id: "nairobi", name: "Nairobi", description: "City safari with Giraffe Manor", image: "/nairobi.avif", slug: "nairobi", priceFrom: 180 },
];

const featuredHotels = [
  { id: "maasai-mara-009", name: "Angama Mara", location: "Maasai Mara", price: 1250, image: "/angama-mara.webp", description: "Perched on the Oloololo Escarpment." },
  { id: "amboseli-007", name: "Ol Donyo Lodge", location: "Amboseli", price: 980, image: "/ol-donyo.webp", description: "Kilimanjaro views from your veranda." },
  { id: "tsavo-west-007", name: "Finch Hattons", location: "Tsavo West", price: 850, image: "/finch-hattons.webp", description: "A luxury oasis in the wild." },
  { id: "nairobi-012", name: "Giraffe Manor", location: "Nairobi", price: 750, image: "/giraffe-manor.webp", description: "Breakfast with the giraffes." },
];

export default function Home() {

  return (
    <div className="min-h-screen flex flex-col">
      <section className="relative min-h-screen flex-shrink-0">
        <div className="absolute inset-0">
          <Image
            src="/hero-safari.jpg"
            alt="Kenya Safari"
            fill
            className="object-cover"
            priority
            quality={85}
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative h-full min-h-screen flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 text-center leading-tight">
            Plan your Kenya safari
          </h1>
          <p className="text-lg md:text-xl text-amber-200 mb-10 text-center max-w-2xl">
            We&apos;ve stayed at these lodges ourselves &mdash; from the Mara escarpment to Amboseli&apos;s elephant plains.
          </p>

          <div className="w-full max-w-4xl">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Where to go</h2>
              <p className="text-gray-500">Six destinations, each with its own rhythm.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group relative h-80 rounded-3xl overflow-hidden border border-gray-200 bg-gray-50"
              >
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm text-white/90">{dest.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Places we love</h2>
          <p className="text-gray-500 text-center mb-14">A short list of lodges we&apos;d actually recommend.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map((hotel, i) => (
              <HotelCard key={hotel.id} hotel={hotel as any} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white flex-shrink-0">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why travel with us</h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            We&apos;re a small team based in Nairobi. When you book with us, you&apos;re dealing with people who&apos;ve
            actually driven these roads &mdash; not a call center.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild variant="secondary" size="lg">
              <Link href="/search">Browse lodges</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Ask us a question</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="flex-shrink-0">
        <AmenitiesFilter hotels={hotels} />
      </div>
      <div className="flex-shrink-0">
        <PopularSearchesEnhanced />
      </div>

      <section className="py-16 bg-gradient-to-br from-amber-800 to-amber-900 text-white flex-shrink-0">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to book your safari stay?</h2>
          <p className="text-lg text-amber-200 mb-8">Join thousands of travelers who've booked with us</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="secondary" size="lg">
              <Link href="/search">Search all hotels</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Talk to an expert</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}