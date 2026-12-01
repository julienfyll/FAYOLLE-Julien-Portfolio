export type ProjectTier = "flagship" | "applied" | "fullstack";

export type DiagramId =
  | "briohr"
  | "mlops-server"
  | "cristal-clinical"
  | "decathlon"
  | "chu-mri"
  | "cofidis"
  | "enedis"
  | "geohub";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  tier: ProjectTier;
  status: "Production" | "In Progress · R&D" | "Shipped" | "Open Source";
  access: "NDA · Case Study" | "Public Repo";
  githubUrl?: string;
  summary: string;
  tagline: string;
  diagramId: DiagramId;
  metrics: ProjectMetric[];
  stack: string[];
  context: {
    problem: string;
    constraints: string[];
  };
  architecture: {
    overview: string;
    components: { name: string; role: string }[];
  };
  tradeoffs: {
    title: string;
    decision: string;
    rationale: string;
  }[];
  evaluation: {
    methodology: string;
    results: string[];
  };
  impact: {
    headline: string;
    points: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "briohr-production-rag",
    title: "Production Customer Support RAG & Hybrid Routing",
    organization: "BrioHR",
    period: "Mar – Aug 2026 (6 months)",
    location: "Kuala Lumpur, Malaysia",
    tier: "flagship",
    status: "Production",
    access: "NDA · Case Study",
    summary:
      "End-to-end production RAG assistant and middleware routing ~200 daily support tickets across HubSpot and a custom web widget, evaluated blindly at 86% precision in Shadowing mode.",
    tagline: "Human-in-the-loop production AI with deliberate 60/40 escalation governance.",
    diagramId: "briohr",
    metrics: [
      { value: "200/day", label: "Daily Tickets Handled" },
      { value: "86%", label: "Expert-Verified Precision" },
      { value: "60 / 40", label: "AI vs. Human Routing" },
      { value: "50 Qs", label: "Real-World Golden Set" },
    ],
    stack: [
      "pgvector",
      "gpt-5.4-mini",
      "text-embedding-3-small",
      "n8n",
      "HubSpot API",
      "JavaScript / PHP",
      "HTTP Webhooks",
    ],
    context: {
      problem:
        "Support teams handled ~200 daily HR SaaS inquiries ranging from repetitive configuration questions to high-stakes payroll and compliance edge cases. Automating blindly risked eroding customer trust; keeping everything manual bottlenecked scaling.",
      constraints: [
        "Integrate seamlessly into the existing customer portal via a lightweight JS/PHP widget with HTTP session persistence.",
        "Enforce strict API security across webhooks and HubSpot CRM flows using signed HTTP headers.",
        "Prove answer quality on real customer tickets before exposing responses directly to end users.",
      ],
    },
    architecture: {
      overview:
        "A decoupled RAG and orchestration layer: the custom JS/PHP web widget maintains session state and calls a secured n8n middleware pipeline. An intermediate LLM classifier evaluates intent and risk before routing either to the pgvector-backed RAG generator or straight to human agents in HubSpot.",
      components: [
        {
          name: "Custom Web Widget (JS / PHP)",
          role: "Embedded client interface with HTTP session persistence and signed webhook dispatch.",
        },
        {
          name: "n8n Middleware & LLM Classifier",
          role: "Orchestrates payload validation, HTTP signature verification, and 60/40 intent-based routing.",
        },
        {
          name: "Cloud Vector Store (pgvector)",
          role: "Stores embedded HR product documentation indexed with text-embedding-3-small.",
        },
        {
          name: "Generation & CRM Escalation",
          role: "gpt-5.4-mini synthesizes grounded answers; complex or sensitive tickets escalate via HubSpot API with full context.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "60/40 Hybrid Split Over Full Automation",
        decision: "Deliberately capped automated resolution at ~60% of inbound flows, escalating 40% to human support agents.",
        rationale:
          "Following architectural reviews with the CTO, we prioritized customer trust and human accountability over maximizing deflection. High-ambiguity or sensitive HR tickets go directly to agents rather than forcing the bot to guess.",
      },
      {
        title: "pgvector + n8n Middleware Over Heavy Custom Microservices",
        decision: "Built orchestration on n8n with PostgreSQL/pgvector instead of a bespoke distributed queue.",
        rationale:
          "Maximized delivery speed, auditability for operations teams, and maintainability for a lean engineering team after the internship handover.",
      },
      {
        title: "Shadowing Deployment Before Live Rollout",
        decision: "Ran the assistant in silent Shadowing mode against live traffic prior to customer-facing activation.",
        rationale:
          "Eliminated 'vibe checking' and built executive confidence by benchmarking AI drafts directly against expert human answers.",
      },
    ],
    evaluation: {
      methodology:
        "Constructed a 50-question golden dataset sampled from real production support tickets. During Shadowing mode, each generated answer was paired with the actual human agent's response and scored by a senior support expert for factual accuracy, completeness, and tone.",
      results: [
        "86% precision validated by domain experts on real customer inquiries.",
        "Zero silent escalations: failed webhook signatures or low-confidence classifications default cleanly to HubSpot.",
        "Clear failure taxonomy enabled targeted knowledge-base updates rather than prompt guesswork.",
      ],
    },
    impact: {
      headline: "Production-grade AI operations adopted by both Engineering and Support leadership.",
      points: [
        "Operationalized end-to-end across ~200 daily tickets with a sustainable 60/40 human-in-the-loop operating model.",
        "Secured inter-service API traffic via HTTP header signatures and deterministic webhook fallbacks.",
        "Delivered a repeatable evaluation protocol (Shadowing + expert golden set) for ongoing model and knowledge updates.",
      ],
    },
  },
  {
    slug: "mlops-distributed-llm-server",
    title: "Distributed MLOps LLM Inference Server & AI Gateway",
    organization: "Personal Systems Project",
    period: "2026",
    location: "Lille, France",
    tier: "flagship",
    status: "Open Source",
    access: "Public Repo",
    githubUrl: "https://github.com/julienfyll/mlops-server",
    summary:
      "Self-hosted distributed LLM serving platform spanning a MacBook Air M5 control plane and an Ubuntu AMD RX 6800 (16GB VRAM) GPU node—featuring k3s, ROCm containers, GitOps CD (Keel), AI Gateway Circuit Breaker, Prometheus/Grafana, and automated evals.",
    tagline: "Zero-ROCm-on-host GPU orchestration with circuit-breaking gateway and 0.5W idle power.",
    diagramId: "mlops-server",
    metrics: [
      { value: "35 tok/s", label: "AMD RX 6800 Serving" },
      { value: "369 MB", label: "Multi-Stage CPU Image" },
      { value: "4 sec", label: "Pod Self-Healing Boot" },
      { value: "0.5 W", label: "Idle Power (WoL)" },
    ],
    stack: [
      "FastAPI",
      "PyTorch (ROCm / MPS)",
      "Docker Multi-Stage",
      "Kubernetes (k3s)",
      "GitHub Actions / GHCR",
      "Keel CD",
      "Prometheus & Grafana",
      "Tailscale",
    ],
    context: {
      problem:
        "Deploying open-source LLMs reliably on consumer/on-premise AMD hardware involves fragile host ROCm drivers, single-GPU Kubernetes scheduling deadlocks, noisy cold starts, and lack of fault isolation when upstream inference slows down.",
      constraints: [
        "Keep the Ubuntu host OS completely clean ('Zero ROCm on host'): only the standard Linux amdgpu kernel driver.",
        "Share a single 16GB VRAM GPU cleanly on a hybrid workstation (0 replicas by default; on-demand VRAM allocation).",
        "Provide encrypted remote access and power control from anywhere without exposing router ports.",
      ],
    },
    architecture: {
      overview:
        "A two-node distributed architecture separating the development/control plane (Mac M5) from the compute plane (Ubuntu AMD RX 6800) over a Tailscale WireGuard mesh. GitHub Actions builds and pushes immutable CPU and ROCm 6.2 images to GHCR; Keel automatically reconciles k3s deployments. An AI Gateway fronts the GPU worker with a stateful Circuit Breaker and Prometheus telemetry.",
      components: [
        {
          name: "Inference Engine (FastAPI + PyTorch)",
          role: "Loads model weights once via ASGI lifespan, validates schemas with Pydantic v2, and auto-detects ROCm/MPS/CPU.",
        },
        {
          name: "AI Gateway & Circuit Breaker",
          role: "Async httpx streaming relay that trips after 3 consecutive upstream failures (10s recovery window) and exports Prometheus metrics.",
        },
        {
          name: "k3s + AMD GPU Device Plugin + Keel",
          role: "Exposes amd.com/gpu: 1, enforces readiness/liveness probes, mounts hostPath Hugging Face cache, and auto-updates on GHCR SHA push.",
        },
        {
          name: "Observability, Evals & Power Ops",
          role: "Prometheus/Grafana dashboards, pytest + golden_dataset.json eval harness, Tailscale zero-trust mesh, and Wake-on-LAN scripts.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "Kubernetes 'Recreate' Strategy Over Default 'RollingUpdate'",
        decision: "Replaced the default RollingUpdate with strategy: { type: Recreate } in k8s/deployment.yaml.",
        rationale:
          "On a single-GPU node, RollingUpdate spawns the new pod before terminating the old one, causing a permanent scheduling deadlock on amd.com/gpu: 1. Recreate cleanly releases VRAM first.",
      },
      {
        title: "Numeric Host GID Injection for Containerized ROCm",
        decision: "Mounted /dev/kfd and /dev/dri using dynamic host numeric GIDs (render/video) inside an isolated ROCm 6.2 container.",
        rationale:
          "Eliminates brittle host-level ROCm installations while preventing permission mismatches between container and host group names.",
      },
      {
        title: "HostPath Model Cache Persistence",
        decision: "Mounted ~/.cache/huggingface into the k3s pod via hostPath.",
        rationale:
          "Reduced pod recovery and self-healing boot time to ~4 seconds instead of re-downloading multi-gigabyte model weights on every restart.",
      },
    ],
    evaluation: {
      methodology:
        "Combined unit/integration tests (pytest covering API schemas, gateway routing, and circuit breaker state transitions) with load benchmarking (scripts/benchmark.py) and automated golden-dataset evaluations (tests/evals/golden_dataset.json).",
      results: [
        "Sustained 35 tok/s generation on AMD RX 6800 under concurrent benchmark load.",
        "Multi-stage Docker build shrank the CPU image from >1.5 GB down to 369 MB.",
        "Validated automatic pod self-healing, Keel 1-minute GitOps polling, and 0.5W remote power-down/Wake-on-LAN cycles.",
      ],
    },
    impact: {
      headline: "Reusable MLOps foundation now powering local clinical R&D workloads.",
      points: [
        "Directly capitalized into the CRIStAL/CHU medical RAG R&D infrastructure for on-premise serving.",
        "Demonstrates end-to-end production ownership: CI/CD, container optimization, k8s scheduling, observability, and fault tolerance.",
      ],
    },
  },
  {
    slug: "cristal-clinical-rag",
    title: "Clinical RAG & Verifiable Information Extraction (MIMIC-IV)",
    organization: "CRIStAL Lab (CNRS UMR 9189) & CHU de Lille",
    period: "Sept 2026 – Present",
    location: "Lille, France",
    tier: "flagship",
    status: "In Progress · R&D",
    access: "NDA · Case Study",
    summary:
      "Local, privacy-preserving medical RAG and structured clinical extraction pipeline over MIMIC-IV notes—combining Qdrant hybrid dense/sparse retrieval (BGE-M3), Pydantic v2 / Instructor FHIR-aligned schemas, and a strict scientific HEM benchmark.",
    tagline: "Zero-cloud clinical NLP engineered around verifiable evidence and formal HEM evaluation.",
    diagramId: "cristal-clinical",
    metrics: [
      { value: "100%", label: "Local / On-Premise" },
      { value: "BGE-M3", label: "Dense + Sparse Vectors" },
      { value: "100 Cases", label: "Sealed Gold Testbed" },
      { value: "HEM", label: "Hypothesis → Metric Cycle" },
    ],
    stack: [
      "MIMIC-IV",
      "Qdrant",
      "BGE-M3",
      "Docling",
      "Pydantic v2 / Instructor",
      "vLLM / Ollama",
      "RAGAS",
      "Python (uv)",
    ],
    context: {
      problem:
        "Clinical discharge summaries and hospital notes contain critical longitudinal facts buried in unstructured, noisy text with negation and uncertainty. Cloud LLMs violate hospital data sovereignty, while unconstrained local models hallucinate without verifiable source spans.",
      constraints: [
        "Strict on-premise execution (sensitive clinical corpus: MIMIC-IV, never versioned in Git).",
        "Text-First engineering mandate before extending to multimodal PDF/table parsing (Docling / TableFormer).",
        "Formal scientific rigor under Pr. Slim Hammadi: every architectural change must follow the HEM cycle (Hypothesis → Experiment → Metric → Decision).",
      ],
    },
    architecture: {
      overview:
        "A modular local pipeline built for dual-hardware execution (Linux AMD RX 6800 ROCm + MacBook Air M5 MPS). Raw clinical records pass through a mathematical quality gate with a Dead-Letter Queue (quarantine_dlq), are indexed in Qdrant with BGE-M3 dense+sparse vectors, reranked, and extracted into strict FHIR-aligned Pydantic v2 objects via local OpenAI-compatible serving (vLLM/Ollama).",
      components: [
        {
          name: "Ingestion & Quality Invariants Gate",
          role: "Text-First clinical ingestion (extending to Docling) with integrity checks routing malformed records to quarantine_dlq.",
        },
        {
          name: "Hybrid Retrieval (Qdrant + BGE-M3)",
          role: "Combines dense semantic vectors and sparse lexical signals with a BGE reranker to preserve exact medical acronyms and dosages.",
        },
        {
          name: "Typed Extraction (Instructor + Pydantic v2)",
          role: "Enforces FHIR-aligned structured outputs with source-span grounding over local open-source LLMs (Qwen 2.5 / specialized medical models).",
        },
        {
          name: "HEM Benchmark Harness",
          role: "Automated evaluation runner over a sealed 100-case annotated clinical testbed tracking Recall@k, MRR, and RAGAS faithfulness.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "Text-First Pipeline Before Multimodal Document Parsing",
        decision: "Mastered clinical linguistics, negation/assertion handling, and structured extraction on raw MIMIC-IV text prior to adding Docling/TableFormer.",
        rationale:
          "Isolates extraction errors from OCR/layout noise, preventing confounded benchmarks during early R&D iterations.",
      },
      {
        title: "Hybrid Dense+Sparse (BGE-M3) Over Pure Dense Embeddings",
        decision: "Selected BGE-M3 with Qdrant hybrid search plus cross-encoder reranking.",
        rationale:
          "Pure dense vectors frequently blur rare drug names, lab codes, and clinical abbreviations; sparse matching anchors exact terminology.",
      },
      {
        title: "Dead-Letter Queue (quarantine_dlq) for Data Invariants",
        decision: "Quarantined corrupted or truncated notes before indexing instead of silently dropping or embedding garbage.",
        rationale:
          "Protects downstream retrieval precision and gives clinical researchers full visibility into upstream data quality anomalies.",
      },
    ],
    evaluation: {
      methodology:
        "22-week roadmap structured around a 14-paper systematic state-of-the-art matrix and a sealed gold_testbed_100.json evaluation suite measuring retrieval (Recall@k, MRR), extraction schema validity, and RAGAS faithfulness.",
      results: [
        "Completed 7-chapter systematic literature review (14 foundational papers, 4 research questions).",
        "Operationalized dual-hardware workflow (RX 6800 ROCm ↔ Mac M5 via Tailscale) capitalizing on the MLOps Server project.",
        "Currently executing Phase 1–2 pipeline implementation and baseline benchmarking (Q4 2026 – Q1 2027).",
      ],
    },
    impact: {
      headline: "Bridging academic clinical NLP rigor with production MLOps discipline.",
      points: [
        "Designed from day one for hospital data sovereignty (100% local serving, zero external API leakage).",
        "Eliminates subjective 'vibe checking' via a reproducible HEM experimental protocol aimed at a workshop publication.",
      ],
    },
  },
  {
    slug: "decathlon-cold-start-forecasting",
    title: "Cold-Start Retail Demand Forecasting & Revenue Loss Alignment",
    organization: "Centrale Lille × Decathlon (IASN Challenge)",
    period: "2026",
    location: "Lille, France",
    tier: "applied",
    status: "Shipped",
    access: "NDA · Case Study",
    summary:
      "Annual sales forecasting for brand-new sporting goods with zero sales history (46.4% cold-start catalog). Engineered a Sales-Per-Store invariant, cold-start feature transfer (-2,208 RMSE), and revenue-aligned training cutting financial error by 23.3%.",
    tagline: "Turning a symmetric Kaggle RMSE problem into a €-aligned supply chain decision tool.",
    diagramId: "decathlon",
    metrics: [
      { value: "-23.3%", label: "Financial Error (€ RMSE)" },
      { value: "-30.4%", label: "Error on >€200 Gear" },
      { value: "-2,208", label: "Cold-Start RMSE Drop" },
      { value: "46.4%", label: "Cold-Start SKUs" },
    ],
    stack: [
      "Python",
      "LightGBM / GBDT",
      "TF-IDF + SVD",
      "Hierarchical Aggregation",
      "Custom Business Loss",
      "Scikit-learn",
    ],
    context: {
      problem:
        "Nearly half (46.4%, 3,530 SKUs) of Decathlon's test catalog consists of brand-new products with zero historical sales—making classical time-series models (ARIMA, Prophet) unusable. Meanwhile, sales follow an extreme Pareto curve (20% of SKUs drive 78% of volume; mean is 5.4× median).",
      constraints: [
        "Factory and raw-material commitments happen months before launch, creating asymmetric retail risk (stockout loses margin & customer vs. moderate overstock).",
        "Standard competition RMSE optimizes unit volume, overweighting €5–€8 consumables while under-penalizing €200+ bikes and heavy equipment.",
      ],
    },
    architecture: {
      overview:
        "A domain-grounded GBDT superblend built around a physical normalization invariant (Sales Per Store = Annual Volume / Store Count) so the model learns intrinsic product velocity independent of store roll-out size. Three transfer layers lift cold-start SKUs, followed by a 50/50 Global/Specialist blend on flagship Range-100 products.",
      components: [
        {
          name: "Physical Invariant: Sales Per Store (SPS)",
          role: "Decouples distribution footprint from product demand velocity across 12 Sport Universes → ~85 Families → 169 Product Natures.",
        },
        {
          name: "Cold-Start Transfer Triptych",
          role: "Combines local hierarchical fallback (-1,358 pts), contiguous color-variant Sibling SKUs ±1/±2 (-708 pts), and TF-IDF + 16-dim SVD semantic labels (-142 pts).",
        },
        {
          name: "50/50 Global + Range-100 Specialist Blend",
          role: "Range-100 best-sellers represent 16% of the catalog but 59% of squared error; blending fixes high-volume bias without specialist variance blowup.",
        },
        {
          name: "Revenue-Aligned Target & S+4 Warm Handoff",
          role: "Aligns training loss on financial value (€) and defines an operational handoff to dynamic warm-start replenishment after 4 weeks of POS tickets.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "50/50 Blend Over Pure Range-100 Specialist",
        decision: "Blended 50% Global model (92k rows) with 50% Range-100 Specialist instead of training a standalone specialist.",
        rationale:
          "A pure specialist discards 84% of training data, causing variance to explode on niche sports (+720 RMSE degradation). The 50/50 blend achieved -227 RMSE below the global baseline.",
      },
      {
        title: "Optimizing Revenue (€) Over Pure Unit Volume (Kaggle RMSE)",
        decision: "Demonstrated a business-aligned revenue model alongside the competition unit-volume submission.",
        rationale:
          "Accepting a +2.1% unit RMSE trade-off slashed financial RMSE by 23.3% (€218k → €168k per SKU, saving ~€50.9k/SKU on average) and by 30.4% on >€200 premium equipment.",
      },
    ],
    evaluation: {
      methodology:
        "Temporal validation split (2022 holdout) with progressive ablation testing across each cold-start feature family, Range-100 error decomposition, and dual evaluation in both unit RMSE and financial € RMSE by price tier.",
      results: [
        "Cold-start RMSE reduced from 11,080.8 (naive baseline) to 8,873.0 (-2,208 pts) via progressive transfer ablation.",
        "Range-100 RMSE improved to 22,007.44 (-227 pts vs. global, -947 pts vs. pure specialist).",
        "Financial error on >€200 gear cut by -30.4%, avoiding €379k average error per high-value SKU.",
      ],
    },
    impact: {
      headline: "Bridged competitive ML modeling with executive supply-chain economics.",
      points: [
        "Reframed the model's operational role: cold-start sizes initial factory orders, then hands off to real SPS tracking at Week +4.",
        "Quantified the exact financial cost of symmetric competition metrics vs. asymmetric retail margin protection.",
      ],
    },
  },
  {
    slug: "chu-lille-3d-mri-segmentation",
    title: "3D Brain Lesion MRI Segmentation (SwinUNETR)",
    organization: "CHU de Lille — Neuroradiology (Centrale Digital Lab)",
    period: "Jan – Feb 2026 (7 weeks)",
    location: "Lille, France",
    tier: "applied",
    status: "Shipped",
    access: "Public Repo",
    githubUrl: "https://github.com/julienfyll/CHU-IRM-Foundation-Model",
    summary:
      "3D volumetric ischemic stroke lesion segmentation using SwinUNETR Transformers in PyTorch with a custom MRI preprocessing pipeline—validated at 0.76 Dice on ISLES2022 and rigorously audited at 0.61 Dice on real clinical hospital scans.",
    tagline: "3D medical vision with honest clinical domain-shift validation.",
    diagramId: "chu-mri",
    metrics: [
      { value: "0.76", label: "Dice Score (ISLES2022)" },
      { value: "0.61", label: "Dice (Real Clinical Data)" },
      { value: "3D", label: "Volumetric Transformer" },
      { value: "7 wks", label: "3-Engineer Sprint" },
    ],
    stack: [
      "PyTorch",
      "SwinUNETR",
      "3D Computer Vision",
      "Medical Imaging (NIfTI)",
      "Python",
      "Jupyter",
    ],
    context: {
      problem:
        "Manual delineation of ischemic cerebral lesions on 3D MRI scans is time-consuming and subject to inter-observer variability for neuroradiologists. Academic benchmarks often overstate real-world clinical performance due to curated scan homogeneity.",
      constraints: [
        "7-week engineering sprint in a 3-person team with strict clinical data governance.",
        "Heavy 3D volumetric memory footprint requiring patch-based training and careful intensity normalization.",
        "Required transparent validation on both public benchmark data (ISLES2022) and uncurated hospital MRI scans.",
      ],
    },
    architecture: {
      overview:
        "A PyTorch 3D segmentation pipeline built around SwinUNETR (hierarchical shifted-window 3D Vision Transformer encoder paired with a U-Net-style CNN decoder). Raw multi-modal MRI volumes undergo spatial resampling, skull/intensity normalization, and 3D patch extraction before volumetric inference.",
      components: [
        {
          name: "3D MRI Preprocessing Pipeline",
          role: "Harmonizes voxel spacing, normalizes intensity distributions, and extracts 3D volumetric patches.",
        },
        {
          name: "SwinUNETR Backbone (PyTorch)",
          role: "Captures long-range 3D anatomical context via shifted-window self-attention while preserving fine lesion boundaries via skip connections.",
        },
        {
          name: "Dual-Cohort Validation Suite",
          role: "Evaluates volumetric Dice similarity separately on ISLES2022 benchmark volumes and real CHU de Lille clinical scans.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "SwinUNETR Over Pure 2D Slice-by-Slice CNNs",
        decision: "Trained a native 3D volumetric Transformer architecture despite higher VRAM constraints.",
        rationale:
          "Ischemic lesions span irregular 3D vascular territories; 2D slice models lose inter-slice continuity and produce jagged volumetric predictions.",
      },
      {
        title: "Reporting the 0.76 → 0.61 Clinical Domain-Shift Gap Transparently",
        decision: "Highlighted both the public benchmark score (0.76) and the real clinical hospital score (0.61).",
        rationale:
          "Real hospital scans exhibit scanner heterogeneity, motion artifacts, and varied acquisition protocols. Surfacing this gap is critical for safe clinical decision support.",
      },
    ],
    evaluation: {
      methodology:
        "Volumetric Dice coefficient evaluation across held-out ISLES2022 benchmark cases and an external validation cohort of real clinical MRI scans from CHU de Lille.",
      results: [
        "Achieved 0.76 Dice score on the ISLES2022 ischemic stroke benchmark.",
        "Measured 0.61 Dice score on uncurated clinical data, quantifying domain shift for neuroradiology stakeholders.",
      ],
    },
    impact: {
      headline: "Rapid acculturation to 3D medical imaging and honest clinical risk assessment.",
      points: [
        "Delivered an end-to-end PyTorch 3D segmentation workflow in 7 weeks for the neuroradiology service.",
        "Established clear pre-deployment requirements (scanner normalization and clinical fine-tuning) to close the domain-shift gap.",
      ],
    },
  },
  {
    slug: "cofidis-carbon-rag-mlops",
    title: "Containerized Carbon-Footprint RAG Platform (MLOps)",
    organization: "Cofidis — Ecological Transition & CSR (Centrale Digital Lab)",
    period: "Nov – Dec 2025 (7 weeks)",
    location: "Lille, France",
    tier: "applied",
    status: "Shipped",
    access: "NDA · Case Study",
    summary:
      "Turnkey, fully containerized Docker Compose microservices platform enabling CSR teams to visualize corporate carbon-footprint data and query internal sustainability documentation via a local CUDA-accelerated RAG assistant.",
    tagline: "Multi-container MLOps delivery for corporate carbon-footprint analytics and CSR advisory.",
    diagramId: "cofidis",
    metrics: [
      { value: "7", label: "Docker Microservices" },
      { value: "100%", label: "Local CUDA LLM" },
      { value: "Turnkey", label: "Single-Command Deploy" },
      { value: "7 wks", label: "4-Engineer Sprint" },
    ],
    stack: [
      "Docker Compose",
      "PostgreSQL",
      "ChromaDB",
      "llama.cpp (CUDA)",
      "Node.js / Express",
      "React / Vite",
      "Python ETL & RAG",
    ],
    context: {
      problem:
        "Corporate sustainability and CSR teams needed a unified, self-hosted platform to explore structured carbon-footprint inventories alongside an AI assistant capable of advising on emission-reduction levers grounded in internal environmental documentation.",
      constraints: [
        "Deliver a turnkey, reproducible deployment runnable via docker-compose up without external cloud LLM dependencies.",
        "Isolate database, ETL migration, predictive simulation, vector store, and web layers across segmented Docker networks.",
        "7-week sprint in a 4-person engineering team.",
      ],
    },
    architecture: {
      overview:
        "A 7-service Docker Compose architecture segmented into backend-net, data-net, and service-net. A React/Vite dashboard communicates with a Node.js/Express API gateway, which federates PostgreSQL carbon inventories (populated via a dedicated Python ETL migration container), a Python predictive simulation service, and a Python RAG service backed by persistent ChromaDB and a CUDA-accelerated llama.cpp server.",
      components: [
        {
          name: "Frontend & API Gateway (React/Vite + Express)",
          role: "Carbon-footprint visualization dashboard and unified REST gateway routing requests to DB, RAG, and simulation services.",
        },
        {
          name: "Data & ETL Layer (PostgreSQL + Migration Container)",
          role: "Relational storage for emissions and reference tables, updated cleanly from Excel inventories via a dedicated ETL container.",
        },
        {
          name: "Local AI Stack (Python RAG + ChromaDB + llama.cpp)",
          role: "Self-hosted document retrieval and CUDA-accelerated local LLM inference isolated on service-net.",
        },
        {
          name: "Predictive Simulation Service (Python)",
          role: "Dedicated microservice computing carbon trajectory scenarios independently from the RAG workflow.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "Segmented Microservices Over Monolithic Notebook/Streamlit App",
        decision: "Separated PostgreSQL, ETL migration, Express API, React UI, ChromaDB, llama.cpp, and Python RAG into dedicated containers.",
        rationale:
          "Enables independent scaling, clean network isolation (data-net vs. service-net), and zero-friction handover to internal IT teams.",
      },
      {
        title: "Self-Hosted llama.cpp Server Over Cloud APIs",
        decision: "Deployed the official ghcr.io/ggerganov/llama.cpp:server-cuda image with GPU reservation inside Docker Compose.",
        rationale:
          "Keeps internal CSR/carbon documentation strictly on-premise with predictable infrastructure costs.",
      },
    ],
    evaluation: {
      methodology:
        "End-to-end integration testing across containerized networks, reproducible cold-start deployment checks via docker-compose up --build, and RAG retrieval validation over internal environmental corpora.",
      results: [
        "Turnkey multi-container delivery running deterministically from a single .env configuration.",
        "Clean separation between structured carbon analytics (PostgreSQL + ETL) and unstructured advisory (RAG + ChromaDB).",
      ],
    },
    impact: {
      headline: "Production-ready MLOps handover for corporate ecological transition.",
      points: [
        "Delivered an operational carbon-footprint dashboard and local sustainability RAG assistant in 7 weeks.",
        "Demonstrated full-stack MLOps execution: Docker networking, GPU containerization, ETL automation, and web integration.",
      ],
    },
  },
  {
    slug: "enedis-pure-python-rag",
    title: "Pure-Python Modular Local RAG Engine (From Scratch)",
    organization: "Enedis — HR Knowledge Search (Centrale Digital Lab)",
    period: "Sept – Oct 2025 (7 weeks)",
    location: "Lille, France",
    tier: "applied",
    status: "Shipped",
    access: "Public Repo",
    githubUrl: "https://github.com/julienfyll/ChatBot-RAG",
    summary:
      "Modular local RAG engine engineered from scratch in pure Python (no LangChain/LlamaIndex abstraction) for HR semantic search—combining Tesseract/LibreOffice document ingestion, ChromaDB, multilingual embeddings, hybrid semantic+lexical reranking, and local Llama-3.1-8B inference.",
    tagline: "Zero-framework Python RAG built for full transparency, control, and benchmarkability.",
    diagramId: "enedis",
    metrics: [
      { value: "0", label: "RAG Frameworks Used" },
      { value: "8B Local", label: "Llama-3.1 GGUF LLM" },
      { value: "Hybrid", label: "Semantic + Lexical Rerank" },
      { value: "7 wks", label: "3-Engineer Sprint" },
    ],
    stack: [
      "Pure Python",
      "NumPy",
      "ChromaDB",
      "Llama-3.1-8B-Instruct (GGUF)",
      "Sentence-Transformers",
      "Tesseract OCR",
      "Jinja2",
      "Docker",
    ],
    context: {
      problem:
        "HR teams needed fast, private semantic search across heterogeneous internal documents (PDFs, scanned forms, Office files). Heavy orchestration frameworks hide chunking, prompt assembly, and retrieval scoring behind opaque abstractions.",
      constraints: [
        "Build every core stage (document extraction, chunking, embedding, retrieval, reranking, prompting) transparently in pure Python.",
        "Run 100% locally with quantized open-source LLMs and multilingual French/English embeddings.",
        "Support systematic comparison across embedding models and collection configurations.",
      ],
    },
    architecture: {
      overview:
        "A clean, decoupled Python package (src/rag/) with single-responsibility modules: document_processor & ocr_processor extract and cache raw files, vectorizor computes multilingual embeddings into chroma_storage, retrieval + rerank fuse dense cosine similarity with lexical heuristics, and llm formats grounded Jinja2 prompts for a local OpenAI-compatible Llama-3.1-8B server.",
      components: [
        {
          name: "Document & OCR Processor",
          role: "Converts Office/PDF/scanned files via LibreOffice and Tesseract with disk-level text caching (processed_texts/).",
        },
        {
          name: "Chunking & Multilingual Vectorizer",
          role: "Configurable sliding-window chunking (1000 chars / 200 overlap) with paraphrase-multilingual-mpnet-base-v2 into ChromaDB.",
        },
        {
          name: "Hybrid Retrieval & Reranker",
          role: "Combines semantic vector distance with heuristic lexical scoring to boost exact HR policy terminology.",
        },
        {
          name: "Jinja2 Prompting & Local LLM Client",
          role: "Explicit prompt templates (rag_template.j2) calling Meta-Llama-3.1-8B-Instruct-Q4_K_M locally.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "Pure Python Modules Over LangChain / LlamaIndex",
        decision: "Implemented Rag, Retrieval, Rerank, Vectorizor, and LLM classes directly in Python + NumPy + Jinja2.",
        rationale:
          "Eliminated dependency churn and black-box prompt wrapping, making every retrieval score and failure mode directly inspectable and debuggable.",
      },
      {
        title: "Hybrid Semantic + Lexical Reranking",
        decision: "Added a lightweight lexical heuristic reranking pass on top of ChromaDB dense results.",
        rationale:
          "Improved precision on exact French HR acronyms and administrative codes where dense embeddings alone lose specificity.",
      },
    ],
    evaluation: {
      methodology:
        "Built a dedicated multi-collection benchmark suite comparing embedding models (MPNet, MiniLM, Qwen) on retrieval relevance and end-to-end query latency.",
      results: [
        "Delivered a fully modular, containerized pure-Python RAG engine with automated setup scripts.",
        "Enabled side-by-side quantitative comparison of chunk sizes and embedding backbones on internal HR queries.",
      ],
    },
    impact: {
      headline: "Deep first-principles mastery of RAG internals before moving to production scale.",
      points: [
        "Proved ability to engineer retrieval engines from scratch rather than gluing high-level wrappers.",
        "Directly informed the architecture of subsequent production RAG systems (Cofidis, BrioHR, CRIStAL).",
      ],
    },
  },
  {
    slug: "geohub-geography-arcade",
    title: "GeoHub — WebGL Geography Game Arcade",
    organization: "Personal Full-Stack Project",
    period: "2026",
    location: "Lille, France",
    tier: "fullstack",
    status: "Open Source",
    access: "Public Repo",
    githubUrl: "https://github.com/julienfyll/geohub",
    summary:
      "Modular geography mini-game arcade built with Next.js 15, MapLibre GL JS (60 FPS vector WebGL), a 30,000+ city embedded SQLite database built via a Python uv ETL pipeline, Haversine geodesic math, and server-side anti-cheat validation.",
    tagline: "Full-stack product engineering: 60 FPS vector maps, geodesic math, and zero-leak anti-cheat.",
    diagramId: "geohub",
    metrics: [
      { value: "30k+", label: "Cities in SQLite ETL" },
      { value: "60 FPS", label: "MapLibre WebGL Maps" },
      { value: "100%", label: "Server-Side Anti-Cheat" },
      { value: "2", label: "Original Game Engines" },
    ],
    stack: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "MapLibre GL JS",
      "SQLite (node:sqlite)",
      "Python ETL (uv)",
      "Tailwind CSS",
    ],
    context: {
      problem:
        "Most browser geography games expose answer payloads in client-side JSON bundles, suffer from sluggish SVG map re-renders, and break geodesic rings across the Pacific antimeridian.",
      constraints: [
        "Zero-cheat architecture: target populations and exact answers must never leak into the DOM or autocomplete network payloads.",
        "Smooth 60 FPS label-free vector cartography across France, Europe, and World scales.",
      ],
    },
    architecture: {
      overview:
        "A Next.js 15 App Router platform backed by an embedded indexed SQLite database (30,000+ curated cities generated by a Python uv ETL pipeline). MapLibre GL JS renders Dark Matter No-Labels vector tiles on WebGL Canvas while Server Actions handle geodesic Haversine scoring and anti-cheat validation.",
      components: [
        {
          name: "Python ETL & Indexed SQLite",
          role: "Cleans and indexes 30k+ global cities and heritage landmarks into a zero-latency embedded node:sqlite database.",
        },
        {
          name: "MapLibre GL JS WebGL Renderer",
          role: "Renders continuous spherical polygons (antimeridian-safe) and blind label-free maps at 60 FPS.",
        },
        {
          name: "Server-Side Validation & Scoring",
          role: "Computes Haversine distances, ring rankings (GeoRings), and exponential accuracy curves (Blind Point) strictly on the server.",
        },
      ],
    },
    tradeoffs: [
      {
        title: "Embedded node:sqlite Over External Cloud Database",
        decision: "Shipped a pre-built, read-optimized SQLite database directly with the Next.js deployment.",
        rationale:
          "Eliminates network round-trips for autocomplete and ring-ranking queries, achieving sub-millisecond reads at zero database hosting cost.",
      },
      {
        title: "Strict Server-Side Answer Isolation",
        decision: "Stripped population and target coordinate fields from all client autocomplete responses.",
        rationale:
          "Prevents trivial DevTools inspection while keeping instant client UX.",
      },
    ],
    evaluation: {
      methodology:
        "Verified geodesic accuracy across antimeridian edge cases, audited network payloads for zero answer leakage, and tested 60 FPS rendering on desktop and mobile viewports.",
      results: [
        "Shipped two complete game modes (GeoRings multi-scale & Blind Point with 3 themed packs + Wordle-style sharing).",
        "One-click Vercel deployment with native Node 22+ SQLite support.",
      ],
    },
    impact: {
      headline: "Demonstrates end-to-end product craftsmanship beyond ML notebooks.",
      points: [
        "Proves strong full-stack TypeScript/React/Next.js and data-engineering fundamentals useful for shipping real AI products.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByTier(tier: ProjectTier): Project[] {
  return projects.filter((p) => p.tier === tier);
}
