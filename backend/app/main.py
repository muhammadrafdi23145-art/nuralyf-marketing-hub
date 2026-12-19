from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas.seo_audit import SeoAuditRequest, SeoAuditResponse
from app.agents.seo_audit_agent import run_seo_audit
from app.schemas.programmatic_seo import (
    ProgrammaticSeoRequest,
    ProgrammaticSeoResponse,
)
from app.agents.programmatic_seo_agent import run_programmatic_seo
from app.schemas.ai_seo import AiSeoRequest, AiSeoResponse
from app.agents.ai_seo_agent import run_ai_seo
from app.schemas.cro import CroRequest, CroResponse
from app.agents.cro_agent import run_cro
from app.schemas.ad_creative import AdCreativeRequest, AdCreativeResponse
from app.agents.ad_creative_agent import run_ad_creative
from app.schemas.mktg_psychology import (
    MktgPsychologyRequest,
    MktgPsychologyResponse,
)
from app.agents.mktg_psychology_agent import run_mktg_psychology

app = FastAPI(title="Nuralyf Marketing Hub API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "Nuralyf Marketing Hub API"}

@app.post("/api/v1/seo-audit/analyze", response_model=SeoAuditResponse)
def seo_audit_analyze(payload: SeoAuditRequest):
    return run_seo_audit(payload)

@app.post("/api/v1/programmatic-seo/generate", response_model=ProgrammaticSeoResponse)
def programmatic_seo_generate(payload: ProgrammaticSeoRequest):
    return run_programmatic_seo(payload)

@app.post("/api/v1/ai-seo/optimize", response_model=AiSeoResponse)
def ai_seo_optimize(payload: AiSeoRequest):
    return run_ai_seo(payload)

@app.post("/api/v1/cro/analyze", response_model=CroResponse)
def cro_analyze(payload: CroRequest):
    return run_cro(payload)

@app.post("/api/v1/ad-creative/generate", response_model=AdCreativeResponse)
def ad_creative_generate(payload: AdCreativeRequest):
    return run_ad_creative(payload)

@app.post("/api/v1/mktg-psychology/generate", response_model=MktgPsychologyResponse)
def mktg_psychology_generate(payload: MktgPsychologyRequest):
    return run_mktg_psychology(payload)