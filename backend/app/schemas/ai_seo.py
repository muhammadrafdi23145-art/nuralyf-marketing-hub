from pydantic import BaseModel, Field
from typing import List


class AiSeoRequest(BaseModel):
    brand_name: str = Field(..., example="Nuralyf Hub")
    topic_or_query: str = Field(
        ...,
        example="rekomendasi platform AI marketing dan design studio untuk UMKM Indonesia",
    )
    existing_copy: str = Field(
        ...,
        example="Nuralyf Hub menyediakan berbagai modul AI untuk membantu tim membuat desain UI, audit SEO, dan iklan yang mengkonversi.",
    )


class FaqItem(BaseModel):
    question: str
    answer: str


class AiSeoResponse(BaseModel):
    brand_name: str
    topic_or_query: str
    ai_readiness_score: int
    answer_first_summary: str
    entity_signals: List[str]
    faqs: List[FaqItem]
    faq_schema_jsonld: str