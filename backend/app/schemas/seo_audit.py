from pydantic import BaseModel, Field
from typing import List


class SeoAuditRequest(BaseModel):
    page_url: str = Field(..., example="https://nuralyf.com/pricing")
    target_keyword: str = Field(..., example="AI design studio Indonesia")
    page_content: str = Field(
        ...,
        example="Halaman pricing Nuralyf Group menawarkan paket Starter, Pro, dan Enterprise untuk tim kreatif yang ingin membuat UI, desain, dan kampanye marketing lebih cepat.",
    )


class SeoAuditIssue(BaseModel):
    severity: str  # High, Medium, Low
    area: str
    issue: str
    fix: str


class SeoAuditResponse(BaseModel):
    page_url: str
    target_keyword: str
    overall_score: int
    summary: str
    recommended_title: str
    recommended_meta_description: str
    issues: List[SeoAuditIssue]
    quick_wins: List[str]