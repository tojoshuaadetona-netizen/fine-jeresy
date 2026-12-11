"use client";

import { use } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { getLeagueById, getClubProducts } from "@/lib/products";

export default function LeaguePage({
  params,
}: {
  params: Promise<{ league: string }>;
}) {
  const { league: leagueId } = use(params);
  const league = getLeagueById(leagueId);
  const products = getClubProducts({ league: leagueId });

  if (!league) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <p className="text-muted-foreground">League not found.</p>
        <Link href="/clubs" className="mt-4 text-primary hover:underline">
          Back to leagues
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/clubs" className="hover:text-primary">Clubs</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{league.name}</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight">{league.name}</h1>
        <p className="mt-2 text-muted-foreground">
          {league.country} · {league.clubs.length} clubs
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {league.clubs.map((club) => {
            const slug = club.toLowerCase().replace(/\s+/g, "-");
            return (
              <Link
                key={club}
                href={`/clubs/${league.id}/${slug}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                {club}
              </Link>
            );
          })}
        </div>

        {league.clubs.map((club) => {
          const items = products.filter((p) => p.group === club);
          if (!items.length) return null;
          const slug = club.toLowerCase().replace(/\s+/g, "-");
          return (
            <section key={club} className="mt-12">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold">{club}</h2>
                <Link
                  href={`/clubs/${league.id}/${slug}`}
                  className="text-sm text-primary hover:underline"
                >
                  View club →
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