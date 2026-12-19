import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.programmatic_seo import (
    ProgrammaticSeoRequest,
    ProgrammaticSeoResponse,
)

load_dotenv()


def run_programmatic_seo(req: ProgrammaticSeoRequest) -> ProgrammaticSeoResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Senior Programmatic SEO Architect.
Design a scalable, high-converting Programmatic SEO blueprint from the pattern and dataset below.

Product Name: {req.product_name}
Page Pattern: {req.page_pattern}
Sample Data / Variables: {req.sample_data}

Return ONLY valid JSON matching the exact schema.
- `url_structure`: clean lowercase kebab-case slug pattern (e.g. `/solusi/{{tool_category}}/{{industry}}-{{city}}`).
- `estimated_pages`: realistic integer estimate based on multiplying the sample dimensions.
- `required_variables`: list of dynamic fields needed in the CMS/CSV dataset.
- `template_sections`: 4-5 modular sections each page should contain (Hero, Local Context, Comparison, FAQ, CTA).
- `sample_pages`: 3 concrete generated page previews using the sample data.
- `anti_thin_content_tips`: 3 concise rules to ensure Google indexes them cleanly without duplicate/thin content penalties.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=ProgrammaticSeoResponse,
                temperature=0.3,
            ),
        )
        return ProgrammaticSeoResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: ProgrammaticSeoRequest) -> ProgrammaticSeoResponse:
    return ProgrammaticSeoResponse(
        product_name=req.product_name,
        page_pattern=req.page_pattern,
        url_structure="/solusi/{tool_category}/{industry}-{city}",
        estimated_pages=27,
        summary=f"Blueprint Programmatic SEO untuk {req.product_name} dengan pola '{req.page_pattern}'.",
        required_variables=[
            "tool_category",
            "industry",
            "city",
            "local_stat_or_insight",
            "primary_cta_label",
        ],
        template_sections=[
            "Hero dengan H1 dinamis & value proposition spesifik industri",
            "Blok statistik / studi kasus singkat relevan dengan kota atau kategori",
            "Daftar 3 fitur unggulan & perbandingan sebelum/sesudah",
            "FAQ dinamis berbasis long-tail keyword",
            "CTA penutup terarah ke demo atau pendaftaran",
        ],
        sample_pages=[
            {
                "url_slug": "/solusi/design-studio/umkm-jakarta",
                "title_tag": f"AI Design Studio untuk UMKM di Jakarta | {req.product_name}",
                "h1_heading": "AI Design Studio untuk UMKM di Jakarta",
                "meta_description": f"Bangun materi visual dan UI profesional lebih cepat untuk UMKM di Jakarta dengan {req.product_name}. Coba langsung sekarang.",
            },
            {
                "url_slug": "/solusi/seo-audit/agensi-surabaya",
                "title_tag": f"AI SEO Audit untuk Agensi di Surabaya | {req.product_name}",
                "h1_heading": "AI SEO Audit untuk Agensi di Surabaya",
                "meta_description": f"Otomatisasi audit on-page klien agensi di Surabaya dengan {req.product_name}. Hemat waktu dan tingkatkan peringkat pencarian.",
            },
            {
                "url_slug": "/solusi/copywriting/startup-bandung",
                "title_tag": f"AI Copywriting untuk Startup di Bandung | {req.product_name}",
                "h1_heading": "AI Copywriting untuk Startup di Bandung",
                "meta_description": f"Skalakan produksi konten marketing untuk startup di Bandung menggunakan {req.product_name}. Mulai gratis hari ini.",
            },
        ],
        anti_thin_content_tips=[
            "Pastikan minimal 40% konten tiap halaman berasal dari data unik (statistik, contoh, atau FAQ spesifik).",
            "Kelompokkan internal linking antar halaman dalam kategori/kota yang sama (hub-and-spoke).",
            "Terapkan XML sitemap otomatis dan hanya indeks kombinasi yang punya volume pencarian nyata.",
        ],
    )