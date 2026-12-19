from pydantic import BaseModel, Field
from typing import List


class AdCreativeRequest(BaseModel):
    product_name: str = Field(..., example="Nuralyf Hub")
    offer: str = Field(
        ...,
        example="Coba gratis 14 hari suite AI untuk desain UI, audit SEO, dan copy iklan dalam 1 dashboard.",
    )
    target_audience: str = Field(
        ...,
        example="Pemilik UMKM, founder startup, dan tim marketing agensi",
    )
    platform: str = Field(default="Meta Ads (IG/FB)", example="Meta Ads (IG/FB)")


class AdVariation(BaseModel):
    angle: str  # Pain Point, Social Proof, Speed/Result, Curiosity
    hook: str
    headline: str
    primary_text: str
    visual_idea: str
    cta: str


class AdCreativeResponse(BaseModel):
    product_name: str
    platform: str
    summary: str
    variations: List[AdVariation]