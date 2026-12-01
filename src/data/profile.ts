export const profile = {
  name: "Julien Fayolle",
  role: "Applied AI & MLOps Engineer",
  headline: "Production RAG systems, distributed LLM infrastructure, and measurable business impact.",
  subheadline:
    "Final-year engineering student at École Centrale de Lille (AI & Digital Health). I build evaluated, containerized AI systems designed for operational reliability—bridging technical feasibility and business ROI.",
  availability: "Seeking 6-month End-of-Studies Internship · Starting April 2027 · Paris or Marseille",
  email: "julien.fayolle@centrale.centralelille.fr",
  github: "https://github.com/julienfyll",
  linkedin: "https://www.linkedin.com/in/julien-fayolle-273659297/",
  resumePath: "/resume/Julien_Fayolle_Resume_EN.pdf",
  heroMetrics: [
    {
      value: "86%",
      label: "Production RAG Precision",
      detail: "Blind expert evaluation · 200 tickets/day (BrioHR)",
    },
    {
      value: "35 tok/s",
      label: "Self-Hosted k3s GPU Serving",
      detail: "ROCm + AI Gateway Circuit Breaker · 0.5W idle",
    },
    {
      value: "-23.3%",
      label: "Financial Forecast Error (€)",
      detail: "Cold-start GBDT aligned on revenue vs volume",
    },
    {
      value: "8",
      label: "Shipped Systems & Sprints",
      detail: "Production Ops, MLOps, Clinical R&D & ML",
    },
  ],
  coreStack: [
    {
      category: "Generative AI & RAG",
      items: [
        "RAG from scratch",
        "pgvector",
        "Qdrant",
        "ChromaDB",
        "BGE-M3",
        "Docling",
        "Pydantic v2 / Instructor",
        "RAGAS & Golden Datasets",
      ],
    },
    {
      category: "MLOps & Distributed Systems",
      items: [
        "Docker (Multi-stage)",
        "Kubernetes (k3s)",
        "GitHub Actions / GHCR",
        "Keel CD",
        "FastAPI",
        "Prometheus & Grafana",
        "AMD ROCm / CUDA",
        "Tailscale",
      ],
    },
    {
      category: "Machine Learning & Deep Learning",
      items: [
        "PyTorch",
        "Transformers (SwinUNETR)",
        "3D Medical Vision",
        "LightGBM / GBDT",
        "Scikit-learn",
        "TF-IDF / SVD",
      ],
    },
    {
      category: "Engineering & Orchestration",
      items: [
        "Python (uv, pytest)",
        "TypeScript / Next.js",
        "SQL / PostgreSQL",
        "n8n",
        "REST APIs & Webhooks",
        "Linux / Bash",
      ],
    },
  ],
  education: [
    {
      institution: "École Centrale de Lille",
      degree: "Master of Engineering (Diplôme d'Ingénieur) — AI & Digital Health (IASN)",
      period: "2023 – 2027",
      location: "Lille, France",
      highlights: "Generative AI, Machine Learning, Probabilistic Modeling, Digital Health.",
    },
    {
      institution: "Centrale Digital Lab",
      degree: "Post-Graduate Applied AI Program (Gap Year)",
      period: "2025 – 2026",
      location: "Lille, France",
      highlights: "Three 7-week industry engineering sprints (Enedis, Cofidis, CHU de Lille) + 6-month internship in Malaysia.",
    },
    {
      institution: "Lycée Hoche",
      degree: "CPGE — MP2I / PSI* (Intensive Mathematics, Physics & Computer Science)",
      period: "2021 – 2023",
      location: "Versailles, France",
      highlights: "Two-year intensive preparation for French Grandes Écoles competitive exams.",
    },
  ],
  beyondCode: [
    {
      title: "Student Union Logistics (BDE Centrale Lille)",
      metric: "€135k budget · 1,000+ students",
      description: "Vice-Head of Logistics (2024–2025): vendor negotiations, event operations, and budget execution.",
    },
    {
      title: "Competitive Football (Goalkeeper)",
      metric: "17 years · Regional level",
      description: "High-pressure decision-making, defensive coordination, and resilience.",
    },
    {
      title: "Volunteer Tutoring",
      metric: "Weekly since 2021",
      description: "Weekly science and French tutoring for two Ukrainian refugee students.",
    },
  ],
} as const;
