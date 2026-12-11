"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Search } from "lucide-react"
import { SearchComponent } from "./search-component"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  const locations = [
    { name: "Nairobi", slug: "nairobi" },
    { name: "Naivasha", slug: "naivasha" },
    { name: "Nakuru", slug: "nakuru" },
    { name: "Samburu", slug: "samburu" },
    { name: "Nanyuki", slug: "nanyuki" },
    { name: "Maasai Mara", slug: "maasai-mara" },
    { name: "Amboseli", slug: "amboseli" },
    { name: "Tsavo East", slug: "tsavo-east" },
    { name: "Tsavo West", slug: "tsavo-west" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">JT</span>
            </div>
            <span className="font-bold text-xl text-orange-500 hidden sm:inline">Jaetravel</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-black hover:text-orange-300 font-medium transition">
              Home
            </Link>
            <div className="relative group">
              <Button variant="ghost" size="sm" title="Destinations">
                Destinations
              </Button>
              <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {locations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/destinations/${loc.slug}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 first:rounded-t-lg last:rounded-b-lg transition"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/accessible-safaris" className="text-black hover:text-orange-300 font-medium transition">
              Accessible Hotels
            </Link>
            <Link href="/car-hire" className="text-black hover:text-orange-300 font-medium transition">
              Car Hire
            </Link>
            <Link href="/about" className="text-black hover:text-orange-300 font-medium transition">
              About
            </Link>
            <Link href="/blog" className="text-black hover:text-orange-300 font-medium transition">
              Blog
            </Link>
            <Link href="/faq" className="text-black hover:text-orange-300 font-medium transition">
              FAQ
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSearch(!showSearch)}
              title="Search"
              aria-label="Search"
            >
              <Search size={20} />
            </Button>
          <Button asChild variant="secondary" className="font-medium">
            <Link href="/contact">Book now</Link>
          </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            onClick={() => setIsOpen(!isOpen)}
            variant="ghost"
            size="icon"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="pb-4">
            <SearchComponent />
          </div>
        )}

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-white/10">
            <Link
              href="/"
              className="block px-4 py-2 text-white hover:text-orange-300 hover:bg-white/5 rounded transition"
            >
              Home
            </Link>
            <Link
              href="/car-hire"
              className="block px-4 py-2 text-white hover:text-orange-300 hover:bg-white/5 rounded transition"
            >
              Car Hire
            </Link>
            <Link href="/accessible-safaris" className="text-black hover:text-orange-300 font-medium transition">
              Accessible Hotels
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-white hover:text-orange-300 hover:bg-white/5 rounded transition"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="block px-4 py-2 text-white hover:text-orange-300 hover:bg-white/5 rounded transition"
            >
              Blog
            </Link>
            <div className="px-4 py-2">
              <p className="font-medium text-white mb-2">Destinations</p>
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/destinations/${loc.slug}`}
                  className="block px-4 py-1 text-gray-300 hover:text-orange-300 text-sm"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
            <Link
              href="/faq"
              className="block px-4 py-2 text-white hover:text-orange-300 hover:bg-white/5 rounded transition"
            >
              FAQ
            </Link>
            <Button asChild variant="secondary" className="w-full text-center font-medium">
              <Link href="/contact">Book now</Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
