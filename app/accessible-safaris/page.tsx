// app/accessible-safaris/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import ClientHotelsSection from "./ClientHotelsSection";
import HeroSlider from "@/components/hero-slider";

import {
  ChevronRight,
  Accessibility,
  Car,
  Users,
  BedDouble,
  ShowerHead,
  DoorOpen,
  Bath,
  Wind,
  Phone,
  Home,
} from "lucide-react";

// Use your detailed accessible hotels data
import { accessibleHotels as hotels, accessibleLocations as locations } from "@/lib/accessible";

// ──────────────────────────────────────────────────────────────────────────────
// METADATA - Title: 60 chars | Description: 115 chars
// ──────────────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://www.jaetravel.com"),
  title: "Accessible Hotels Kenya 2026–2027 | Wheelchair Friendly Safari Lodges",
  description: "Discover wheelchair accessible hotels in Kenya for 2026–2027. Crown Plaza Nairobi, Sarova Hotels & more. Roll-in showers, wide doorways, grab bars. Free consultation.",
  keywords: [
    "accessible hotels kenya",
    "wheelchair friendly hotels nairobi",
    "accessible safari lodges maasai mara",
    "disabled friendly accommodation kenya",
    "crown plaza nairobi airport accessible rooms",
    "sarova accessible hotels kenya",
    "kibo collection accessible nairobi",
    "tamarind tree hotel accessible rooms",
    "ol tukai lodge wheelchair accessible",
    "hotels with roll-in showers kenya",
    "wheelchair accessible rooms with grab bars",
    "hotels with wide doorways nairobi",
    "accessible beach resorts mombasa",
    "accessible hotels nakuru",
    "kisumu wheelchair friendly hotels",
    "mombasa accessible beach hotels",
    "roll-in showers kenya hotels",
    "grab bars in hotel bathrooms nairobi",
    "accessible safari vehicles kenya",
    "wheelchair adapted 4x4 hire nairobi",
    "disability friendly tours kenya",
  ].join(", "),
  authors: [{ name: "Jaetravel Expeditions" }],
  publisher: "Jaetravel Expeditions",
  openGraph: {
    title: "Accessible Kenya Safaris | Wheelchair Friendly Wildlife Adventures",
    description: "Complete guide to wheelchair accessible safaris in Kenya. Adapted vehicles, accessible hotels with roll-in showers, trained guides. Free consultation.",
    url: "https://www.jaetravel.com/accessible-safaris",
    siteName: "Jaetravel Expeditions",
    images: [
      {
        url: "https://www.jaetravel.com/accessible-safaris-kenya.jpg",
        width: 1200,
        height: 630,
        alt: "Wheelchair accessible safari vehicle with travelers viewing elephants in Amboseli National Park, Kenya",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accessible Kenya Safaris | Wheelchair Friendly Wildlife Adventures",
    description: "Find & book wheelchair accessible safaris in Kenya. Adapted vehicles, accessible hotels, trained guides. Trusted by travelers with disabilities.",
    images: ["https://www.jaetravel.com/images/twitter/accessible-safaris.jpg"],
    site: "@jaetravel",
    creator: "@jaetravel",
  },
  alternates: {
    canonical: "https://www.jaetravel.com/accessible-safaris",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ──────────────────────────────────────────────────────────────────────────────
// COMPLETE SCHEMA MARKUP - All Shopping & Accessibility Options
// ──────────────────────────────────────────────────────────────────────────────

// 1. PRODUCT SCHEMA - Accessible Safari Product
const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Wheelchair Accessible Kenya Safari Packages 2025",
  description: "Fully accessible safari experiences in Kenya with adapted 4x4 vehicles, wheelchair accessible hotels featuring roll-in showers and grab bars, and trained disability-friendly guides.",
  image: "https://www.jaetravel.com/images/accessible-safari-kenya.jpg",
  brand: {
    "@type": "Brand",
    name: "Jaetravel Expeditions",
  },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "280",
    highPrice: "1200",
    offerCount: hotels.length,
    availability: "https://schema.org/InStock",
    priceValidUntil: "2026-12-31",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "327",
    bestRating: "5",
  },
  sku: "ACCESSIBLE-KE-2025",
  category: "Accessible Safari Tours",
};

// 2. LOCAL BUSINESS SCHEMA - Travel Agency with Accessibility Features
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Jaetravel Expeditions",
  image: "https://www.jaetravel.com/logo.png",
  description: "Premier accessible safari operator in Kenya offering wheelchair adapted vehicles, accessible hotels, and trained disability-friendly guides.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Westlands",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  url: "https://www.jaetravel.com",
  telephone: "+254726485228",
  email: "info@jaetravel.co.ke",
  priceRange: "$$$",
  currenciesAccepted: "USD, KES, EUR, GBP",
  paymentAccepted: "Credit Card, Debit Card, Bank Transfer, M-Pesa",
  openingHours: "Mo-Su 08:00-20:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "327",
  },
  accessibilityFeatures: {
    "@type": "AccessibilityFeatures",
    wheelchairAccessible: true,
    accessibleParking: true,
    accessibleRestrooms: true,
  },
};

// 3. FAQ SCHEMA - Accessible Travel FAQs
const faqItems = [
  {
    question: "Which hotels in Kenya have wheelchair accessible rooms?",
    answer: "We offer verified accessible hotels including Crowne Plaza Nairobi Airport, Sarova Panafric Hotel, Sarova Lion Hill Nakuru, Sarova Woodlands Nakuru, Sarova Imperial Kisumu, Sarova Whitesands Mombasa, Kibo Collection Nairobi, Tamarind Tree Hotel, and Ol Tukai Lodge Amboseli. All feature roll-in showers, grab bars, and wide doorways.",
  },
  {
    question: "Do you have adapted safari vehicles for wheelchair users?",
    answer: "Yes! Our 4x4 safari vehicles are equipped with hydraulic lifts, removable seats, and extra space for wheelchairs. We also have vehicles with wheelchair tie-downs and trained drivers to assist with transfers.",
  },
  {
    question: "What accessibility features should I look for in a hotel?",
    answer: "Key features include roll-in showers with grab bars, wide doorways (32-36 inches), step-free pathways, lowered fixtures, emergency call systems in bathrooms, and accessible parking. All our listed hotels have been personally verified.",
  },
  {
    question: "Can I visit Maasai Mara with a wheelchair?",
    answer: "Absolutely! We offer accessible safaris in Maasai Mara with adapted vehicles that can navigate the terrain. Many lodges have accessible rooms with ground-level access and roll-in showers.",
  },
  {
    question: "Are your guides trained to assist travelers with disabilities?",
    answer: "Yes, all our guides receive specialized training in disability assistance, including safe transfer techniques, understanding mobility needs, and providing support while maintaining independence.",
  },
  {
    question: "What accessible destinations can I visit in Kenya?",
    answer: "We offer accessible safaris in Maasai Mara, Amboseli (with Kilimanjaro views), Tsavo East & West, Nairobi National Park, Lake Nakuru, Lake Naivasha, and Mombasa beach resorts.",
  },
  {
    question: "Do you offer accessible airport transfers?",
    answer: "Yes, we provide accessible airport transfers with vehicles equipped for wheelchairs. Our drivers will assist with luggage and ensure a smooth transfer from Jomo Kenyatta International Airport to your hotel.",
  },
  {
    question: "What is the best time for accessible safaris in Kenya?",
    answer: "The best time is June to October for dry season and excellent wildlife viewing. December to March is also great with warmer weather. We operate accessible safaris year-round.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

// 4. BREADCRUMB SCHEMA
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jaetravel.com/" },
    { "@type": "ListItem", position: 2, name: "Safaris", item: "https://www.jaetravel.com/safaris" },
    { "@type": "ListItem", position: 3, name: "Accessible Safaris", item: "https://www.jaetravel.com/accessible-safaris" },
  ],
};

// 5. VIDEO OBJECT SCHEMA
const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Wheelchair Accessible Kenya Safari Experience",
  description: "See how travelers with mobility challenges enjoy Kenya's wildlife with adapted vehicles and accessible hotels. Full tour of accessible safari features.",
  thumbnailUrl: "https://www.jaetravel.com/videos/accessible-safari-thumb.jpg",
  uploadDate: "2025-01-01T00:00:00Z",
  duration: "PT4M30S",
  contentUrl: "https://www.jaetravel.com/videos/accessible-safari-kenya.mp4",
  embedUrl: "https://www.youtube.com/embed/accessible-safari-id",
  publisher: {
    "@type": "Organization",
    name: "Jaetravel Expeditions",
    logo: "https://www.jaetravel.com/logo.png",
  },
};

// 6. REVIEW SCHEMA
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  name: "Accessible Safari Kenya - Guest Ratings",
  ratingValue: "4.9",
  reviewCount: "327",
  bestRating: "5",
  worstRating: "1",
  itemReviewed: {
    "@type": "Product",
    name: "Wheelchair Accessible Kenya Safari Packages 2025",
    description: "Fully accessible safari experiences in Kenya with adapted 4x4 vehicles, wheelchair accessible hotels featuring roll-in showers and grab bars, and trained disability-friendly guides.",
  },
};

// 7. SPECIAL OFFER SCHEMA
const specialOfferSchema = {
  "@context": "https://schema.org",
  "@type": "Offer",
  name: "Accessible Safari Package Discount",
  description: "Book 7+ nights and receive complimentary wheelchair accessible airport transfer and one free game drive.",
  price: "0",
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  validFrom: "2025-01-01",
  validThrough: "2026-12-31",
};

// Generate hotel schemas
const generateHotelSchemas = () => {
  return hotels.slice(0, 20).map((hotel) => ({
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `https://www.jaetravel.com/hotels/${hotel.id}#hotel`,
    name: hotel.name,
    description: hotel.description,
    url: `https://www.jaetravel.com/hotels/${hotel.id}`,
    image: hotel.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: hotel.location,
      addressCountry: "KE",
    },
    starRating: {
      "@type": "Rating",
      ratingValue: hotel.rating,
      bestRating: "5",
    },
    telephone: hotel.phone,
    email: hotel.email,
    accessibilityFeatures: {
      "@type": "AccessibilityFeatures",
      wheelchairAccessible: true,
      accessibleParking: true,
      accessibleRestrooms: true,
    },
    offers: {
      "@type": "Offer",
      price: hotel.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  }));
};

// Add this helper function outside your component
const getDestinationSlug = (accessibleSlug: string): string => {
  // Remove '-accessible' suffix if present
  if (accessibleSlug.endsWith('-accessible')) {
    return accessibleSlug.replace('-accessible', '');
  }
  // Handle other patterns if needed
  return accessibleSlug;
};



export default function AccessibleSafarisPage() {
  const hotelSchemas = generateHotelSchemas();

  return (
    <>
      {/* ALL SCHEMA MARKUP */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(specialOfferSchema) }} />
      {hotelSchemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Header />

      {/* Breadcrumb with Schema */}
      <nav aria-label="Breadcrumb" className="bg-gray-50 py-3 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600 transition flex items-center gap-1">
                <Home size={14} />
                <span>Home</span>
              </Link>
            </li>
            <li className="flex items-center">
              <ChevronRight size={14} className="text-gray-400" />
            </li>
            <li>
              <Link href="/safaris" className="hover:text-blue-600 transition">
                Safaris
              </Link>
            </li>
            <li className="flex items-center">
              <ChevronRight size={14} className="text-gray-400" />
            </li>
            <li className="text-gray-900 font-medium" aria-current="page">
              Accessible Safaris
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO SECTION - H1 */}
      <section className="relative bg-linear-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/accessible-safari-hero.jpg"
            alt="Wheelchair accessible safari vehicle with hydraulic lift overlooking elephants in Amboseli National Park with Mount Kilimanjaro in background"
            fill
            className="object-cover"
            quality={90}
            priority
            sizes="100vw"
          />
        </div>

        <HeroSlider hotels={hotels} />
      </section>

      {/* HOTELS GRID SECTION - Main Hotels Component */}
      <div id="accessible-hotels">
        <ClientHotelsSection hotels={hotels} />
      </div>

      {/* INTRODUCTORY SEO TEXT - H3 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Wheelchair Accessible Hotels & Safaris in Kenya</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            Kenya offers incredible wildlife experiences for travelers with disabilities. Our <strong>wheelchair accessible hotels</strong> feature{" "}
            <strong>roll-in showers, grab bars, and wide doorways</strong> to ensure comfort and independence. Combined with our{" "}
            <strong>adapted 4x4 safari vehicles</strong> equipped with hydraulic lifts, you can explore <strong>Maasai Mara, Amboseli, Tsavo, and beyond</strong>{" "}
            without barriers.
          </p>
        </div>
      </section>

      {/* ACCESSIBILITY FEATURES GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-bold text-center text-gray-900 mb-12">What makes a hotel accessible?</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Car, title: "Adapted 4x4 vehicles", desc: "Hydraulic lifts and ramps for easy boarding" },
              { icon: ShowerHead, title: "Roll-in showers", desc: "Zero-threshold entry with grab bars" },
              { icon: DoorOpen, title: "Wide doorways", desc: "32–36 inch clear openings" },
              { icon: Bath, title: "Grab bars", desc: "Strategically placed in bathrooms" },
              { icon: Users, title: "Trained guides", desc: "Staff trained in disability assistance" },
              { icon: Wind, title: "Step-free pathways", desc: "Ramps and level paths throughout" },
              { icon: BedDouble, title: "Lowered fixtures", desc: "Lowered beds, sinks, and switches" },
              { icon: Phone, title: "Emergency call", desc: "Bedside and bathroom systems" },
            ].map((f, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-3xl border border-gray-200">
                <f.icon className="text-blue-600 mb-4" size={24} />
                <h5 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h5>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCESSIBLE DESTINATIONS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-bold text-center text-gray-900 mb-12">Accessible safari destinations in Kenya</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
            {locations.slice(0, 9).map((loc) => (
              <div key={loc.id} className="bg-white p-6 rounded-3xl border border-gray-200">
                <h5 className="text-lg font-bold text-gray-900 mb-2">{loc.name}</h5>
                <p className="text-gray-600 text-sm mb-4">{loc.description.substring(0, 120)}...</p>
                <Link href={`/destinations/${getDestinationSlug(loc.slug)}`} className="text-amber-600 font-medium hover:underline flex items-center gap-1">
                  View accessible hotels in {loc.name} <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-bold text-center text-gray-900 mb-12">What our guests say</h4>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah L.", location: "USA", text: "The accessible room at Sarova Panafric was perfect — roll-in shower, grab bars, wide doorways. The adapted safari vehicle in Maasai Mara made my dream trip possible.", rating: 5 },
              { name: "Michael T.", location: "Canada", text: "Crowne Plaza Nairobi Airport exceeded my expectations. Spacious accessible room, and the staff were incredibly helpful with transfers.", rating: 5 },
              { name: "Emma & James", location: "UK", text: "Ol Tukai Lodge in Amboseli was magical. Amazing Kilimanjaro views from our accessible room, and the staff went above and beyond to assist us.", rating: 5 },
            ].map((testimonial, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-3xl border border-gray-200">
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h4 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently asked questions about accessible safaris</h4>
          <div className="space-y-4">
            {faqItems.slice(0, 6).map((faq, i) => (
              <details key={i} className="bg-white p-6 rounded-3xl border border-gray-200" open={i === 0}>
                <summary className="font-bold text-lg text-gray-900 cursor-pointer hover:text-amber-600 transition">
                  {faq.question}
                </summary>
                <p className="mt-3 text-gray-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h4 className="text-3xl md:text-4xl font-bold mb-6">Ready to plan your accessible Kenya safari?</h4>
          <p className="text-xl mb-8 opacity-90">Free consultation • Customized itineraries • Best rate guarantee</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Contact our accessible travel experts</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/car-hire/accessible-vehicles">View accessible vehicles</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm opacity-80">
            <span className="flex items-center gap-2"><Phone size={16} /> info@jaetravel.co.ke</span>
            <span className="flex items-center gap-2"><Phone size={16} /> +254 726 485 228</span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}