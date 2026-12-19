import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.ad_creative import AdCreativeRequest, AdCreativeResponse

load_dotenv()


def run_ad_creative(req: AdCreativeRequest) -> AdCreativeResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Performance Marketing Creative Strategist.
Generate 4 high-converting ad creative variations tailored to the platform and audience below.

Product Name: {req.product_name}
Core Offer: {req.offer}
Target Audience: {req.target_audience}
Ad Platform: {req.platform}

Return ONLY valid JSON matching the exact schema.
- `variations`: 4 distinct variations using different psychological angles (e.g. Pain Point, Speed & Efficiency, Social Proof, Direct Comparison).
- Each variation needs a scroll-stopping `hook`, punchy `headline`, concise `primary_text`, concrete `visual_idea` for the designer/video editor, and crisp `cta`.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AdCreativeResponse,
                temperature=0.45,
            ),
        )
        return AdCreativeResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: AdCreativeRequest) -> AdCreativeResponse:
    return AdCreativeResponse(
        product_name=req.product_name,
        platform=req.platform,
        summary=f"4 variasi kreatif iklan {req.platform} untuk {req.product_name} yang siap di-split test.",
        variations=[
            {
                "angle": "Pain Point",
                "hook": "Capek bayar 5 tools berbeda cuma buat desain, SEO, dan bikin iklan?",
                "headline": "1 Dashboard AI untuk Semua Kerja Marketing",
                "primary_text": f"Dengan {req.product_name}, {req.target_audience} bisa beresin kerjaan desain UI, audit SEO, dan variasi iklan tanpa pindah-pindah tab. {req.offer}",
                "visual_idea": "Split-screen: kiri berantakan dengan 6 tab browser terbuka, kanan rapi 1 dashboard Nuralyf dengan animasi klik.",
                "cta": "Coba Gratis Sekarang",
            },
            {
                "angle": "Speed & Result",
                "hook": "Dari ide mentah ke kampanye iklan siap tayang dalam 3 menit.",
                "headline": "Pangkas Waktu Produksi Hingga 70%",
                "primary_text": f"Gak perlu nunggu berhari-hari buat revisi copy atau audit halaman. {req.product_name} bantu tim Anda eksekusi lebih cepat dan terukur.",
                "visual_idea": "Screen recording timelapse 10 detik menampilkan proses input brief sampai hasil iklan muncul otomatis.",
                "cta": "Lihat Demo Cepat",
            },
            {
                "angle": "Social Proof",
                "hook": "Kenapa ratusan tim kreatif mulai beralih ke workflow AI terpadu?",
                "headline": "Rahasia Eksekusi Cepat Tim Modern",
                "primary_text": f"Mulai dari riset SEO sampai scaling variasi iklan, semua terstruktur dalam satu platform. Rasakan bedanya untuk {req.target_audience}.",
                "visual_idea": "Kartu testimoni clean dengan kontras tinggi + badge '14 Hari Gratis Tanpa Kartu Kredit'.",
                "cta": "Mulai Trial 14 Hari",
            },
            {
                "angle": "Curiosity",
                "hook": "Ini alasan iklan kompetitor Anda terasa selalu lebih relevan dan cepat tayang.",
                "headline": "Bangun Growth Engine Anda Hari Ini",
                "primary_text": f"Mereka tidak bekerja lebih lama — mereka memakai sistem yang lebih cerdas. {req.offer}",
                "visual_idea": "Teks bold di tengah layar dengan latar kontras gelap dan highlight warna amber/oranye.",
                "cta": "Pelajari Selengkapnya",
            },
        ],
    )