"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Sparkles,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";

interface SeoAuditIssue {
  severity: string;
  area: string;
  issue: string;
  fix: string;
}

interface SeoAuditResponse {
  page_url: string;
  target_keyword: string;
  overall_score: number;
  summary: string;
  recommended_title: string;
  recommended_meta_description: string;
  issues: SeoAuditIssue[];
  quick_wins: string[];
}

export default function SeoAuditPage() {
  const [pageUrl, setPageUrl] = useState("https://nuralyf.com/pricing");
  const [targetKeyword, setTargetKeyword] = useState("AI design studio Indonesia");
  const [pageContent, setPageContent] = useState(
    "Halaman pricing Nuralyf Group menawarkan paket Starter, Pro, dan Enterprise untuk tim kreatif yang ingin membuat UI, desain, dan kampanye marketing lebih cepat."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SeoAuditResponse | null>(null);
  const [copiedMeta, setCopiedMeta] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/seo-audit/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_url: pageUrl,
          target_keyword: targetKeyword,
          page_content: pageContent,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal melakukan audit SEO (HTTP ${res.status})`);
      }

      const data: SeoAuditResponse = await res.json();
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

  const handleCopyMeta = async () => {
    if (!result) return;
    const text = `Title: ${result.recommended_title}\nMeta Description: ${result.recommended_meta_description}`;
    await navigator.clipboard.writeText(text);
    setCopiedMeta(true);
    setTimeout(() => setCopiedMeta(false), 2000);
  };

  const severityBadge = (sev: string) => {
    if (sev === "High") return "bg-red-100 text-red-800 border-red-200";
    if (sev === "Medium") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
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
            seo-audit · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Search className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              SEO Audit — Diagnoses On-Page SEO
            </h1>
            <p className="text-amber-100/90 text-sm">
              Audit kualitas on-page SEO, meta tags, dan temukan perbaikan
              prioritas secara instan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAnalyze}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Data Halaman
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  URL Halaman
                </label>
                <input
                  type="text"
                  required
                  value={pageUrl}
                  onChange={(e) => setPageUrl(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Target Keyword
                </label>
                <input
                  type="text"
                  required
                  value={targetKeyword}
                  onChange={(e) => setTargetKeyword(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Ringkasan / Draft Konten
                </label>
                <textarea
                  rows={5}
                  required
                  value={pageContent}
                  onChange={(e) => setPageContent(e.target.value)}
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
                    Mengaudit Halaman...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Jalankan SEO Audit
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
                <Search className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada hasil audit SEO
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Masukkan URL, target keyword, dan konten di panel kiri lalu
                  klik <span className="font-semibold">Jalankan SEO Audit</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#2b180a]">
                        Skor On-Page SEO
                      </h2>
                      <p className="text-xs text-[#6b4423]">
                        {result.page_url} · Keyword: {result.target_keyword}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-amber-500 text-[#2b180a] flex flex-col items-center justify-center shadow">
                      <span className="text-2xl font-black leading-none">
                        {result.overall_score}
                      </span>
                      <span className="text-[10px] font-bold">/ 100</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-4">{result.summary}</p>

                  <div className="rounded-xl bg-white border border-[#e8cfa9] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase text-[#6b4423]">
                        Rekomendasi Meta Tags
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMeta}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-[#4a2e16] cursor-pointer"
                      >
                        {copiedMeta ? (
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
                    <div className="text-sm font-bold text-blue-700">
                      {result.recommended_title}
                    </div>
                    <div className="text-xs text-emerald-700 font-mono mb-1">
                      {result.page_url}
                    </div>
                    <p className="text-xs text-[#4a2e16]">
                      {result.recommended_meta_description}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Temuan & Perbaikan Prioritas
                  </h3>
                  <div className="space-y-3">
                    {result.issues.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#e8cfa9] p-4"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityBadge(
                              item.severity
                            )}`}
                          >
                            {item.severity}
                          </span>
                          <span className="text-xs font-bold text-[#2b180a]">
                            {item.area}
                          </span>
                        </div>
                        <p className="text-xs text-[#4a2e16] mb-1">
                          {item.issue}
                        </p>
                        <p className="text-xs text-emerald-800 font-medium">
                          Solusi: {item.fix}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Quick Wins Hari Ini
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-[#4a2e16]">
                    {result.quick_wins.map((win, idx) => (
                      <li key={idx}>{win}</li>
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