# 📣 Nuralyf Group — Marketing Hub

> **Copy, SEO and ads that convert. — Your growth engine.**  
> Platform optimasi pertumbuhan dan *marketing* *full-stack* berbasis arsitektur **Vercel Multi-Service (Next.js + FastAPI)** dan **Gemini AI** untuk audit on-page SEO, arsitektur programmatic SEO, optimasi jawaban AI (GEO/AEO), audit konversi (CRO), variasi kreatif iklan, hingga pemicu psikologi pemasaran.

🌐 **Live Demo:** [https://nuralyf-marketing-hub.vercel.app/](https://nuralyf-marketing-hub.vercel.app/)

---

## ✨ Fitur Utama (6 Modul Aktif)

| Modul | Route | Fungsi Utama |
| :--- | :--- | :--- |
| **SEO Audit** | `/seo-audit` | Diagnosis on-page SEO, skor (0–100), rekomendasi Title/Meta, temuan prioritas, & *quick wins* |
| **Programmatic SEO** | `/programmatic-seo` | Arsitektur halaman massal dari data: pola URL slug, variabel dinamis, contoh output, & tips anti thin-content |
| **AI SEO** | `/ai-seo` | Optimasi GEO/AEO agar dikutip AI: skor kesiapan, *answer-first summary*, FAQ, & JSON-LD FAQPage schema |
| **CRO** | `/cro` | Audit konversi halaman & form: *rewrite* headline/CTA, *friction points*, & hipotesis A/B testing |
| **Ad Creative** | `/ad-creative` | Generator variasi iklan (*hook, headline, primary text, CTA,* arahan visual) untuk Meta, TikTok, Google, & LinkedIn Ads |
| **Mktg Psychology** | `/mktg-psychology` | Pemicu perilaku etis (*price anchoring, loss aversion, risk reversal, social proof*) beserta contoh copy |

---

## 🏗️ Arsitektur & Tech Stack

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
* **Backend:** Python, FastAPI, Pydantic
* **AI Orchestrator:** Google GenAI SDK (`gemini-3.5-flash-lite`) dengan *Structured JSON Output* & *Graceful Fallback*
* **Deployment:** Vercel Multi-Service (`vercel.json` routing `/api/(.*)` → FastAPI & `/(.*)` → Next.js)

---

## 📁 Struktur Proyek

```text
nuralyf-marketing-hub/
├── backend/
│   └── app/
│       ├── main.py
│       ├── agents/          # Logika Gemini AI untuk 6 modul
│       └── schemas/         # Validasi Pydantic request/response
├── frontend/
│   └── src/app/
│       ├── page.tsx         # Halaman utama Marketing Hub
│       ├── seo-audit/
│       ├── programmatic-seo/
│       ├── ai-seo/
│       ├── cro/
│       ├── ad-creative/
│       └── mktg-psychology/
├── requirements.txt
└── vercel.json              # Konfigurasi Vercel Multi-Service (object-based)
```

---

## 🚀 Menjalankan Secara Lokal

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r ../requirements.txt
uvicorn app.main:app --reload
```
Tambahkan file `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Tambahkan file `frontend/.env.local`:
```env
NEXT_PUBLIC_API_BASE=[http://127.0.0.1:8000](http://127.0.0.1:8000)
```

Buka **`http://localhost:3000`** di browser.

---

## 📦 Deployment (Vercel)

Proyek ini menggunakan **Vercel Multi-Service** melalui `vercel.json` berformat *object*.  
Pastikan environment variable **`GEMINI_API_KEY`** sudah ditambahkan di **Project Settings → Environment Variables** di Vercel agar seluruh modul menggunakan Gemini AI secara langsung.

---

Built for **Nuralyf Group** · Department 03 / 07 — Marketing
