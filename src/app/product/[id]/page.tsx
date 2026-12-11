"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { getProductById, formatNaira, getAllProducts } from "@/lib/products";
import { WHATSAPP_BASE } from "@/lib/constants";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProductById(id);
  const [imgError, setImgError] = useState(false);
  const [size, setSize] = useState("L");

  if (!product) notFound();

  const showPhoto = Boolean(product.image) && !imgError;
  const related = getAllProducts()
    .filter((p) => p.group === product.group && p.id !== product.id)
    .slice(0, 4);

  function orderWhatsApp() {
    try {
      const msg = encodeURIComponent(
        `I want to order:\n${product!.name}\nCategory: ${product!.category}\nSize: ${size}\nPrice: ${formatNaira(product!.price)}`
      );
      window.open(`${WHATSAPP_BASE}?text=${msg}`, "_blank");
    } catch (err) {
      console.error("WhatsApp order failed:", err);
      alert("Could not open WhatsApp. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted">
            {showPhoto ? (
              <Image src={product.image!} alt={product.name} fill priority className="object-cover" onError={() => setImgError(true)} />
            ) : (
              <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${product.imageColor}`}>
                <div className="text-center text-white">
                  <div className="mb-3 text-7xl">⚽</div>
                  <p className="text-lg font-semibold">{product.group}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-sm font-medium uppercase tracking-wide text-primary">
              {product.group} · {product.type}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-2 capitalize text-muted-foreground">{product.category}&apos;s Wear</p>
            <p className="mt-6 text-3xl font-bold text-primary">{formatNaira(product.price)}</p>

            <div className="mt-8">
              <p className="mb-2 text-sm font-medium">Size</p>
              <div className="flex flex-wrap gap-2">
                {["S", "M", "L", "XL", "XXL"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-11 w-14 rounded-xl border text-sm font-medium ${
                      size === s
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={orderWhatsApp} className="rounded-full bg-[#25D366] px-8 py-3.5 font-semibold text-white shadow hover:opacity-90">
                Order on WhatsApp
              </button>
              <Link href="/customize" className="rounded-full border border-border bg-card px-8 py-3.5 font-semibold hover:bg-muted">
                Customize this jersey
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">More from {product.group}</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}