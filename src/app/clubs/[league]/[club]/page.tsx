"use client";

import { use } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { getLeagueById, getClubProducts } from "@/lib/products";

export default function ClubPage({
  params,
}: {
  params: Promise<{ league: string; club: string }>;
}) {
  const { league: leagueId, club: clubSlug } = use(params);
  const league = getLeagueById(leagueId);
  const clubName = clubSlug.replace(/-/g, " ");
  const products = getClubProducts({ league: leagueId, club: clubName });

  const officialName =
    league?.clubs.find((c) => c.toLowerCase() === clubName.toLowerCase()) ||
    clubName;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/clubs" className="hover:text-primary">Clubs</Link>
          {league && (
            <>
              <span className="mx-2">/</span>
              <Link href={`/clubs/${league.id}`} className="hover:text-primary">
                {league.name}
              </Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="capitalize text-foreground">{officialName}</span>
        </nav>

        <h1 className="text-3xl font-bold tracking-tight capitalize">{officialName}</h1>
        {league && (
          <p className="mt-2 text-muted-foreground">
            {league.name} · {league.country}
          </p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          {products.length} jersey{products.length === 1 ? "" : "s"}
        </p>

        {products.length === 0 ? (
          <p className="mt-8 text-muted-foreground">No jerseys found for this club.</p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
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