"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Target,
  Sparkles,
  Loader2,
  Copy,
  Check,
  ShieldCheck,
  MapPin,
} from "lucide-react";

interface BehavioralTrigger {
  principle: string;
  why_it_works: string;
  where_to_place: string;
  example_copy: string;
}

interface MktgPsychologyResponse {
  product_name: string;
  summary: string;
  triggers: BehavioralTrigger[];
  ethical_note: string;
}

export default function MktgPsychologyPage() {
  const [productName, setProductName] = useState("Nuralyf Hub Pro");
  const [offerOrPrice, setOfferOrPrice] = useState(
    "Langganan Rp299.000/bulan untuk 6 modul AI desain, SEO, dan ads dalam 1 dashboard."
  );
  const [customerHesitation, setCustomerHesitation] = useState(
    "Calon pembeli takut ribet setup, ragu apakah ROI-nya sepadan, dan suka menunda pindah dari tools lama."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<MktgPsychologyResponse | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/mktg-psychology/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_name: productName,
          offer_or_price: offerOrPrice,
          customer_hesitation: customerHesitation,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat behavioral triggers (HTTP ${res.status})`);
      }

      const data: MktgPsychologyResponse = await res.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menghubungi backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (copyText: string, idx: number) => {
    await navigator.clipboard.writeText(copyText);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#4c2612] via-[#6b3416] to-[#3c1d0d] text-[#2b180a] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6 text-amber-50">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-amber-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Marketing Hub
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500 text-[#2b180a]">
            mktg-psychology · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Target className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Mktg Psychology — Behavioral Triggers
            </h1>
            <p className="text-amber-100/90 text-sm">
              Terapkan prinsip psikologi perilaku secara etis untuk mengatasi
              keraguan pembeli dan menaikkan konversi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Analisis Psikologi
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Produk
                </label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Penawaran / Harga
                </label>
                <textarea
                  rows={3}
                  required
                  value={offerOrPrice}
                  onChange={(e) => setOfferOrPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Keraguan Utama Pembeli
                </label>
                <textarea
                  rows={4}
                  required
                  value={customerHesitation}
                  onChange={(e) => setCustomerHesitation(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#2b180a] font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Merancang Triggers...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Behavioral Triggers
                  </>
                )}
              </button>

              {error && (
                <p className="text-xs font-semibold text-red-700 bg-red-100 border border-red-200 rounded-lg p-3">
                  {error}
                </p>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 space-y-5">
            {!result ? (
              <div className="rounded-2xl bg-[#fff3df]/95 p-10 text-center border-2 border-dashed border-[#e5c294]">
                <Target className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada pemicu perilaku
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi detail produk dan keraguan pembeli di panel kiri lalu klik{" "}
                  <span className="font-semibold">
                    Generate Behavioral Triggers
                  </span>
                  .
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294] shadow-md">
                  <h2 className="text-lg font-extrabold text-[#2b180a]">
                    {result.product_name}
                  </h2>
                  <p className="text-xs text-[#4a2e16] mt-0.5">
                    {result.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.triggers.map((t, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294] shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-500 text-[#2b180a]">
                            {t.principle}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(t.example_copy, idx)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded bg-white border border-[#d6b180] text-[#4a2e16] cursor-pointer"
                          >
                            {copiedIdx === idx ? (
                              <>
                                <Check className="w-3 h-3" /> Disalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>

                        <p className="text-xs text-[#4a2e16] mb-3">
                          {t.why_it_works}
                        </p>

                        <div className="rounded-xl bg-white border border-[#e8cfa9] p-3 text-xs italic text-[#2b180a]">
                          “{t.example_copy}”
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4423] mt-3 pt-2.5 border-t border-[#e8cfa9]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>Penempatan: {t.where_to_place}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-xs text-emerald-900">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                  <span>
                    <strong>Catatan Etis:</strong> {result.ethical_note}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}