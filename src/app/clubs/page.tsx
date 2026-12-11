"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LEAGUES } from "@/lib/products";

export default function ClubsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Clubs</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight">Club Jerseys</h1>
        <p className="mt-2 text-muted-foreground">
          Top 7 leagues — browse by league, then by club
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEAGUES.map((league) => (
            <Link
              key={league.id}
              href={`/clubs/${league.id}`}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-primary">
                {league.country}
              </p>
              <h2 className="mt-1 text-xl font-bold">{league.name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                {league.clubs.length} clubs
              </p>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                {league.clubs.slice(0, 4).map((c) => (
                  <li key={c}>• {c}</li>
                ))}
                {league.clubs.length > 4 && <li className="text-primary">+ more</li>}
              </ul>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}