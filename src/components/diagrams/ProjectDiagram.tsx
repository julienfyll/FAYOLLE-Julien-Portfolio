import type { DiagramId } from "@/data/projects";

function SvgDefs() {
  return (
    <defs>
      <marker
        id="arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--diag-arrow)" />
      </marker>
      <marker
        id="arrow-accent"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--diag-accent)" />
      </marker>
      <marker
        id="arrow-emerald"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--diag-emerald)" />
      </marker>
      <marker
        id="arrow-amber"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--diag-amber)" />
      </marker>
    </defs>
  );
}

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tone?: "default" | "accent" | "emerald" | "amber";
}

function Node({ x, y, w, h, title, sub, tone = "default" }: NodeProps) {
  const strokeMap = {
    default: "var(--diag-border)",
    accent: "var(--diag-accent)",
    emerald: "var(--diag-emerald)",
    amber: "var(--diag-amber)",
  };
  const fillMap = {
    default: "var(--diag-node)",
    accent: "var(--diag-accent-soft)",
    emerald: "var(--diag-emerald-soft)",
    amber: "var(--diag-amber-soft)",
  };

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={fillMap[tone]}
        stroke={strokeMap[tone]}
        strokeWidth={1.3}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 6 : y + h / 2 + 4}
        textAnchor="middle"
        fill="var(--diag-text)"
        fontSize={12.5}
        fontWeight={600}
        fontFamily="var(--font-sans), system-ui, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill="var(--diag-muted)"
          fontSize={10.5}
          fontFamily="var(--font-mono), monospace"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function BrioHRDiagram() {
  return (
    <svg viewBox="0 0 860 320" className="w-full h-auto" role="img" aria-label="BrioHR Production RAG Architecture">
      <SvgDefs />
      {/* Main flow */}
      <Node x={20} y={96} w={165} h={64} title="Custom Web Widget" sub="JS / PHP · HTTP Session" />
      <line x1={185} y1={128} x2={228} y2={128} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={232} y={84} w={195} h={88} title="n8n Middleware & Router" sub="Signed Headers · LLM Classifier" tone="accent" />

      {/* 60% AI Branch */}
      <path d="M 427 108 L 485 108 L 485 62 L 516 62" fill="none" stroke="var(--diag-emerald)" strokeWidth={1.6} markerEnd="url(#arrow-emerald)" />
      <text x={456} y={76} fill="var(--diag-emerald)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">60% AI</text>

      <Node x={520} y={28} w={155} h={68} title="pgvector Retrieval" sub="text-embedding-3-small" tone="emerald" />
      <line x1={675} y1={62} x2={702} y2={62} stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />
      <Node x={706} y={28} w={134} h={68} title="gpt-5.4-mini" sub="Grounded Answer" tone="emerald" />

      {/* 40% Human Branch */}
      <path d="M 427 148 L 485 148 L 485 190 L 516 190" fill="none" stroke="var(--diag-amber)" strokeWidth={1.6} markerEnd="url(#arrow-amber)" />
      <text x={442} y={182} fill="var(--diag-amber)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">40% Human</text>

      <Node x={520} y={156} w={155} h={68} title="HubSpot CRM API" sub="Webhook + Context" tone="amber" />
      <line x1={675} y1={190} x2={702} y2={190} stroke="var(--diag-amber)" strokeWidth={1.5} markerEnd="url(#arrow-amber)" />
      <Node x={706} y={156} w={134} h={68} title="Support Agents" sub="High-Stakes Tickets" tone="amber" />

      {/* Shadowing Evaluation Bar */}
      <rect x={232} y={248} width={608} height={50} rx={10} fill="var(--diag-zone)" stroke="var(--diag-border)" strokeDasharray="5 4" />
      <text x={536} y={269} textAnchor="middle" fill="var(--diag-text)" fontSize={12} fontWeight={600} fontFamily="var(--font-sans), system-ui, sans-serif">
        Shadowing Evaluation Loop (Human-in-the-Loop)
      </text>
      <text x={536} y={287} textAnchor="middle" fill="var(--diag-muted)" fontSize={10.5} fontFamily="var(--font-mono), monospace">
        50-question real golden dataset · Blind AI vs. Expert Agent scoring · 86% verified precision (~200 tickets/day)
      </text>
      <line x1={773} y1={96} x2={773} y2={244} stroke="var(--diag-arrow)" strokeWidth={1.2} strokeDasharray="4 4" markerEnd="url(#arrow)" />
    </svg>
  );
}

function MLOpsServerDiagram() {
  return (
    <svg viewBox="0 0 860 330" className="w-full h-auto" role="img" aria-label="Distributed MLOps LLM Inference Server Architecture">
      <SvgDefs />
      {/* Control Plane */}
      <rect x={16} y={20} width={215} height={290} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={32} y={44} fill="var(--diag-muted)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">CONTROL PLANE · MAC M5</text>
      <Node x={32} y={62} w={183} h={58} title="Dev & Eval Harness" sub="uv · pytest · Golden Set" />
      <Node x={32} y={142} w={183} h={58} title="AI Gateway" sub="Circuit Breaker (3f / 10s)" tone="accent" />
      <Node x={32} y={222} w={183} h={64} title="Remote Power & Ops" sub="Tailscale · WoL (0.5W idle)" />

      {/* CI/CD */}
      <rect x={262} y={20} width={200} height={135} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={278} y={44} fill="var(--diag-muted)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">CI / CD PIPELINE</text>
      <Node x={278} y={62} w={168} h={74} title="GitHub Actions → GHCR" sub="CPU 369MB & ROCm 6.2" tone="emerald" />

      {/* Observability */}
      <rect x={262} y={175} width={200} height={135} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={278} y={199} fill="var(--diag-muted)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">OBSERVABILITY</text>
      <Node x={278} y={217} w={168} h={74} title="Prometheus + Grafana" sub="Latency · CB State · QPS" tone="amber" />

      {/* Compute Plane */}
      <rect x={494} y={20} width={350} height={290} rx={12} fill="var(--diag-zone)" stroke="var(--diag-accent)" strokeWidth={1.3} />
      <text x={510} y={44} fill="var(--diag-accent)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">COMPUTE NODE · UBUNTU + AMD RX 6800 (16GB)</text>
      <Node x={510} y={62} w={148} h={64} title="Keel GitOps CD" sub="Polls GHCR @1m" tone="emerald" />
      <Node x={676} y={62} w={152} h={64} title="k3s Orchestrator" sub="Recreate · Probes" tone="accent" />
      <Node x={510} y={150} w={318} h={68} title="Pod: mlops-server (FastAPI + PyTorch)" sub="ROCm 6.2 Container · Zero ROCm on Host · 35 tok/s" tone="accent" />
      <Node x={510} y={238} w={152} h={54} title="AMD GPU Plugin" sub="/dev/kfd · /dev/dri" />
      <Node x={676} y={238} w={152} h={54} title="HostPath Cache" sub="4s Self-Heal Boot" />

      {/* Arrows */}
      <line x1={215} y1={92} x2={274} y2={92} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />
      <line x1={446} y1={92} x2={506} y2={92} stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />
      <line x1={658} y1={94} x2={672} y2={94} stroke="var(--diag-arrow)" strokeWidth={1.4} markerEnd="url(#arrow)" />
      <path d="M 215 171 L 478 171 L 478 184 L 506 184" fill="none" stroke="var(--diag-accent)" strokeWidth={1.6} markerEnd="url(#arrow-accent)" />
      <line x1={215} y1={254} x2={274} y2={254} stroke="var(--diag-amber)" strokeWidth={1.4} markerEnd="url(#arrow-amber)" />
    </svg>
  );
}

function CristalClinicalDiagram() {
  return (
    <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="CRIStAL Clinical RAG and Verifiable Extraction Architecture">
      <SvgDefs />
      <Node x={18} y={40} w={145} h={66} title="MIMIC-IV Notes" sub="Text-First → Docling" />
      <line x1={163} y1={73} x2={196} y2={73} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={200} y={40} w={155} h={66} title="Quality Invariants" sub="Integrity & Schema Gate" tone="amber" />
      <line x1={277} y1={106} x2={277} y2={152} stroke="var(--diag-amber)" strokeWidth={1.4} strokeDasharray="4 3" markerEnd="url(#arrow-amber)" />
      <Node x={200} y={156} w={155} h={52} title="quarantine_dlq" sub="Dead-Letter Queue" tone="amber" />

      <line x1={355} y1={73} x2={388} y2={73} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />
      <Node x={392} y={32} w={195} h={82} title="Qdrant Hybrid Index" sub="BGE-M3 Dense+Sparse · Rerank" tone="accent" />

      <line x1={587} y1={73} x2={620} y2={73} stroke="var(--diag-accent)" strokeWidth={1.5} markerEnd="url(#arrow-accent)" />
      <Node x={624} y={32} w={218} h={82} title="Local LLM + Instructor" sub="vLLM/Ollama · Pydantic FHIR" tone="emerald" />

      {/* HEM Evaluation Bar */}
      <rect x={392} y={156} width={450} height={112} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={412} y={180} fill="var(--diag-text)" fontSize={12.5} fontWeight={600} fontFamily="var(--font-sans), system-ui, sans-serif">
        Formal Scientific Evaluation (HEM Cycle)
      </text>
      <text x={412} y={200} fill="var(--diag-muted)" fontSize={10.5} fontFamily="var(--font-mono), monospace">
        Hypothesis → Experiment → Metric → Decision (Zero Vibe-Checking)
      </text>
      <Node x={412} y={214} w={195} h={42} title="gold_testbed_100.json" sub="Sealed Clinical Cases" />
      <Node x={625} y={214} w={197} h={42} title="Recall@k · MRR · RAGAS" sub="Faithfulness & Grounding" tone="emerald" />
      <line x1={733} y1={114} x2={733} y2={152} stroke="var(--diag-emerald)" strokeWidth={1.4} markerEnd="url(#arrow-emerald)" />
    </svg>
  );
}

function DecathlonCharts() {
  const coldBars = [
    { label: "Naive", value: 11081, h: 150, color: "var(--diag-muted)" },
    { label: "+ Local", value: 9723, h: 132, color: "var(--diag-accent)" },
    { label: "+ Siblings", value: 9015, h: 122, color: "var(--diag-accent)" },
    { label: "+ NLP SVD", value: 8873, h: 118, color: "var(--diag-emerald)" },
  ];

  return (
    <svg viewBox="0 0 860 310" className="w-full h-auto" role="img" aria-label="Decathlon Cold-Start RMSE Reduction and Financial Error Alignment">
      {/* Left panel: Cold-start ablation */}
      <rect x={16} y={16} width={404} height={278} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={36} y={44} fill="var(--diag-text)" fontSize={13} fontWeight={600} fontFamily="var(--font-sans), system-ui, sans-serif">
        Cold-Start Transfer Ablation (Val 2022 RMSE)
      </text>
      <text x={36} y={62} fill="var(--diag-emerald)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">
        -2,208 RMSE pts via SPS + Sibling SKUs + TF-IDF/SVD
      </text>

      {coldBars.map((bar, i) => {
        const bx = 46 + i * 92;
        const by = 248 - bar.h;
        return (
          <g key={bar.label}>
            <rect x={bx} y={by} width={58} height={bar.h} rx={6} fill={bar.color} opacity={0.88} />
            <text x={bx + 29} y={by - 8} textAnchor="middle" fill="var(--diag-text)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">
              {bar.value.toLocaleString()}
            </text>
            <text x={bx + 29} y={268} textAnchor="middle" fill="var(--diag-muted)" fontSize={10.5} fontFamily="var(--font-mono), monospace">
              {bar.label}
            </text>
          </g>
        );
      })}

      {/* Right panel: Volume vs Financial (€) */}
      <rect x={440} y={16} width={404} height={278} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={460} y={44} fill="var(--diag-text)" fontSize={13} fontWeight={600} fontFamily="var(--font-sans), system-ui, sans-serif">
        Competition Volume vs. Revenue-Aligned Loss (€)
      </text>
      <text x={460} y={62} fill="var(--diag-muted)" fontSize={11} fontFamily="var(--font-mono), monospace">
        +2.1% unit RMSE trade-off → -23.3% financial error
      </text>

      {/* Overall Financial RMSE bars */}
      <text x={460} y={102} fill="var(--diag-muted)" fontSize={11} fontFamily="var(--font-mono), monospace">ALL SKUs (€ RMSE / SKU)</text>
      <rect x={460} y={112} width={290} height={26} rx={6} fill="var(--diag-muted)" opacity={0.45} />
      <text x={758} y={129} fill="var(--diag-muted)" fontSize={11} fontFamily="var(--font-mono), monospace">€218k (Vol)</text>

      <rect x={460} y={146} width={222} height={26} rx={6} fill="var(--diag-emerald)" opacity={0.9} />
      <text x={690} y={163} fill="var(--diag-emerald)" fontSize={11.5} fontWeight={600} fontFamily="var(--font-mono), monospace">€168k (-23.3%)</text>

      {/* Premium >200 EUR callout */}
      <rect x={460} y={196} width={364} height={78} rx={10} fill="var(--diag-emerald-soft)" stroke="var(--diag-emerald)" strokeWidth={1.2} />
      <text x={478} y={222} fill="var(--diag-text)" fontSize={12.5} fontWeight={600} fontFamily="var(--font-sans), system-ui, sans-serif">
        Premium Equipment (&gt; €200 — Bikes &amp; Heavy Gear)
      </text>
      <text x={478} y={244} fill="var(--diag-emerald)" fontSize={14} fontWeight={700} fontFamily="var(--font-mono), monospace">
        -30.4% Financial Error · €379k saved / SKU
      </text>
      <text x={478} y={262} fill="var(--diag-muted)" fontSize={10.5} fontFamily="var(--font-mono), monospace">
        50/50 Global + Range-100 Specialist Blend · Warm Handoff at Week +4
      </text>
    </svg>
  );
}

function ChuMriDiagram() {
  return (
    <svg viewBox="0 0 860 250" className="w-full h-auto" role="img" aria-label="CHU de Lille 3D MRI Segmentation Pipeline">
      <SvgDefs />
      <Node x={20} y={84} w={150} h={72} title="3D MRI Volumes" sub="NIfTI Multi-Modal" />
      <line x1={170} y1={120} x2={206} y2={120} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={210} y={84} w={180} h={72} title="3D Preprocessing" sub="Resample · Norm · 3D Patches" tone="accent" />
      <line x1={390} y1={120} x2={426} y2={120} stroke="var(--diag-accent)" strokeWidth={1.5} markerEnd="url(#arrow-accent)" />

      <Node x={430} y={76} w={185} h={88} title="SwinUNETR (PyTorch)" sub="3D ViT Encoder + U-Net" tone="accent" />

      <path d="M 615 104 L 652 104 L 652 64 L 676 64" fill="none" stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />
      <Node x={680} y={32} w={162} h={64} title="ISLES2022 Benchmark" sub="Dice Score: 0.76" tone="emerald" />

      <path d="M 615 136 L 652 136 L 652 178 L 676 178" fill="none" stroke="var(--diag-amber)" strokeWidth={1.5} markerEnd="url(#arrow-amber)" />
      <Node x={680} y={146} w={162} h={64} title="Real Clinical Scans" sub="Dice: 0.61 (Domain Shift)" tone="amber" />
    </svg>
  );
}

function CofidisMicroservicesDiagram() {
  return (
    <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="Cofidis Containerized Carbon-Footprint RAG Microservices">
      <SvgDefs />
      {/* backend-net */}
      <rect x={18} y={22} width={250} height={254} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={34} y={46} fill="var(--diag-muted)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">DOCKER: backend-net</text>
      <Node x={34} y={68} w={218} h={68} title="React / Vite Dashboard" sub="Carbon Analytics & Chat UI" />
      <line x1={143} y1={136} x2={143} y2={176} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />
      <Node x={34} y={180} w={218} h={72} title="Node.js / Express API" sub="Gateway · Auth · Routing" tone="accent" />

      {/* data-net */}
      <rect x={298} y={22} width={230} height={254} rx={12} fill="var(--diag-zone)" stroke="var(--diag-border)" />
      <text x={314} y={46} fill="var(--diag-muted)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">DOCKER: data-net</text>
      <Node x={314} y={68} w={198} h={68} title="Python ETL Migration" sub="Excel Carbon Inventories" />
      <line x1={413} y1={136} x2={413} y2={176} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />
      <Node x={314} y={180} w={198} h={72} title="PostgreSQL" sub="Emissions & Referentials" tone="emerald" />

      {/* service-net */}
      <rect x={558} y={22} width={284} height={254} rx={12} fill="var(--diag-zone)" stroke="var(--diag-accent)" strokeWidth={1.2} />
      <text x={574} y={46} fill="var(--diag-accent)" fontSize={11} fontWeight={600} fontFamily="var(--font-mono), monospace">DOCKER: service-net (AI / ML)</text>
      <Node x={574} y={66} w={252} h={54} title="Python RAG Microservice" sub="CSR Sustainability Advisory" tone="accent" />
      <Node x={574} y={136} w={120} h={54} title="ChromaDB" sub="Persistent Vol" tone="emerald" />
      <Node x={706} y={136} w={120} h={54} title="llama.cpp" sub="CUDA GPU" tone="emerald" />
      <Node x={574} y={206} w={252} h={50} title="Python Prediction Service" sub="Carbon Trajectory Simulations" tone="amber" />

      {/* Inter-network links */}
      <line x1={252} y1={216} x2={310} y2={216} stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />
      <path d="M 252 198 L 542 198 L 542 93 L 570 93" fill="none" stroke="var(--diag-accent)" strokeWidth={1.5} markerEnd="url(#arrow-accent)" />
    </svg>
  );
}

function EnedisRagDiagram() {
  return (
    <svg viewBox="0 0 860 250" className="w-full h-auto" role="img" aria-label="Enedis Pure-Python Modular Local RAG Engine">
      <SvgDefs />
      <Node x={18} y={42} w={148} h={68} title="HR Documents" sub="PDF · Scans · Office" />
      <line x1={166} y1={76} x2={198} y2={76} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={202} y={42} w={175} h={68} title="OCR & Text Cache" sub="Tesseract · LibreOffice" />
      <line x1={377} y1={76} x2={409} y2={76} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={413} y={42} w={195} h={68} title="Chunker + Vectorizor" sub="1000/200 · MPNet → ChromaDB" tone="accent" />
      <line x1={608} y1={76} x2={640} y2={76} stroke="var(--diag-accent)" strokeWidth={1.5} markerEnd="url(#arrow-accent)" />

      <Node x={644} y={42} w={198} h={68} title="Hybrid Reranker" sub="Dense Cosine + Lexical Score" tone="emerald" />

      {/* Bottom inference row */}
      <line x1={743} y1={110} x2={743} y2={152} stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />
      <Node x={470} y={156} w={372} h={66} title="Jinja2 Prompt → Local Llama-3.1-8B-Instruct (GGUF)" sub="Pure Python (numpy + custom src/rag/) · Zero LangChain" tone="emerald" />
      <Node x={18} y={156} w={418} h={66} title="Multi-Collection Benchmark Suite" sub="Compares MPNet / MiniLM / Qwen embeddings on relevance & latency" tone="amber" />
    </svg>
  );
}

function GeoHubDiagram() {
  return (
    <svg viewBox="0 0 860 240" className="w-full h-auto" role="img" aria-label="GeoHub Architecture">
      <SvgDefs />
      <Node x={20} y={80} w={165} h={72} title="Python ETL (uv)" sub="30,000+ Cities & Landmarks" />
      <line x1={185} y1={116} x2={220} y2={116} stroke="var(--diag-arrow)" strokeWidth={1.5} markerEnd="url(#arrow)" />

      <Node x={224} y={80} w={165} h={72} title="Embedded SQLite" sub="node:sqlite · Sub-ms Reads" tone="emerald" />
      <line x1={389} y1={116} x2={424} y2={116} stroke="var(--diag-emerald)" strokeWidth={1.5} markerEnd="url(#arrow-emerald)" />

      <Node x={428} y={70} w={196} h={92} title="Next.js 15 Server Actions" sub="Haversine · Anti-Cheat Isolation" tone="accent" />
      <line x1={624} y1={116} x2={658} y2={116} stroke="var(--diag-accent)" strokeWidth={1.5} markerEnd="url(#arrow-accent)" />

      <Node x={662} y={70} w={178} h={92} title="MapLibre GL JS" sub="60 FPS WebGL · Label-Free" tone="amber" />
    </svg>
  );
}

export function ProjectDiagram({ diagramId }: { diagramId: DiagramId }) {
  switch (diagramId) {
    case "briohr":
      return <BrioHRDiagram />;
    case "mlops-server":
      return <MLOpsServerDiagram />;
    case "cristal-clinical":
      return <CristalClinicalDiagram />;
    case "decathlon":
      return <DecathlonCharts />;
    case "chu-mri":
      return <ChuMriDiagram />;
    case "cofidis":
      return <CofidisMicroservicesDiagram />;
    case "enedis":
      return <EnedisRagDiagram />;
    case "geohub":
      return <GeoHubDiagram />;
  }
}
