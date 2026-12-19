"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Loader2,
  Quote,
  Code2,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface AiSeoResponse {
  brand_name: string;
  topic_or_query: string;
  ai_readiness_score: number;
  answer_first_summary: string;
  entity_signals: string[];
  faqs: FaqItem[];
  faq_schema_jsonld: string;
}

export default function AiSeoPage() {
  const [brandName, setBrandName] = useState("Nuralyf Hub");
  const [topicOrQuery, setTopicOrQuery] = useState(
    "rekomendasi platform AI marketing dan design studio untuk UMKM Indonesia"
  );
  const [existingCopy, setExistingCopy] = useState(
    "Nuralyf Hub menyediakan berbagai modul AI untuk membantu tim membuat desain UI, audit SEO, dan iklan yang mengkonversi."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AiSeoResponse | null>(null);
  const [copiedSchema, setCopiedSchema] = useState(false);

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/ai-seo/optimize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand_name: brandName,
          topic_or_query: topicOrQuery,
          existing_copy: existingCopy,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal mengoptimalkan AI SEO (HTTP ${res.status})`);
      }

      const data: AiSeoResponse = await res.json();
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

  const handleCopySchema = async () => {
    if (!result?.faq_schema_jsonld) return;
    await navigator.clipboard.writeText(result.faq_schema_jsonld);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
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
            ai-seo · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              AI SEO — Rank Inside AI Answers
            </h1>
            <p className="text-amber-100/90 text-sm">
              Optimalkan konten agar mudah dikutip oleh ChatGPT, Gemini,
              Perplexity, dan AI Overviews.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleOptimize}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Target Prompt AI
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Brand / Produk
                </label>
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Pertanyaan / Prompt Target
                </label>
                <textarea
                  rows={3}
                  required
                  value={topicOrQuery}
                  onChange={(e) => setTopicOrQuery(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Ringkasan Copy Saat Ini
                </label>
                <textarea
                  rows={4}
                  required
                  value={existingCopy}
                  onChange={(e) => setExistingCopy(e.target.value)}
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
                    Mengoptimalkan GEO...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Optimize for AI Answers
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
                <Sparkles className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada hasil optimasi AI SEO
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Masukkan brand dan target prompt di panel kiri lalu klik{" "}
                  <span className="font-semibold">Optimize for AI Answers</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#2b180a]">
                        AI Citation Readiness
                      </h2>
                      <p className="text-xs text-[#6b4423]">
                        {result.brand_name}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-amber-500 text-[#2b180a] flex flex-col items-center justify-center shadow">
                      <span className="text-2xl font-black leading-none">
                        {result.ai_readiness_score}
                      </span>
                      <span className="text-[10px] font-bold">/ 100</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-[#e8cfa9] p-4 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#6b4423] mb-1.5">
                      <Quote className="w-3.5 h-3.5" /> Answer-First Summary (Quotable)
                    </div>
                    <p className="text-sm text-[#2b180a] leading-relaxed">
                      {result.answer_first_summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#6b4423] mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Sinyal Otoritas (Entity Signals)
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4a2e16]">
                    {result.entity_signals.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-3">
                    FAQ Percakapan untuk AI
                  </h3>
                  <div className="space-y-3">
                    {result.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#e8cfa9] p-4"
                      >
                        <div className="text-sm font-bold text-[#2b180a] mb-1">
                          {faq.question}
                        </div>
                        <p className="text-xs text-[#4a2e16]">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#1e1510] text-amber-50 p-6 border-2 border-amber-700/60 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-amber-300" />
                      <h3 className="text-base font-bold">
                        JSON-LD FAQPage Schema
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySchema}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-300/40 text-amber-100 cursor-pointer"
                    >
                      {copiedSchema ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto bg-[#120c08] p-4 rounded-xl border border-amber-900/50">
                    <code>{result.faq_schema_jsonld}</code>
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}