"use client"
import { useEffect, useState } from "react";
import { STORE_NAME } from "@/lib/constants";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() =>{
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer id="contact" className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                JH
              </div>
              <span className="text-lg font-bold">
                Jersey<span className="text-primary">Hub</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for authentic football jerseys in Nigeria.
              Fast delivery. Great prices in Naira.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#country" className="hover:text-primary">Country Wears</a></li>
              <li><a href="#clubs" className="hover:text-primary">Big Clubs</a></li>
              <li><a href="#customize" className="hover:text-primary">Customize</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>WhatsApp: +234 9054755717</li>
              <li>Email: hello@jerseyhub.ng</li>
              <li>Lagos • Abuja • Port Harcourt</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Follow</h4>
            <p className="text-sm text-muted-foreground">
              Stay updated on new drops and deals.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {year ?? 2026} {STORE_NAME}. All rights reserved.
          Prices in Nigerian Naira (₦).
        </div>
      </div>
    </footer>
  );
}