"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TrendingUp,
  Sparkles,
  Loader2,
  AlertCircle,
  FlaskConical,
  Copy,
  Check,
} from "lucide-react";

interface AbTestIdea {
  element: string;
  variant_a: string;
  variant_b: string;
  hypothesis: string;
}

interface CroResponse {
  page_name: string;
  conversion_score: number;
  summary: string;
  rewritten_headline: string;
  rewritten_subheadline: string;
  rewritten_cta: string;
  friction_points: string[];
  ab_test_ideas: AbTestIdea[];
}

export default function CroPage() {
  const [pageName, setPageName] = useState("Landing Page Demo Nuralyf");
  const [currentHeadline, setCurrentHeadline] = useState(
    "Platform AI untuk membantu bisnis Anda bekerja lebih cepat"
  );
  const [currentCta, setCurrentCta] = useState("Submit");
  const [formFieldsOrGoal, setFormFieldsOrGoal] = useState(
    "Form minta nama lengkap, email kantor, nomor telepon, nama perusahaan, jumlah karyawan, dan jabatan untuk booking demo."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CroResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/cro/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_name: pageName,
          current_headline: currentHeadline,
          current_cta: currentCta,
          form_fields_or_goal: formFieldsOrGoal,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal melakukan audit CRO (HTTP ${res.status})`);
      }

      const data: CroResponse = await res.json();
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

  const handleCopyRewrite = async () => {
    if (!result) return;
    const text = `Headline: ${result.rewritten_headline}\nSubheadline: ${result.rewritten_subheadline}\nCTA: ${result.rewritten_cta}`;
    await navigator.clipboard.writeText(text);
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
            cro · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <TrendingUp className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              CRO — Lift Page + Form Conversion
            </h1>
            <p className="text-amber-100/90 text-sm">
              Audit hambatan konversi, pertajam headline & CTA, dan susun
              hipotesis A/B testing.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAnalyze}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Data Halaman & Form
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Halaman
                </label>
                <input
                  type="text"
                  required
                  value={pageName}
                  onChange={(e) => setPageName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Headline Saat Ini
                </label>
                <input
                  type="text"
                  required
                  value={currentHeadline}
                  onChange={(e) => setCurrentHeadline(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Teks Tombol CTA Saat Ini
                </label>
                <input
                  type="text"
                  required
                  value={currentCta}
                  onChange={(e) => setCurrentCta(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Detail Form / Tujuan Konversi
                </label>
                <textarea
                  rows={4}
                  required
                  value={formFieldsOrGoal}
                  onChange={(e) => setFormFieldsOrGoal(e.target.value)}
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
                    Mengaudit Konversi...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Audit & Optimasi CRO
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
                <TrendingUp className="w-10 h-10 mx-auto text-amber-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada hasil audit CRO
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi headline, CTA, dan detail form di panel kiri lalu klik{" "}
                  <span className="font-semibold">Audit & Optimasi CRO</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#2b180a]">
                        {result.page_name}
                      </h2>
                      <p className="text-xs text-[#6b4423]">{result.summary}</p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-amber-500 text-[#2b180a] flex flex-col items-center justify-center shadow">
                      <span className="text-2xl font-black leading-none">
                        {result.conversion_score}
                      </span>
                      <span className="text-[10px] font-bold">/ 100</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-[#e8cfa9] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase text-[#6b4423]">
                        Rekomendasi Copy Baru
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyRewrite}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-[#4a2e16] cursor-pointer"
                      >
                        {copied ? (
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
                    <div className="text-base font-extrabold text-[#2b180a]">
                      {result.rewritten_headline}
                    </div>
                    <p className="text-xs text-[#4a2e16] mt-1 mb-3">
                      {result.rewritten_subheadline}
                    </p>
                    <span className="inline-block px-4 py-1.5 rounded-lg bg-amber-500 text-[#2b180a] text-xs font-bold">
                      CTA: {result.rewritten_cta}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    Friction Points (Hambatan Konversi)
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-xs text-[#4a2e16]">
                    {result.friction_points.map((fp, idx) => (
                      <li key={idx}>{fp}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <h3 className="text-base font-extrabold text-[#2b180a] mb-3 flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-amber-700" />
                    Hipotesis A/B Testing
                  </h3>
                  <div className="space-y-3">
                    {result.ab_test_ideas.map((t, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#e8cfa9] p-4"
                      >
                        <div className="text-xs font-bold text-amber-800 uppercase mb-1">
                          {t.element}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-2">
                          <div className="p-2 rounded bg-stone-100 text-stone-700">
                            <strong>A:</strong> {t.variant_a}
                          </div>
                          <div className="p-2 rounded bg-emerald-50 text-emerald-900">
                            <strong>B:</strong> {t.variant_b}
                          </div>
                        </div>
                        <p className="text-xs text-[#4a2e16]">
                          <strong>Hipotesis:</strong> {t.hypothesis}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}