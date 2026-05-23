import { useState } from "react";

const layers = [
  {
    id: "client",
    label: "CLIENT LAYER",
    color: "#0ea5e9",
    accent: "#38bdf8",
    bg: "rgba(14,165,233,0.08)",
    border: "rgba(14,165,233,0.35)",
    services: [
      { name: "Student PWA", desc: "React Native / Next.js", icon: "📱", detail: "Offline-capable, push notif, biometrik login" },
      { name: "Teacher Dashboard", desc: "Next.js 14 + TypeScript", icon: "🖥️", detail: "Real-time analytics, class management, AI insights" },
      { name: "Admin Panel", desc: "React + Vite", icon: "⚙️", detail: "User mgmt, content CMS, model config, audit logs" },
      { name: "Parent Portal", desc: "Progressive Web App", icon: "👨‍👩‍👧", detail: "Progress monitoring, notifikasi perkembangan siswa" },
    ],
  },
  {
    id: "gateway",
    label: "API GATEWAY & SECURITY LAYER",
    color: "#f59e0b",
    accent: "#fbbf24",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.35)",
    services: [
      { name: "Kong API Gateway", desc: "Rate Limiting + Load Balancer", icon: "🔀", detail: "1000 req/s per user, circuit breaker pattern" },
      { name: "Auth Service", desc: "OAuth2 / JWT / RBAC", icon: "🔐", detail: "Multi-role: admin, guru, siswa, orang tua" },
      { name: "WAF + DDoS Guard", desc: "Cloudflare Enterprise", icon: "🛡️", detail: "SSL termination, IP whitelist, geo-fencing" },
      { name: "GraphQL Federation", desc: "Apollo Federation v2", icon: "📡", detail: "Unified schema, schema stitching lintas service" },
    ],
  },
  {
    id: "core",
    label: "CORE MICROSERVICES LAYER",
    color: "#8b5cf6",
    accent: "#a78bfa",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.35)",
    services: [
      { name: "User Service", desc: "Node.js + PostgreSQL", icon: "👤", detail: "Profile management, preferences, learning history" },
      { name: "Content Service", desc: "Node.js + MongoDB", icon: "📚", detail: "PAI digital content: Quran, Akidah, Fikih, Akhlak" },
      { name: "Assessment Service", desc: "Python + FastAPI", icon: "📝", detail: "Pre/post test, auto-grading, rubrik penilaian" },
      { name: "Notification Service", desc: "Node.js + Bull Queue", icon: "🔔", detail: "Push, email, SMS, in-app via FCM & Twilio" },
      { name: "Session Service", desc: "Node.js + Redis", icon: "🎯", detail: "Classroom session management, attendance tracker" },
      { name: "Media Service", desc: "Node.js + FFmpeg", icon: "🎬", detail: "Video transcode, audio recitation, image compress" },
    ],
  },
  {
    id: "ai",
    label: "AI / ML INTELLIGENCE LAYER",
    color: "#10b981",
    accent: "#34d399",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.35)",
    services: [
      { name: "AI Chatbot Engine", desc: "LLM Fine-tuned (Arabic/Indonesia)", icon: "🤖", detail: "GPT-4 fine-tune + RAG pipeline untuk konten PAI, Q&A keagamaan" },
      { name: "Adaptive Learning Engine", desc: "Python + TensorFlow", icon: "🧠", detail: "IRT model, Bloom Taxonomy mapping, difficulty adjustment" },
      { name: "Recommendation System", desc: "Python + PyTorch", icon: "💡", detail: "Collaborative filtering + content-based, cold-start handling" },
      { name: "Learning Analytics Engine", desc: "Python + Spark MLlib", icon: "📊", detail: "Engagement scoring, dropout prediction, mastery detection" },
      { name: "NLP / Arabic Engine", desc: "AraBERT + IndoBERT", icon: "📖", detail: "Quranic text understanding, tajwid check, terjemah kontekstual" },
      { name: "Speech Recognition", desc: "Whisper + Custom Model", icon: "🎙️", detail: "Tilawah scoring, makhraj detection, hafalan verification" },
    ],
  },
  {
    id: "data",
    label: "DATA & STORAGE LAYER",
    color: "#ef4444",
    accent: "#f87171",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.35)",
    services: [
      { name: "PostgreSQL Cluster", desc: "Primary + 2 Replicas", icon: "🗄️", detail: "User data, transaksi, assessment results, relational data" },
      { name: "MongoDB Atlas", desc: "Sharded Cluster", icon: "📦", detail: "PAI content, chatbot logs, session data, unstructured" },
      { name: "ClickHouse", desc: "Columnar Analytics DB", icon: "⚡", detail: "Learning events stream, analytics queries <100ms" },
      { name: "Redis Cluster", desc: "Cache + Session Store", icon: "🔴", detail: "Session cache, leaderboard, real-time state, pub/sub" },
      { name: "Elasticsearch", desc: "Full-text Search Engine", icon: "🔍", detail: "Pencarian konten PAI, hadits, tafsir, semantic search" },
      { name: "MinIO / S3", desc: "Object Storage", icon: "☁️", detail: "Video, audio tilawah, image, ML model artifacts" },
    ],
  },
  {
    id: "infra",
    label: "INFRASTRUCTURE & DEVOPS LAYER",
    color: "#64748b",
    accent: "#94a3b8",
    bg: "rgba(100,116,139,0.08)",
    border: "rgba(100,116,139,0.35)",
    services: [
      { name: "Kubernetes (EKS)", desc: "Auto-scaling Cluster", icon: "⎈", detail: "HPA, VPA, pod autoscaling, multi-AZ deployment" },
      { name: "CI/CD Pipeline", desc: "GitHub Actions + ArgoCD", icon: "🚀", detail: "Blue-green deploy, canary release, rollback otomatis" },
      { name: "Monitoring Stack", desc: "Prometheus + Grafana", icon: "📈", detail: "APM, uptime 99.9%, alert PagerDuty, SLO tracking" },
      { name: "ELK Stack", desc: "Centralized Logging", icon: "📋", detail: "Log aggregation, error tracking, audit trail semua event" },
    ],
  },
];

const dataFlows = [
  { from: "Siswa", to: "Chatbot AI", label: "Tanya Jawab Keagamaan", color: "#10b981" },
  { from: "Pre-test Input", to: "Adaptive Engine", label: "Diagnosis Kemampuan Awal", color: "#8b5cf6" },
  { from: "Adaptive Engine", to: "Rekomendasi Konten", label: "Personalized Materi", color: "#f59e0b" },
  { from: "Learning Events", to: "Analytics Engine", label: "Stream Real-time", color: "#ef4444" },
  { from: "Analytics Engine", to: "Teacher Dashboard", label: "Insight & Alert", color: "#0ea5e9" },
];

const techStack = [
  { category: "Frontend", items: ["Next.js 14", "React Native", "TypeScript", "Tailwind CSS", "Zustand", "React Query"] },
  { category: "Backend", items: ["Node.js", "Python FastAPI", "Go (high-perf)", "GraphQL", "gRPC", "REST"] },
  { category: "AI/ML", items: ["GPT-4 Fine-tune", "TensorFlow", "PyTorch", "Hugging Face", "LangChain", "Pinecone"] },
  { category: "Data", items: ["PostgreSQL", "MongoDB", "ClickHouse", "Redis", "Elasticsearch", "Kafka"] },
  { category: "DevOps", items: ["Kubernetes", "Docker", "Terraform", "ArgoCD", "Prometheus", "Grafana"] },
  { category: "Cloud", items: ["AWS EKS", "CloudFront CDN", "RDS Multi-AZ", "S3", "SageMaker", "Lambda"] },
];

const learningFlow = [
  { step: "01", title: "ORIENTATION", icon: "🎯", color: "#0ea5e9", desc: "Guru set tujuan, sistem inisialisasi profil siswa & AI context" },
  { step: "02", title: "DIAGNOSTIC", icon: "🔬", color: "#8b5cf6", desc: "Pre-test adaptif, IRT analysis, kemampuan awal dipetakan ke Bloom Taxonomy" },
  { step: "03", title: "PERSONALIZED", icon: "🧠", color: "#10b981", desc: "ML engine generate learning path unik, konten disesuaikan level kognitif" },
  { step: "04", title: "INTERACTIVE", icon: "💬", color: "#f59e0b", desc: "AI Chatbot aktif, diskusi peer-to-peer, simulasi kasus keagamaan" },
  { step: "05", title: "REFLECTION", icon: "🔄", color: "#ef4444", desc: "AI analisis gap pemahaman, feedback otomatis, penguatan materi lemah" },
  { step: "06", title: "EVALUATION", icon: "📊", color: "#64748b", desc: "Post-test, scoring multidimensi, rekomendasi lanjutan dipersonalisasi" },
];

export default function ArchitectureDiagram() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [activeTab, setActiveTab] = useState("architecture");

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
      background: "#090e1a",
      minHeight: "100vh",
      color: "#e2e8f0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f1729 0%, #0d1b2a 50%, #0a1628 100%)",
        borderBottom: "1px solid rgba(14,165,233,0.2)",
        padding: "28px 32px 20px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(14,165,233,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.05) 0%, transparent 50%)",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
            <div style={{
              background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)",
              borderRadius: "8px", padding: "8px 14px",
              fontSize: "10px", fontWeight: 700, letterSpacing: "2px", color: "#fff"
            }}>ARSITEKTUR SISTEM</div>
            <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "1px" }}>v2.0 • Senior Eng Review</div>
          </div>
          <h1 style={{
            fontSize: "clamp(16px, 2.5vw, 22px)", fontWeight: 800, margin: "0 0 4px",
            background: "linear-gradient(90deg, #38bdf8, #a78bfa, #34d399)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "-0.5px",
          }}>
            AI-Based PAI Learning System Architecture
          </h1>
          <p style={{ fontSize: "11px", color: "#64748b", margin: 0, letterSpacing: "0.5px" }}>
            Model Pembelajaran PAI Berbasis AI • Society 5.0 • Microservices + ML Pipeline
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: "2px", padding: "12px 32px 0",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "#0a1222",
      }}>
        {[
          { id: "architecture", label: "🏗️ System Architecture" },
          { id: "flow", label: "🔄 Learning Flow" },
          { id: "tech", label: "⚡ Tech Stack" },
          { id: "api", label: "📡 API Design" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding: "8px 18px", fontSize: "11px", fontFamily: "inherit",
            background: activeTab === tab.id ? "rgba(14,165,233,0.15)" : "transparent",
            color: activeTab === tab.id ? "#38bdf8" : "#64748b",
            border: "none",
            borderBottom: activeTab === tab.id ? "2px solid #0ea5e9" : "2px solid transparent",
            cursor: "pointer", letterSpacing: "0.5px", fontWeight: activeTab === tab.id ? 700 : 400,
            transition: "all 0.2s",
          }}>{tab.label}</button>
        ))}
      </div>

      <div style={{ padding: "24px 32px" }}>

        {/* ARCHITECTURE TAB */}
        {activeTab === "architecture" && (
          <div>
            <div style={{
              fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "20px",
              display: "flex", alignItems: "center", gap: "8px",
            }}>
              <span style={{ width: "20px", height: "1px", background: "#475569", display: "inline-block" }} />
              CLICK LAYER UNTUK DETAIL • {layers.length} LAYERS • {layers.reduce((a, l) => a + l.services.length, 0)} SERVICES
              <span style={{ width: "20px", height: "1px", background: "#475569", display: "inline-block" }} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {layers.map((layer) => (
                <div key={layer.id}
                  onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
                  style={{
                    border: `1px solid ${activeLayer === layer.id ? layer.accent : layer.border}`,
                    borderRadius: "10px",
                    background: activeLayer === layer.id ? layer.bg : "rgba(255,255,255,0.02)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    overflow: "hidden",
                    boxShadow: activeLayer === layer.id ? `0 0 20px ${layer.color}22` : "none",
                  }}>
                  {/* Layer Header */}
                  <div style={{
                    padding: "12px 18px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    borderBottom: activeLayer === layer.id ? `1px solid ${layer.border}` : "none",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "8px", height: "8px", borderRadius: "50%",
                        background: layer.color,
                        boxShadow: `0 0 8px ${layer.color}`,
                      }} />
                      <span style={{
                        fontSize: "11px", fontWeight: 700, letterSpacing: "2px",
                        color: activeLayer === layer.id ? layer.accent : "#94a3b8",
                      }}>{layer.label}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{
                        fontSize: "9px", padding: "3px 8px", borderRadius: "20px",
                        background: `${layer.color}22`, color: layer.accent,
                        border: `1px solid ${layer.border}`,
                      }}>{layer.services.length} services</span>
                      <span style={{ color: "#475569", fontSize: "12px" }}>
                        {activeLayer === layer.id ? "▲" : "▼"}
                      </span>
                    </div>
                  </div>

                  {/* Services Grid */}
                  {activeLayer === layer.id && (
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                      gap: "10px", padding: "14px",
                    }}>
                      {layer.services.map((svc, i) => (
                        <div key={i}
                          onClick={(e) => { e.stopPropagation(); setActiveService(activeService === `${layer.id}-${i}` ? null : `${layer.id}-${i}`); }}
                          style={{
                            background: activeService === `${layer.id}-${i}` ? `${layer.color}18` : "rgba(255,255,255,0.03)",
                            border: `1px solid ${activeService === `${layer.id}-${i}` ? layer.accent : "rgba(255,255,255,0.07)"}`,
                            borderRadius: "8px", padding: "12px",
                            cursor: "pointer", transition: "all 0.2s",
                          }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                            <span style={{ fontSize: "18px" }}>{svc.icon}</span>
                            <div>
                              <div style={{ fontSize: "11px", fontWeight: 700, color: "#e2e8f0" }}>{svc.name}</div>
                              <div style={{ fontSize: "9px", color: layer.accent, letterSpacing: "0.5px" }}>{svc.desc}</div>
                            </div>
                          </div>
                          {activeService === `${layer.id}-${i}` && (
                            <div style={{
                              fontSize: "10px", color: "#94a3b8",
                              lineHeight: "1.6", marginTop: "8px",
                              padding: "8px", background: "rgba(0,0,0,0.3)",
                              borderRadius: "6px", borderLeft: `2px solid ${layer.color}`,
                            }}>{svc.detail}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Collapsed preview */}
                  {activeLayer !== layer.id && (
                    <div style={{ padding: "8px 18px 12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {layer.services.map((svc, i) => (
                        <span key={i} style={{
                          fontSize: "9px", padding: "3px 8px",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: "4px", color: "#64748b",
                        }}>{svc.icon} {svc.name}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Data Flow Section */}
            <div style={{ marginTop: "24px" }}>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "14px" }}>
                ── KEY DATA FLOWS ──────────────────────────────
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {dataFlows.map((flow, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "10px 16px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    borderLeft: `3px solid ${flow.color}`,
                  }}>
                    <span style={{ fontSize: "10px", color: "#94a3b8", minWidth: "140px" }}>{flow.from}</span>
                    <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${flow.color}, transparent)`, position: "relative" }}>
                      <span style={{
                        position: "absolute", top: "-10px", left: "50%", transform: "translateX(-50%)",
                        fontSize: "8px", color: flow.color, whiteSpace: "nowrap", letterSpacing: "0.5px",
                      }}>{flow.label}</span>
                    </div>
                    <span style={{ fontSize: "12px" }}>→</span>
                    <span style={{ fontSize: "10px", color: "#94a3b8", minWidth: "140px", textAlign: "right" }}>{flow.to}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* LEARNING FLOW TAB */}
        {activeTab === "flow" && (
          <div>
            <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "24px" }}>
              ── SINTAKS MODEL 6 TAHAP • AI-POWERED LEARNING PIPELINE ──────────
            </div>

            {/* 6-Step Pipeline */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "12px", marginBottom: "28px" }}>
              {learningFlow.map((step, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${step.color}44`,
                  borderRadius: "10px", padding: "18px",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, right: 0,
                    fontSize: "80px", opacity: 0.03, lineHeight: 1,
                  }}>{step.icon}</div>
                  <div style={{
                    fontSize: "10px", color: step.color,
                    letterSpacing: "3px", marginBottom: "8px", fontWeight: 700,
                  }}>STEP {step.step}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <span style={{ fontSize: "22px" }}>{step.icon}</span>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#e2e8f0" }}>{step.title}</span>
                  </div>
                  <p style={{ fontSize: "11px", color: "#94a3b8", lineHeight: "1.7", margin: 0 }}>{step.desc}</p>

                  {i < learningFlow.length - 1 && (
                    <div style={{
                      position: "absolute", bottom: "-12px", left: "50%", transform: "translateX(-50%)",
                      color: step.color, fontSize: "12px", zIndex: 2,
                    }}>↓</div>
                  )}
                </div>
              ))}
            </div>

            {/* AI Components Mapping */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "16px" }}>
                ── MAPPING AI COMPONENTS → LEARNING STAGES ──────────────
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
                {[
                  {
                    ai: "🤖 AI Chatbot (Tutor Virtual)",
                    stages: ["Interactive Learning", "Reflection & Feedback"],
                    tech: "LLM GPT-4 + RAG Pipeline",
                    color: "#10b981",
                    detail: [
                      "Knowledge base: Quran, Hadits, Tafsir",
                      "Context window: riwayat percakapan siswa",
                      "Output: penjelasan + contoh kasus nyata",
                      "Fallback: escalate ke guru jika confidence < 0.7",
                    ]
                  },
                  {
                    ai: "🧠 Adaptive Learning System",
                    stages: ["Diagnostic", "Personalized Learning"],
                    tech: "IRT Model + Bayesian KT",
                    color: "#8b5cf6",
                    detail: [
                      "Item Response Theory untuk difficulty scoring",
                      "Knowledge Tracing tracking mastery per topik",
                      "Dynamic difficulty adjustment setiap sesi",
                      "Bloom Taxonomy level mapping otomatis",
                    ]
                  },
                  {
                    ai: "💡 Recommendation Engine",
                    stages: ["Personalized Learning", "Evaluation"],
                    tech: "Hybrid Filtering + Neural CF",
                    color: "#f59e0b",
                    detail: [
                      "Collaborative filtering: peer learning pattern",
                      "Content-based: topik + gaya belajar match",
                      "Cold start: default curriculum + quick profiling",
                      "Re-rank berdasarkan learning objective guru",
                    ]
                  },
                  {
                    ai: "📊 Learning Analytics",
                    stages: ["All Stages"],
                    tech: "Real-time Spark + ClickHouse",
                    color: "#ef4444",
                    detail: [
                      "Engagement score: time-on-task, interaction depth",
                      "Dropout prediction: early warning 2 minggu",
                      "Mastery detection: 85% threshold per kompetensi",
                      "Teacher alert: anomali learning pattern",
                    ]
                  },
                  {
                    ai: "🎙️ Speech Recognition",
                    stages: ["Interactive Learning"],
                    tech: "Whisper + Custom Tajwid Model",
                    color: "#0ea5e9",
                    detail: [
                      "Makhrajul huruf detection & scoring",
                      "Bacaan mad, waqaf, washal evaluation",
                      "Hafalan verification dengan similarity score",
                      "Real-time feedback audio saat tilawah",
                    ]
                  },
                  {
                    ai: "📖 NLP Arabic Engine",
                    stages: ["Diagnostic", "Interactive"],
                    tech: "AraBERT + IndoBERT Fine-tune",
                    color: "#64748b",
                    detail: [
                      "Pemahaman teks Quran & Hadits kontekstual",
                      "Terjemahan & tafsir adaptif level siswa",
                      "Deteksi kesalahan pemahaman konsep fiqh",
                      "Semantic search lintas sumber keagamaan",
                    ]
                  },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${item.color}33`,
                    borderRadius: "10px", padding: "14px",
                    borderTop: `3px solid ${item.color}`,
                  }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#e2e8f0", marginBottom: "6px" }}>{item.ai}</div>
                    <div style={{ fontSize: "9px", color: item.color, letterSpacing: "0.5px", marginBottom: "8px" }}>{item.tech}</div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "10px" }}>
                      {item.stages.map((s, j) => (
                        <span key={j} style={{
                          fontSize: "8px", padding: "2px 6px",
                          background: `${item.color}18`, color: item.color,
                          borderRadius: "4px", border: `1px solid ${item.color}44`,
                        }}>{s}</span>
                      ))}
                    </div>
                    <ul style={{ margin: 0, padding: "0 0 0 12px", listStyle: "none" }}>
                      {item.detail.map((d, j) => (
                        <li key={j} style={{
                          fontSize: "9px", color: "#64748b",
                          lineHeight: "1.8", position: "relative",
                        }}>
                          <span style={{ position: "absolute", left: "-10px", color: item.color }}>›</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TECH STACK TAB */}
        {activeTab === "tech" && (
          <div>
            <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "20px" }}>
              ── COMPLETE TECH STACK BREAKDOWN ──────────────────────────
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px", marginBottom: "28px" }}>
              {techStack.map((cat, i) => {
                const colors = ["#0ea5e9", "#8b5cf6", "#10b981", "#ef4444", "#f59e0b", "#64748b"];
                const c = colors[i];
                return (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${c}33`,
                    borderRadius: "10px", padding: "16px",
                    borderLeft: `3px solid ${c}`,
                  }}>
                    <div style={{ fontSize: "10px", color: c, letterSpacing: "2px", fontWeight: 700, marginBottom: "12px" }}>
                      {cat.category.toUpperCase()}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {cat.items.map((item, j) => (
                        <span key={j} style={{
                          fontSize: "10px", padding: "4px 10px",
                          background: `${c}12`,
                          border: `1px solid ${c}44`,
                          borderRadius: "6px", color: "#94a3b8",
                        }}>{item}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* NFR - Non Functional Requirements */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "16px" }}>
                ── NON-FUNCTIONAL REQUIREMENTS (NFR) ──────────────────────
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
                {[
                  { label: "Availability", value: "99.9% SLA", sub: "Multi-AZ + auto failover", color: "#10b981" },
                  { label: "Response Time", value: "< 200ms", sub: "API P95 latency target", color: "#0ea5e9" },
                  { label: "Throughput", value: "10K concurrent", sub: "Peak load capacity", color: "#8b5cf6" },
                  { label: "AI Inference", value: "< 2 detik", sub: "Chatbot response time", color: "#f59e0b" },
                  { label: "Data Security", value: "AES-256", sub: "Encrypt at rest + transit", color: "#ef4444" },
                  { label: "Scalability", value: "Auto-scale", sub: "HPA Kubernetes pods", color: "#64748b" },
                ].map((nfr, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${nfr.color}33`,
                    borderRadius: "8px", padding: "14px",
                  }}>
                    <div style={{ fontSize: "9px", color: "#475569", letterSpacing: "1px", marginBottom: "4px" }}>{nfr.label}</div>
                    <div style={{ fontSize: "20px", fontWeight: 800, color: nfr.color, marginBottom: "4px" }}>{nfr.value}</div>
                    <div style={{ fontSize: "9px", color: "#64748b" }}>{nfr.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* DB Schema Overview */}
            <div>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "16px" }}>
                ── KEY DATABASE SCHEMAS ──────────────────────────────────
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "10px" }}>
                {[
                  {
                    name: "users", db: "PostgreSQL", color: "#0ea5e9",
                    fields: ["id UUID PK", "role ENUM(admin|guru|siswa|ortu)", "profile JSONB", "learning_style VARCHAR", "created_at TIMESTAMPTZ"]
                  },
                  {
                    name: "learning_sessions", db: "MongoDB", color: "#10b981",
                    fields: ["_id ObjectId", "student_id ref", "step_current INT", "ai_context OBJECT", "interactions ARRAY", "timestamp ISODate"]
                  },
                  {
                    name: "assessments", db: "PostgreSQL", color: "#8b5cf6",
                    fields: ["id UUID PK", "type ENUM(pre|post|formative)", "bloom_level INT(1-6)", "score FLOAT", "ai_feedback TEXT", "mastery_level FLOAT"]
                  },
                  {
                    name: "learning_events", db: "ClickHouse", color: "#ef4444",
                    fields: ["event_id UUID", "student_id UUID", "event_type LowCardinality", "payload JSON", "session_id UUID", "ts DateTime64"]
                  },
                ].map((schema, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${schema.color}33`,
                    borderRadius: "8px", padding: "14px",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "11px", color: schema.color, fontWeight: 700 }}>TABLE: {schema.name}</span>
                      <span style={{ fontSize: "9px", color: "#475569" }}>{schema.db}</span>
                    </div>
                    {schema.fields.map((f, j) => (
                      <div key={j} style={{
                        fontSize: "9px", color: "#64748b",
                        padding: "3px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
                        display: "flex", gap: "8px",
                      }}>
                        <span style={{ color: "#475569" }}>│</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* API DESIGN TAB */}
        {activeTab === "api" && (
          <div>
            <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "20px" }}>
              ── REST + GRAPHQL API DESIGN SPECIFICATION ────────────────
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "12px" }}>
              {[
                {
                  title: "Auth API", base: "/api/v1/auth", color: "#f59e0b",
                  endpoints: [
                    { method: "POST", path: "/login", desc: "JWT token + refresh token" },
                    { method: "POST", path: "/refresh", desc: "Rotate access token" },
                    { method: "POST", path: "/logout", desc: "Invalidate session" },
                    { method: "GET", path: "/me", desc: "Current user profile" },
                  ]
                },
                {
                  title: "Learning Session API", base: "/api/v1/sessions", color: "#10b981",
                  endpoints: [
                    { method: "POST", path: "/start", desc: "Inisiasi sesi pembelajaran" },
                    { method: "GET", path: "/:id/state", desc: "Current step & AI context" },
                    { method: "PATCH", path: "/:id/progress", desc: "Update learning step" },
                    { method: "POST", path: "/:id/complete", desc: "Finalize & generate report" },
                  ]
                },
                {
                  title: "AI Chatbot API", base: "/api/v1/ai", color: "#8b5cf6",
                  endpoints: [
                    { method: "POST", path: "/chat", desc: "Send message, get AI response" },
                    { method: "POST", path: "/chat/stream", desc: "SSE streaming response" },
                    { method: "GET", path: "/chat/history/:sessionId", desc: "Riwayat percakapan" },
                    { method: "POST", path: "/speech/analyze", desc: "Upload audio tilawah" },
                  ]
                },
                {
                  title: "Assessment API", base: "/api/v1/assess", color: "#ef4444",
                  endpoints: [
                    { method: "POST", path: "/pretest", desc: "Submit pre-test, get AI diagnosis" },
                    { method: "POST", path: "/answer", desc: "Submit jawaban adaptif" },
                    { method: "GET", path: "/results/:studentId", desc: "Score + Bloom level" },
                    { method: "POST", path: "/posttest", desc: "Final eval + rekomendasi" },
                  ]
                },
                {
                  title: "Content API", base: "/api/v1/content", color: "#0ea5e9",
                  endpoints: [
                    { method: "GET", path: "/recommend/:studentId", desc: "Personalized content list" },
                    { method: "GET", path: "/quran/:surah/:ayat", desc: "Ayat + tafsir + audio" },
                    { method: "GET", path: "/search", desc: "Semantic search konten PAI" },
                    { method: "POST", path: "/progress", desc: "Track content completion" },
                  ]
                },
                {
                  title: "Analytics API", base: "/api/v1/analytics", color: "#64748b",
                  endpoints: [
                    { method: "GET", path: "/student/:id/dashboard", desc: "Progress, engagement score" },
                    { method: "GET", path: "/class/:id/overview", desc: "Teacher class analytics" },
                    { method: "GET", path: "/alerts", desc: "Dropout risk + anomali" },
                    { method: "POST", path: "/events", desc: "Batch ingest learning events" },
                  ]
                },
              ].map((api, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${api.color}33`,
                  borderRadius: "10px", padding: "16px",
                  borderTop: `3px solid ${api.color}`,
                }}>
                  <div style={{ marginBottom: "12px" }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#e2e8f0" }}>{api.title}</div>
                    <div style={{ fontSize: "9px", color: api.color, fontFamily: "monospace" }}>{api.base}</div>
                  </div>
                  {api.endpoints.map((ep, j) => (
                    <div key={j} style={{
                      display: "flex", alignItems: "flex-start", gap: "8px",
                      padding: "6px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}>
                      <span style={{
                        fontSize: "8px", padding: "2px 6px", borderRadius: "4px", fontWeight: 700,
                        minWidth: "36px", textAlign: "center",
                        background: ep.method === "GET" ? "#10b98122" : ep.method === "POST" ? "#0ea5e922" : "#f59e0b22",
                        color: ep.method === "GET" ? "#10b981" : ep.method === "POST" ? "#0ea5e9" : "#f59e0b",
                        border: `1px solid ${ep.method === "GET" ? "#10b98144" : ep.method === "POST" ? "#0ea5e944" : "#f59e0b44"}`,
                      }}>{ep.method}</span>
                      <div>
                        <div style={{ fontSize: "9px", color: "#94a3b8", fontFamily: "monospace" }}>{ep.path}</div>
                        <div style={{ fontSize: "9px", color: "#475569" }}>{ep.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* WebSocket Events */}
            <div style={{ marginTop: "24px" }}>
              <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "14px" }}>
                ── WEBSOCKET & SSE REAL-TIME EVENTS ───────────────────────
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "10px" }}>
                {[
                  { event: "learning:step_changed", dir: "Server→Client", desc: "Siswa berpindah ke tahap berikutnya", color: "#10b981" },
                  { event: "ai:chat_token", dir: "Server→Client", desc: "SSE streaming token dari AI Chatbot", color: "#8b5cf6" },
                  { event: "assessment:result_ready", dir: "Server→Client", desc: "Hasil pre-test sudah dianalisis AI", color: "#0ea5e9" },
                  { event: "session:peer_joined", dir: "Server→Client", desc: "Teman bergabung ke sesi diskusi", color: "#f59e0b" },
                  { event: "analytics:alert", dir: "Server→Teacher", desc: "Real-time alert siswa butuh bantuan", color: "#ef4444" },
                  { event: "speech:feedback_ready", dir: "Server→Client", desc: "Hasil analisis tilawah tersedia", color: "#64748b" },
                ].map((ws, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${ws.color}33`,
                    borderRadius: "8px", padding: "12px",
                    borderLeft: `3px solid ${ws.color}`,
                  }}>
                    <div style={{ fontSize: "10px", color: ws.color, fontFamily: "monospace", marginBottom: "4px" }}>{ws.event}</div>
                    <div style={{ fontSize: "8px", color: "#475569", marginBottom: "4px" }}>{ws.dir}</div>
                    <div style={{ fontSize: "9px", color: "#64748b" }}>{ws.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: "16px 32px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "#0a1222",
      }}>
        <div style={{ fontSize: "9px", color: "#334155", letterSpacing: "1px" }}>
          AI-BASED PAI LEARNING SYSTEM • MICROSERVICES ARCHITECTURE • SOCIETY 5.0
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          {[
            { dot: "#10b981", label: "AI Layer" },
            { dot: "#8b5cf6", label: "Core Services" },
            { dot: "#0ea5e9", label: "Client Layer" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: item.dot }} />
              <span style={{ fontSize: "9px", color: "#334155" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
