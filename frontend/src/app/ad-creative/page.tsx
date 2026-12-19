"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Layers,
  Sparkles,
  Loader2,
  Copy,
  Check,
  Image as ImageIcon,
} from "lucide-react";

interface AdVariation {
  angle: string;
  hook: string;
  headline: string;
  primary_text: string;
  visual_idea: string;
  cta: string;
}

interface AdCreativeResponse {
  product_name: string;
  platform: string;
  summary: string;
  variations: AdVariation[];
}

export default function AdCreativePage() {
  const [productName, setProductName] = useState("Nuralyf Hub");
  const [offer, setOffer] = useState(
    "Coba gratis 14 hari suite AI untuk desain UI, audit SEO, dan copy iklan dalam 1 dashboard."
  );
  const [targetAudience, setTargetAudience] = useState(
    "Pemilik UMKM, founder startup, dan tim marketing agensi"
  );
  const [platform, setPlatform] = useState("Meta Ads (IG/FB)");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AdCreativeResponse | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/ad-creative/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_name: productName,
          offer,
          target_audience: targetAudience,
          platform,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat variasi iklan (HTTP ${res.status})`);
      }

      const data: AdCreativeResponse = await res.json();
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

  const handleCopy = async (v: AdVariation, idx: number) => {
    const text = `[${v.angle}]\nHook: ${v.hook}\nHeadline: ${v.headline}\nPrimary Text: ${v.primary_text}\nCTA: ${v.cta}\nVisual: ${v.visual_idea}`;
    await navigator.clipboard.writeText(text);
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
            ad-creative · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Layers className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Ad Creative — Scales Ad Variations
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate variasi hook, headline, primary text, CTA, dan arahan
              visual untuk split-testing.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Brief Kampanye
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
                  Penawaran Utama (Offer)
                </label>
                <textarea
                  rows={3}
                  required
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Target Audiens
                </label>
                <input
                  type="text"
                  required
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Platform Iklan
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>Meta Ads (IG/FB)</option>
                  <option>TikTok Ads</option>
                  <option>Google Search Ads</option>
                  <option>LinkedIn Ads</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#2b180a] font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Membuat Variasi Iklan...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Ad Variations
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
                <Layers className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada variasi iklan
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi brief kampanye di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate Ad Variations</span>.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294] shadow-md flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#2b180a]">
                      {result.product_name} — {result.platform}
                    </h2>
                    <p className="text-xs text-[#6b4423]">{result.summary}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-200 text-amber-900">
                    {result.variations.length} Variasi Siap Uji
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.variations.map((v, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294] shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500 text-[#2b180a]">
                            {v.angle}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(v, idx)}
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

                        <div className="text-xs font-bold text-amber-800 mb-1">
                          Hook: “{v.hook}”
                        </div>
                        <div className="text-sm font-extrabold text-[#2b180a] mb-1.5">
                          {v.headline}
                        </div>
                        <p className="text-xs text-[#4a2e16] leading-relaxed mb-3">
                          {v.primary_text}
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-[#e8cfa9]">
                        <div className="flex items-start gap-1.5 text-[11px] text-[#6b4423]">
                          <ImageIcon className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{v.visual_idea}</span>
                        </div>
                        <div className="inline-block text-[11px] font-bold px-3 py-1 rounded-lg bg-[#2b180a] text-amber-100">
                          CTA: {v.cta}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}