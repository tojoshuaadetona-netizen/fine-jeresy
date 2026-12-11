"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { searchProducts, Product } from "@/lib/products";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  async function runSearch(query: string) {
    setSearchQuery(query);
    setError(null);
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 120));
      const found = searchProducts(query);
      setResults(found);
      if (found.length === 0) setError(`No jerseys found for "${query}"`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Search failed. Please try again.";
      setError(message);
      setResults([]);
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    try {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setResults([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open search page.");
    }
  }

  function goToProduct(id: string) {
    try {
      router.push(`/product/${id}`);
      setSearchOpen(false);
      setSearchQuery("");
      setResults([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open product page.");
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-md">
            JH
          </div>
          <span className="hidden text-xl font-bold tracking-tight text-foreground sm:block">
            Jersey<span className="text-primary">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/#country" className="text-muted-foreground transition-colors hover:text-primary">Country Wears</Link>
          <Link href="/#clubs" className="text-muted-foreground transition-colors hover:text-primary">Big Clubs</Link>
          <Link href="/customize" className="text-muted-foreground transition-colors hover:text-primary">Customize</Link>
          <Link href="/#contact" className="text-muted-foreground transition-colors hover:text-primary">Contact</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3" ref={panelRef}>
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="search"
                    placeholder="Search jerseys..."
                    value={searchQuery}
                    onChange={(e) => runSearch(e.target.value)}
                    className="w-[min(100vw-8rem,16rem)] rounded-full border border-border bg-muted px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50 sm:w-56 md:w-64"
                    aria-label="Search jerseys"
                  />
                  {loading && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">…</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                    setResults([]);
                    setError(null);
                  }}
                  className="rounded-full p-2 text-muted-foreground hover:bg-muted"
                  aria-label="Close search"
                >
                  ✕
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted"
                aria-label="Open search"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            )}

            {searchOpen && (results.length > 0 || error) && (
              <div className="absolute right-0 top-full z-50 mt-2 w-[min(100vw-2rem,20rem)] overflow-hidden rounded-xl border border-border bg-card shadow-xl sm:w-72">
                {error && (
                  <p className="border-b border-border px-4 py-3 text-sm text-red-500">{error}</p>
                )}
                {results.length > 0 && (
                  <ul className="max-h-72 overflow-y-auto py-1">
                    {results.slice(0, 8).map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => goToProduct(p.id)}
                          className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm hover:bg-muted"
                        >
                          <span className="truncate font-medium">{p.name}</span>
                          <span className="shrink-0 text-xs capitalize text-muted-foreground">{p.category}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={handleSubmit as unknown as () => void}
                    className="w-full border-t border-border px-4 py-2.5 text-left text-sm font-medium text-primary hover:bg-muted"
                  >
                    See all results for &quot;{searchQuery}&quot;
                  </button>
                )}
              </div>
            )}
          </div>

          <button
            onClick={toggleTheme}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted transition-colors hover:bg-border"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>

          <button
            className="rounded-full p-2 hover:bg-muted md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="space-y-1 border-t border-border bg-background px-4 py-3 md:hidden">
          <Link href="/#country" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-primary">Country Wears</Link>
          <Link href="/#clubs" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-primary">Big Clubs</Link>
          <Link href="/customize" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-primary">Customize</Link>
          <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-primary">Contact</Link>
        </div>
      )}
    </header>
  );
}