"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product, formatNaira } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(product.image) && !imgError;

  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border border-border bg-card shadow-sm transition-all duration-300
                 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {showPhoto ? (
          <Image
            src={product.image!}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${product.imageColor}`}
          >
            <div className="text-center text-white drop-shadow-lg">
              <div className="mb-2 text-5xl">⚽</div>
              <p className="px-3 text-sm font-semibold opacity-90">{product.group}</p>
              <p className="mt-2 text-xs opacity-70">Add photo in /public/jerseys/</p>
            </div>
          </div>
        )}

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow">
            {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium capitalize text-white backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 font-semibold text-card-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mt-1 text-sm capitalize text-muted-foreground">
          {product.category}&apos;s Wear
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-primary">
            {formatNaira(product.price)}
          </span>
          <span className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}