from pydantic import BaseModel, Field
from typing import List


class ProgrammaticSeoRequest(BaseModel):
    product_name: str = Field(..., example="Nuralyf Hub")
    page_pattern: str = Field(
        ...,
        example="AI {Tool_Category} untuk {Industry} di {City}",
    )
    sample_data: str = Field(
        ...,
        example="Tool_Category: Design Studio, Copywriting, SEO Audit | Industry: UMKM, Agensi, Startup | City: Jakarta, Surabaya, Bandung",
    )


class SamplePageOutput(BaseModel):
    url_slug: str
    title_tag: str
    h1_heading: str
    meta_description: str


class ProgrammaticSeoResponse(BaseModel):
    product_name: str
    page_pattern: str
    url_structure: str
    estimated_pages: int
    summary: str
    required_variables: List[str]
    template_sections: List[str]
    sample_pages: List[SamplePageOutput]
    anti_thin_content_tips: List[str]