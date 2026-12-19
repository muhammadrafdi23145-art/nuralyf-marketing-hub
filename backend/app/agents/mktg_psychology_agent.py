import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.mktg_psychology import (
    MktgPsychologyRequest,
    MktgPsychologyResponse,
)

load_dotenv()


def run_mktg_psychology(req: MktgPsychologyRequest) -> MktgPsychologyResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Behavioral Marketing Strategist specializing in ethical persuasion and consumer psychology.
Recommend 4 high-impact behavioral triggers to overcome customer hesitation and increase conversions.

Product Name: {req.product_name}
Offer / Pricing: {req.offer_or_price}
Main Customer Hesitation: {req.customer_hesitation}

Return ONLY valid JSON matching the exact schema.
- `triggers`: 4 distinct psychological principles (e.g. Price Anchoring, Loss Aversion, Social Proof, Paradox of Choice Reduction, Risk Reversal).
- Each trigger must include `why_it_works` (1 crisp sentence), `where_to_place` (e.g. Pricing Card, Hero Subheadline, Checkout), and `example_copy` (ready-to-use Indonesian marketing copy).
- `ethical_note`: 1 short reminder to keep triggers honest and non-manipulative.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=MktgPsychologyResponse,
                temperature=0.35,
            ),
        )
        return MktgPsychologyResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: MktgPsychologyRequest) -> MktgPsychologyResponse:
    return MktgPsychologyResponse(
        product_name=req.product_name,
        summary=f"Strategi pemicu perilaku untuk mengatasi keraguan utama pada {req.product_name}.",
        triggers=[
            {
                "principle": "Price Anchoring",
                "why_it_works": "Otak menilai harga secara relatif terhadap angka pembanding pertama yang dilihat.",
                "where_to_place": "Pricing Table / Hero Section",
                "example_copy": "Biaya 3 langganan tools terpisah bisa mencapai Rp1.200.000/bulan. Dengan Nuralyf Hub Pro, dapatkan semuanya hanya Rp299.000/bulan.",
            },
            {
                "principle": "Loss Aversion",
                "why_it_works": "Orang cenderung lebih terdorong menghindari kerugian waktu/peluang dibanding mengejar keuntungan baru.",
                "where_to_place": "Ad Hook / Mid-Page Section",
                "example_copy": "Setiap minggu menunda optimasi SEO dan iklan berarti membiarkan ratusan calon pelanggan pergi ke kompetitor.",
            },
            {
                "principle": "Risk Reversal",
                "why_it_works": "Menghilangkan risiko finansial di awal menurunkan hambatan psikologis untuk mencoba.",
                "where_to_place": "Di bawah tombol CTA utama",
                "example_copy": "Coba gratis 14 hari tanpa kartu kredit. Batal kapan saja dalam 1 klik jika belum cocok untuk tim Anda.",
            },
            {
                "principle": "Social Proof",
                "why_it_works": "Melihat orang lain yang serupa sudah berhasil membuat keputusan terasa lebih aman.",
                "where_to_place": "Section Testimoni & Form Pendaftaran",
                "example_copy": "Bergabung bersama ratusan UMKM dan tim kreatif Indonesia yang sudah memangkas waktu produksi konten hingga 70%.",
            },
        ],
        ethical_note="Gunakan angka, testimoni, dan batas waktu yang jujur sesuai data aktual agar kepercayaan jangka panjang tetap terjaga.",
    )