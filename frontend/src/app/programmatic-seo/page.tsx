"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Database,
  Sparkles,
  Loader2,
  Globe,
  ShieldCheck,
  Copy,
  Check,
} from "lucide-react";

interface SamplePageOutput {
  url_slug: string;
  title_tag: string;
  h1_heading: string;
  meta_description: string;
}

interface ProgrammaticSeoResponse {
  product_name: string;
  page_pattern: string;
  url_structure: string;
  estimated_pages: number;
  summary: string;
  required_variables: string[];
  template_sections: string[];
  sample_pages: SamplePageOutput[];
  anti_thin_content_tips: string[];
}

export default function ProgrammaticSeoPage() {
  const [productName, setProductName] = useState("Nuralyf Hub");
  const [pagePattern, setPagePattern] = useState(
    "AI {Tool_Category} untuk {Industry} di {City}"
  );
  const [sampleData, setSampleData] = useState(
    "Tool_Category: Design Studio, Copywriting, SEO Audit | Industry: UMKM, Agensi, Startup | City: Jakarta, Surabaya, Bandung"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ProgrammaticSeoResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/programmatic-seo/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_name: productName,
          page_pattern: pagePattern,
          sample_data: sampleData,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat blueprint pSEO (HTTP ${res.status})`);
      }

      const data: ProgrammaticSeoResponse = await res.json();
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

  const handleCopyJson = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(JSON.stringify(result.sample_pages, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            programmatic-seo · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Database className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Programmatic SEO — Pages at Scale
            </h1>
            <p className="text-amber-100/90 text-sm">
              Rancang pola URL, variabel dinamis, dan contoh halaman massal dari
              dataset.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Konfigurasi Dataset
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
                  Pola Judul Halaman
                </label>
                <input
                  type="text"
                  required
                  value={pagePattern}
                  onChange={(e) => setPagePattern(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Contoh Variabel Data
                </label>
                <textarea
                  rows={4}
                  required
                  value={sampleData}
                  onChange={(e) => setSampleData(e.target.value)}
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
                    Menyusun Blueprint...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate pSEO Blueprint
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
                <Database className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada blueprint pSEO
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi pola halaman dan sampel data di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate pSEO Blueprint</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#2b180a]">
                        {result.product_name} — pSEO Scale Plan
                      </h2>
                      <p className="text-xs font-mono text-amber-800 mt-0.5">
                        {result.url_structure}
                      </p>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-amber-500 text-[#2b180a] text-center shadow">
                      <div className="text-xl font-black leading-none">
                        {result.estimated_pages}
                      </div>
                      <div className="text-[10px] font-bold uppercase">
                        Est. Halaman
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-4">{result.summary}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {result.required_variables.map((v, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900"
                      >
                        {"{" + v + "}"}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs font-bold uppercase text-[#6b4423] mb-1.5">
                    Struktur Section Template
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4a2e16]">
                    {result.template_sections.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-extrabold text-[#2b180a] flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-600" />
                      Contoh Output Halaman ({result.sample_pages.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-[#4a2e16] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy JSON
                        </>
                      )}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {result.sample_pages.map((p, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#e8cfa9] p-4"
                      >
                        <div className="text-xs font-mono text-emerald-700 mb-0.5">
                          {p.url_slug}
                        </div>
                        <div className="text-sm font-bold text-blue-700">
                          {p.title_tag}
                        </div>
                        <div className="text-xs font-semibold text-[#2b180a] mt-1">
                          H1: {p.h1_heading}
                        </div>
                        <p className="text-xs text-[#4a2e16] mt-0.5">
                          {p.meta_description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Tips Anti Thin-Content
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4a2e16]">
                    {result.anti_thin_content_tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}