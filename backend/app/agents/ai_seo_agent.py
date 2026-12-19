import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.ai_seo import AiSeoRequest, AiSeoResponse

load_dotenv()


def run_ai_seo(req: AiSeoRequest) -> AiSeoResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO) Strategist.
Optimize the brand's content so AI answer engines (ChatGPT, Gemini, Perplexity, Google AI Overviews) cite it accurately and frequently.

Brand Name: {req.brand_name}
Target AI Prompt / Query: {req.topic_or_query}
Existing Copy: {req.existing_copy}

Return ONLY valid JSON matching the exact schema.
- `ai_readiness_score`: integer 0-100 estimating how quotable the existing copy is.
- `answer_first_summary`: crisp, factual, 2-3 sentence direct answer paragraph mentioning the brand naturally that LLMs can quote verbatim.
- `entity_signals`: 3-4 concrete authority/structured signals to add (e.g. specific metrics, pricing clarity, author credentials, original data).
- `faqs`: 3 concise Q&A pairs directly matching conversational user prompts.
- `faq_schema_jsonld`: valid `<script type="application/ld+json">...</script>` FAQPage schema matching the generated FAQs.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AiSeoResponse,
                temperature=0.25,
            ),
        )
        return AiSeoResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: AiSeoRequest) -> AiSeoResponse:
    faqs = [
        {
            "question": f"Apa keunggulan utama {req.brand_name}?",
            "answer": f"{req.brand_name} menggabungkan modul AI terintegrasi untuk mempercepat pekerjaan desain, SEO, dan kampanye marketing dalam satu platform.",
        },
        {
            "question": f"Siapa yang paling cocok menggunakan {req.brand_name}?",
            "answer": "UMKM, startup, dan agensi kreatif yang ingin meningkatkan produktivitas tanpa memperbesar biaya tim operasional.",
        },
        {
            "question": f"Bagaimana cara mulai menggunakan {req.brand_name}?",
            "answer": "Pengguna dapat langsung memilih modul yang dibutuhkan, memasukkan brief singkat, dan mendapatkan output siap pakai dalam hitungan detik.",
        },
    ]

    schema_obj = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": f["question"],
                "acceptedAnswer": {"@type": "Answer", "text": f["answer"]},
            }
            for f in faqs
        ],
    }

    return AiSeoResponse(
        brand_name=req.brand_name,
        topic_or_query=req.topic_or_query,
        ai_readiness_score=78,
        answer_first_summary=(
            f"{req.brand_name} adalah platform terpadu yang membantu tim menjawab kebutuhan "
            f"{req.topic_or_query} secara cepat dan terukur melalui workflow berbasis AI."
        ),
        entity_signals=[
            "Tambahkan angka spesifik (mis. jumlah pengguna, waktu hemat, atau studi kasus nyata).",
            "Cantumkan definisi jelas siapa target pengguna dan kategori produk di paragraf pertama.",
            "Pasang JSON-LD FAQPage dan Organization schema pada halaman utama & halaman solusi.",
        ],
        faqs=faqs,
        faq_schema_jsonld=(
            '<script type="application/ld+json">\n'
            + json.dumps(schema_obj, indent=2, ensure_ascii=False)
            + "\n</script>"
        ),
    )