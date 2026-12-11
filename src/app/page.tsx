"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CustomizeSection from "@/components/CustomizeSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  countryProducts,
  clubProducts,
  COUNTRIES,
  LEAGUES,
} from "@/lib/products";

const FEATURED_CLUBS = [
  "Manchester United",
  "Real Madrid",
  "Barcelona",
  "Liverpool",
  "Chelsea",
  "Bayern Munich",
  "Paris Saint-Germain",
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <Hero />

      <section id="country" className="border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Country Wears</h2>
              <p className="mt-2 text-muted-foreground">
                National team kits — Men&apos;s and Women&apos;s
              </p>
            </div>
            <Link href="/countries" className="text-sm font-medium text-primary hover:underline">
              View all countries
            </Link>
          </div>

          {COUNTRIES.map((countryName) => {
            const items = countryProducts.filter((item) => item.group === countryName);
            if (items.length === 0) return null;
            return (
              <div key={countryName} className="mb-14">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-xl font-semibold">
                    <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                    {countryName}
                  </h3>
                  <Link
                    href={`/countries/${countryName.toLowerCase()}`}
                    className="text-sm text-primary hover:underline"
                  >
                    See more
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="clubs" className="border-t border-border bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Top Leagues and Clubs</h2>
              <p className="mt-2 text-muted-foreground">
                Home kits from the top 7 leagues — Men&apos;s and Women&apos;s
              </p>
            </div>
            <Link href="/clubs" className="text-sm font-medium text-primary hover:underline">
              Browse all leagues
            </Link>
          </div>

          <div className="mb-10 flex flex-wrap gap-2">
            {LEAGUES.map((league) => (
              <Link
                key={league.id}
                href={`/clubs/${league.id}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
              >
                {league.name}
              </Link>
            ))}
          </div>

          {FEATURED_CLUBS.map((clubName) => {
            const items = clubProducts.filter((item) => item.group === clubName);
            if (items.length === 0) return null;
            return (
              <div key={clubName} className="mb-14 last:mb-0">
                <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
                  <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                  {clubName}
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CustomizeSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}