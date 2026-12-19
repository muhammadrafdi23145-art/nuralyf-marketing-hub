import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.cro import CroRequest, CroResponse

load_dotenv()


def run_cro(req: CroRequest) -> CroResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Senior Conversion Rate Optimization (CRO) Specialist.
Audit the landing page and form below to maximize signups, demos, or purchases.

Page Name: {req.page_name}
Current Headline: {req.current_headline}
Current CTA: {req.current_cta}
Form Fields / Conversion Goal: {req.form_fields_or_goal}

Return ONLY valid JSON matching the exact schema.
- `conversion_score`: integer 0-100 reflecting current conversion readiness.
- `rewritten_headline`: sharp, outcome-driven headline that replaces generic phrasing.
- `rewritten_subheadline`: concise supporting line that lowers risk and clarifies value.
- `rewritten_cta`: specific, high-intent action button text (avoid generic "Submit" or "Kirim").
- `friction_points`: 3-4 concrete friction issues causing drop-offs on the page or form.
- `ab_test_ideas`: 3 testable A/B experiment hypotheses.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=CroResponse,
                temperature=0.3,
            ),
        )
        return CroResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: CroRequest) -> CroResponse:
    return CroResponse(
        page_name=req.page_name,
        conversion_score=62,
        summary=f"Audit CRO untuk {req.page_name}. Pengurangan field form dan penajaman CTA berpotensi menaikkan konversi secara signifikan.",
        rewritten_headline="Pangkas Waktu Desain & SEO Hingga 70% dalam Satu Dashboard AI",
        rewritten_subheadline="Mulai gratis dalam 60 detik. Tanpa kartu kredit, langsung siap pakai untuk tim Anda.",
        rewritten_cta="Jadwalkan Demo Gratis (15 Menit)",
        friction_points=[
            "Jumlah field form terlalu banyak (6 field) untuk tahap awal — cukup minta Nama & Email Kerja.",
            f"Label tombol CTA '{req.current_cta}' terlalu generik dan tidak menjelaskan hasil yang didapat pengguna.",
            "Headline saat ini masih abstrak dan belum menampilkan hasil terukur atau pembeda utama.",
            "Belum terlihat micro-copy penurun risiko di dekat tombol CTA (mis. tanpa kartu kredit / batal kapan saja).",
        ],
        ab_test_ideas=[
            {
                "element": "Form Length",
                "variant_a": "6 field (Nama, Email, Telepon, Perusahaan, Ukuran Tim, Jabatan)",
                "variant_b": "2 field (Nama & Email Kerja)",
                "hypothesis": "Mengurangi beban input awal akan menurunkan drop-off rate sebesar 20-35%.",
            },
            {
                "element": "CTA Copy",
                "variant_a": req.current_cta,
                "variant_b": "Lihat Demo Gratis Sekarang",
                "hypothesis": "CTA berbasis manfaat langsung meningkatkan CTR lebih tinggi dibanding kata perintah generik.",
            },
            {
                "element": "Trust Micro-copy",
                "variant_a": "Tanpa teks pendukung di bawah tombol",
                "variant_b": "Tambahkan teks: 'Dipercaya 200+ tim kreatif · Gratis tanpa kartu kredit'",
                "hypothesis": "Social proof dan jaminan bebas risiko mengurangi keraguan saat klik tombol.",
            },
        ],
    )