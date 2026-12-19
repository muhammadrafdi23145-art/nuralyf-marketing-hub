from pydantic import BaseModel, Field
from typing import List


class CroRequest(BaseModel):
    page_name: str = Field(..., example="Landing Page Demo Nuralyf")
    current_headline: str = Field(
        ...,
        example="Platform AI untuk membantu bisnis Anda bekerja lebih cepat",
    )
    current_cta: str = Field(..., example="Submit")
    form_fields_or_goal: str = Field(
        ...,
        example="Form minta nama lengkap, email kantor, nomor telepon, nama perusahaan, jumlah karyawan, dan jabatan untuk booking demo.",
    )


class AbTestIdea(BaseModel):
    element: str
    variant_a: str
    variant_b: str
    hypothesis: str


class CroResponse(BaseModel):
    page_name: str
    conversion_score: int
    summary: str
    rewritten_headline: str
    rewritten_subheadline: str
    rewritten_cta: str
    friction_points: List[str]
    ab_test_ideas: List[AbTestIdea]