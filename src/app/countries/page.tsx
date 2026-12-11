"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { COUNTRIES, getCountryProducts } from "@/lib/products";

export default function CountriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Countries</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight">Country Jerseys</h1>
        <p className="mt-2 text-muted-foreground">
          National team kits — Men&apos;s &amp; Women&apos;s
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {COUNTRIES.map((c) => (
            <Link
              key={c}
              href={`/countries/${encodeURIComponent(c.toLowerCase())}`}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
            >
              {c}
            </Link>
          ))}
        </div>

        {COUNTRIES.map((country) => {
          const items = getCountryProducts(country);
          if (!items.length) return null;
          return (
            <section key={country} className="mt-12">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold">{country}</h2>
                <Link
                  href={`/countries/${encodeURIComponent(country.toLowerCase())}`}
                  className="text-sm text-primary hover:underline"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}