"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { clubs, countries, formatNaira } from "@/lib/products";
import { WHATSAPP_BASE } from "@/lib/constants";

export default function CustomizeSection() {
  const [form, setForm] = useState({
    type: "club",
    team: "Manchester United",
    category: "men",
    name: "",
    number: "",
    size: "L",
  });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const basePrice = 25000;
  const namePrice = form.name ? 2500 : 0;
  const numberPrice = form.number ? 1500 : 0;
  const photoPrice = photoPreview ? 3000 : 0;
  const total = basePrice + namePrice + numberPrice + photoPrice;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  };

  const removePhoto = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Custom Jersey Order:\nType: ${form.type}\nTeam: ${form.team}\nCategory: ${form.category}\nName: ${form.name || "None"}\nNumber: ${form.number || "None"}\nSize: ${form.size}\nPhoto attached: ${photoPreview ? "Yes" : "No"}\nTotal: ${formatNaira(total)}`
    );
    window.open(`${WHATSAPP_BASE}?text=${message}`, "_blank");
  };

  return (
    <section id="customize" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Customize Your Jersey
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Add your name, number, size and even a photo reference. We deliver
            authentic quality across Nigeria.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Live Preview + Photo room */}
          <div className="space-y-4">
            <div className="relative mx-auto flex aspect-[3/4] max-w-md flex-col items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/20 via-card to-muted p-8 text-center shadow-xl lg:mx-0">
              {photoPreview ? (
                <Image
                  src={photoPreview}
                  alt="Your photo preview"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <>
                  <div className="mb-4 text-7xl">👕</div>
                  <p className="text-2xl font-bold uppercase tracking-widest">
                    {form.team}
                  </p>
                  <p className="mt-6 text-4xl font-black tracking-tighter">
                    {form.name || "YOUR NAME"}
                  </p>
                  <p className="mt-2 text-6xl font-black text-primary">
                    {form.number || "00"}
                  </p>
                  <p className="mt-8 text-sm capitalize text-muted-foreground">
                    {form.category}&apos;s • Size {form.size}
                  </p>
                </>
              )}
            </div>

            {/* Photo upload zone */}
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-card p-4 lg:mx-0">
              <p className="mb-3 text-sm font-medium">
                Photo room (optional){" "}
                <span className="text-muted-foreground">(+₦3,000)</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:opacity-90"
                />
                {photoPreview && (
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
                  >
                    Remove photo
                  </button>
                )}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Upload a jersey photo or player reference. We will use it for
                your custom order.
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Type</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option value="club">Club Jersey</option>
                  <option value="country">Country Jersey</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option value="men">Men&apos;s Wear</option>
                  <option value="women">Women&apos;s Wear</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                {form.type === "club" ? "Club" : "Country"}
              </label>
              <select
                name="team"
                value={form.team}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/40"
              >
                {(form.type === "club" ? clubs : countries).map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Name on Jersey <span className="text-muted-foreground">(+₦2,500)</span>
                </label>
                <input
                  type="text"
                  name="name"
                  maxLength={12}
                  placeholder="e.g. OLA"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 uppercase outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Number <span className="text-muted-foreground">(+₦1,500)</span>
                </label>
                <input
                  type="text"
                  name="number"
                  maxLength={2}
                  placeholder="10"
                  value={form.number}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Size</label>
              <div className="flex flex-wrap gap-2">
                {["S", "M", "L", "XL", "XXL"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, size: s }))}
                    className={`h-11 w-14 rounded-xl border text-sm font-medium transition-colors ${
                      form.size === s
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Total</p>
                <p className="text-2xl font-bold text-primary">{formatNaira(total)}</p>
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white shadow transition-opacity hover:opacity-90"
              >
                Order via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}