from pydantic import BaseModel, Field
from typing import List


class MktgPsychologyRequest(BaseModel):
    product_name: str = Field(..., example="Nuralyf Hub Pro")
    offer_or_price: str = Field(
        ...,
        example="Langganan Rp299.000/bulan untuk 6 modul AI desain, SEO, dan ads dalam 1 dashboard.",
    )
    customer_hesitation: str = Field(
        ...,
        example="Calon pembeli takut ribet setup, ragu apakah ROI-nya sepadan, dan suka menunda pindah dari tools lama.",
    )


class BehavioralTrigger(BaseModel):
    principle: str  # e.g. Loss Aversion, Anchoring, Social Proof
    why_it_works: str
    where_to_place: str
    example_copy: str


class MktgPsychologyResponse(BaseModel):
    product_name: str
    summary: str
    triggers: List[BehavioralTrigger]
    ethical_note: str