"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * 3 Hero slides with real pictures.
 * Local: public/hero/slide-1.jpg, slide-2.jpg, slide-3.jpg
 * Fallback: Unsplash football photos
 */
const slides = [
  {
    id: 1,
    title: "Authentic Jerseys",
    subtitle: "Delivered Across Nigeria",
    description:
      "Premium club & national team jerseys for men and women. Best prices in Naira.",
    cta: "Shop Big Clubs",
    href: "/#clubs",
    image: "/hero/slide-1.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1600&q=80",
    emoji: "⚽",
  },
  {
    id: 2,
    title: "Customize Yours",
    subtitle: "Name • Number • Photo",
    description:
      "Personalize any jersey with your name, number and reference photo.",
    cta: "Start Customizing",
    href: "/customize",
    image: "/hero/slide-2.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80",
    emoji: "👕",
  },
  {
    id: 3,
    title: "Country & Club Kits",
    subtitle: "Men's & Women's Wear",
    description:
      "Nigeria, Brazil, Argentina, Man United, Real Madrid, PSG and more.",
    cta: "Browse Country Wears",
    href: "/#country",
    image: "/hero/slide-3.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1600&q=80",
    emoji: "🏆",
  },
];

function SlideImage({
  localSrc,
  fallbackSrc,
  alt,
  priority,
}: {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
  priority?: boolean;
}) {
  const [src, setSrc] = useState(localSrc);
  const [failed, setFailed] = useState(false);

  return (
    <Image
      src={failed ? fallbackSrc : src}
      alt={alt}
      fill
      priority={priority}
      sizes="100vw"
      className="object-cover"
      onError={() => {
        if (!failed) {
          setFailed(true);
          setSrc(fallbackSrc);
        }
      }}
    />
  );
}

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[580px]">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={i !== current}
          >
            {/* Background picture */}
            <SlideImage
              localSrc={s.image}
              fallbackSrc={s.imageFallback}
              alt={s.title}
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center text-white sm:px-6 sm:py-24 lg:px-8">
              <div className="mb-3 text-5xl sm:text-6xl">{s.emoji}</div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                {s.title}
                <span className="mt-2 block text-emerald-300 sm:text-4xl lg:text-5xl">
                  {s.subtitle}
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 sm:text-lg">
                {s.description}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href={s.href}
                  className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-slate-900 shadow-lg transition hover:bg-white/90"
                >
                  {s.cta}
                </Link>
                <Link
                  href="/customize"
                  className="rounded-full border border-white/50 bg-white/15 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/25"
                >
                  Customize
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-xl text-white backdrop-blur transition hover:bg-black/65 sm:left-6"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-xl text-white backdrop-blur transition hover:bg-black/65 sm:right-6"
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === current ? "w-8 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}