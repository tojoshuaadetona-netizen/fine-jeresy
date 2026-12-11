"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { searchProducts, Product } from "@/lib/products";

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [results, setResults] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (!q.trim()) {
          setResults([]);
          return;
        }
        await new Promise((r) => setTimeout(r, 100));
        const found = searchProducts(q);
        setResults(found);
        if (found.length === 0) setError(`No jerseys found for "${q}"`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Search failed. Please try again.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [q]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Search</span>
      </nav>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {q ? <>Results for &quot;{q}&quot;</> : "Search jerseys"}
      </h1>
      {loading && <p className="mt-6 text-muted-foreground">Searching…</p>}
      {error && !loading && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">
          {error}
        </div>
      )}
      {!loading && results.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <Suspense fallback={<main className="mx-auto max-w-7xl flex-1 px-4 py-10"><p>Loading search…</p></main>}>
        <SearchResults />
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}