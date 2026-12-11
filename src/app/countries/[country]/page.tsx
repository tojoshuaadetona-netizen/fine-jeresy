"use client";

import { use } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { getCountryProducts, COUNTRIES } from "@/lib/products";

export default function CountryDetailPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country: slug } = use(params);
  const name =
    COUNTRIES.find((c) => c.toLowerCase() === slug.toLowerCase()) || slug;
  const items = getCountryProducts(name);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/countries" className="hover:text-primary">Countries</Link>
          <span className="mx-2">/</span>
          <span className="capitalize text-foreground">{name}</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight capitalize">{name} Jerseys</h1>
        <p className="mt-2 text-muted-foreground">
          {items.length} jersey{items.length === 1 ? "" : "s"} available
        </p>
        {items.length === 0 ? (
          <p className="mt-8 text-muted-foreground">No jerseys found for this country.</p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}