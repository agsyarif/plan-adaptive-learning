import { useState } from "react";

const COLORS = {
  green: "#22c55e", greenDim: "#16a34a", greenBg: "rgba(34,197,94,0.08)", greenBorder: "rgba(34,197,94,0.25)",
  blue: "#3b82f6", blueDim: "#2563eb", blueBg: "rgba(59,130,246,0.08)", blueBorder: "rgba(59,130,246,0.25)",
  amber: "#f59e0b", amberDim: "#d97706", amberBg: "rgba(245,158,11,0.08)", amberBorder: "rgba(245,158,11,0.25)",
  purple: "#a855f7", purpleDim: "#9333ea", purpleBg: "rgba(168,85,247,0.08)", purpleBorder: "rgba(168,85,247,0.25)",
  red: "#ef4444", redDim: "#dc2626", redBg: "rgba(239,68,68,0.08)", redBorder: "rgba(239,68,68,0.25)",
  slate: "#94a3b8", slateBg: "rgba(148,163,184,0.06)", slateBorder: "rgba(148,163,184,0.2)",
};

const TABS = [
  { id: "overview", label: "🗺️ Overview" },
  { id: "stack", label: "⚡ Stack Pilihan" },
  { id: "ai", label: "🤖 AI Pipeline" },
  { id: "folder", label: "📁 Struktur Kode" },
  { id: "deploy", label: "🚀 Deployment" },
];

const stackItems = [
  {
    layer: "FRONTEND", color: COLORS.blue, bg: COLORS.blueBg, border: COLORS.blueBorder,
    icon: "🖥️", why: "Satu codebase = satu tim handle semua UI",
    choices: [
      { name: "Next.js 14 (App Router)", role: "Web App utama", reason: "SSR, SSG, API routes built-in — gak butuh backend terpisah", badge: "UTAMA" },
      { name: "React Native (Expo)", role: "Mobile App (fase 2)", reason: "Code sharing logic dengan Next.js, launch web dulu", badge: "NANTI" },
      { name: "Tailwind CSS + shadcn/ui", role: "Design System", reason: "Component siap pakai, konsisten, cepat develop", badge: "UTAMA" },
      { name: "Zustand", role: "State Management", reason: "Lebih simpel dari Redux, cukup untuk skala ini", badge: "UTAMA" },
    ]
  },
  {
    layer: "BACKEND (MODULAR MONOLITH)", color: COLORS.green, bg: COLORS.greenBg, border: COLORS.greenBorder,
    icon: "⚙️", why: "BUKAN microservices — satu app, modul terpisah. Scaling mudah jika butuh",
    choices: [
      { name: "Next.js API Routes", role: "REST API endpoints", reason: "Satu repo frontend+backend, deploy bareng, DevEx luar biasa", badge: "UTAMA" },
      { name: "Prisma ORM", role: "Database layer", reason: "Type-safe, migration mudah, support PostgreSQL + MongoDB", badge: "UTAMA" },
      { name: "NextAuth.js v5", role: "Auth (RBAC)", reason: "Multi-role out of the box, OAuth, JWT, session management", badge: "UTAMA" },
      { name: "Zod", role: "Validation", reason: "Schema validation end-to-end, type inference otomatis", badge: "UTAMA" },
    ]
  },
  {
    layer: "DATABASE (ALL-IN-ONE)", color: COLORS.amber, bg: COLORS.amberBg, border: COLORS.amberBorder,
    icon: "🗄️", why: "Supabase = PostgreSQL + Auth + Realtime + Storage + Edge Functions. Ganti 5 tools jadi 1",
    choices: [
      { name: "Supabase (PostgreSQL)", role: "Primary Database", reason: "Relational + pgvector untuk AI embeddings, free tier generous", badge: "UTAMA" },
      { name: "pgvector extension", role: "Vector Search / RAG", reason: "RAG pipeline langsung di PostgreSQL, gak butuh Pinecone terpisah", badge: "UTAMA" },
      { name: "Supabase Realtime", role: "Live updates", reason: "WebSocket built-in untuk notifikasi & live session, zero config", badge: "UTAMA" },
      { name: "Supabase Storage", role: "File & Media", reason: "Audio tilawah, video, dokumen PAI — managed CDN otomatis", badge: "UTAMA" },
    ]
  },
  {
    layer: "AI / ML (API FIRST)", color: COLORS.purple, bg: COLORS.purpleBg, border: COLORS.purpleBorder,
    icon: "🧠", why: "Jangan train model sendiri dulu. Pakai API + prompt engineering dulu, cukup banget",
    choices: [
      { name: "OpenAI GPT-4o", role: "AI Chatbot + Analisis", reason: "Fine-tuning via system prompt + few-shot. Bahasa Indonesia + Arab support bagus", badge: "UTAMA" },
      { name: "OpenAI Whisper API", role: "Speech Recognition tilawah", reason: "Akurasi tinggi, support Arab, per-menit bayar — no infra", badge: "UTAMA" },
      { name: "OpenAI Embeddings", role: "RAG Knowledge Base", reason: "Embed konten PAI ke pgvector, semantic search Quran/Hadits", badge: "UTAMA" },
      { name: "Vercel AI SDK", role: "AI Integration layer", reason: "Streaming response, hook siap pakai, works with Next.js seamlessly", badge: "UTAMA" },
    ]
  },
  {
    layer: "INFRA & DEPLOYMENT", color: COLORS.red, bg: COLORS.redBg, border: COLORS.redBorder,
    icon: "🚀", why: "Zero DevOps. Push code → auto deploy. Tidur nyenyak tanpa khawatir server",
    choices: [
      { name: "Vercel", role: "Next.js Hosting", reason: "Auto deploy dari GitHub, edge network global, preview per PR, free tier", badge: "UTAMA" },
      { name: "Supabase Cloud", role: "Managed Database", reason: "Auto backup, connection pooling, no server manage sama sekali", badge: "UTAMA" },
      { name: "Upstash Redis", role: "Cache + Queue (BullMQ)", reason: "Serverless Redis, bayar per request. Untuk job queue & rate limiting", badge: "OPSIONAL" },
      { name: "Sentry", role: "Error Monitoring", reason: "Alert error real-time, free tier cukup, setup 5 menit", badge: "UTAMA" },
    ]
  },
];

const aiPipeline = [
  {
    step: "01", title: "Knowledge Base Setup", icon: "📚", color: COLORS.blue,
    desc: "Ingest konten PAI ke vector database",
    flow: [
      "Siapkan data: Quran (teks + terjemah), Hadits pilihan, materi PAI per jenjang",
      "Chunk dokumen → OpenAI Embeddings API → simpan ke pgvector di Supabase",
      "Metadata: surah, ayat, topik, jenjang kelas, Bloom Taxonomy level",
      "Script ingest sekali jalan, update berkala jika ada konten baru",
    ],
    code: `// lib/ai/ingest.ts
await supabase.from('knowledge_base').insert({
  content: chunkText,
  embedding: await openai.embeddings(chunkText),
  metadata: { topic, level, source }
})`
  },
  {
    step: "02", title: "RAG Chatbot Pipeline", icon: "🤖", color: COLORS.purple,
    desc: "Chatbot AI yang paham konteks PAI",
    flow: [
      "User kirim pertanyaan → embed pertanyaan dengan OpenAI Embeddings",
      "pgvector similarity search → ambil 5 chunk paling relevan dari knowledge base",
      "Build context prompt: system prompt PAI + retrieved chunks + chat history",
      "Stream response dari GPT-4o ke user via Vercel AI SDK useChat()",
    ],
    code: `// app/api/chat/route.ts
const similar = await supabase.rpc('match_documents', {
  query_embedding: await embed(message), match_count: 5
})
return openai.stream({ context: similar, history, message })`
  },
  {
    step: "03", title: "Adaptive Assessment", icon: "🎯", color: COLORS.green,
    desc: "Pre-test cerdas tanpa ML model custom",
    flow: [
      "Bank soal di database dengan tag: topik, Bloom level (C1-C6), difficulty (1-5)",
      "Pre-test: mulai difficulty 3, GPT-4o analisis jawaban → determine level awal",
      "Simpan student_profile: {topic: {mastery: 0.7, bloom_level: 3}} di Supabase",
      "Next soal dipilih: WHERE difficulty BETWEEN mastery±1 ORDER BY random() LIMIT 1",
    ],
    code: `// lib/ai/assess.ts
const analysis = await gpt4o(\`
  Jawaban siswa: \${answer}
  Soal (Bloom C\${bloomLevel}): \${question}
  Nilai mastery 0-1 dan feedback singkat. Return JSON.
\`)`
  },
  {
    step: "04", title: "Personalized Learning Path", icon: "🗺️", color: COLORS.amber,
    desc: "Rekomendasi konten tanpa recommendation engine kompleks",
    flow: [
      "Query konten WHERE topik IN weak_topics AND level <= student_bloom_level",
      "GPT-4o rangking konten berdasarkan student profile + learning history",
      "Simpan recommended_path di Redis (Upstash) dengan TTL 24 jam",
      "Update student_profile setelah setiap sesi selesai via background job",
    ],
    code: `// lib/ai/recommend.ts
const path = await gpt4o(\`
  Student profile: \${JSON.stringify(profile)}
  Available content: \${JSON.stringify(contents)}
  Urutkan 5 konten terbaik. Return JSON array.
\`)`
  },
  {
    step: "05", title: "Speech Analysis (Tilawah)", icon: "🎙️", color: COLORS.red,
    desc: "Nilai bacaan Quran dengan Whisper + GPT",
    flow: [
      "Record audio di browser (MediaRecorder API) → upload ke Supabase Storage",
      "Whisper API transcribe audio → dapatkan teks Arab hasil bacaan siswa",
      "Bandingkan teks Whisper vs teks asli Quran dengan string similarity",
      "GPT-4o analisis kesalahan makhraj, mad, waqaf → feedback text ke siswa",
    ],
    code: `// app/api/tilawah/route.ts
const transcript = await whisper.transcribe(audioFile)
const feedback = await gpt4o(\`
  Bacaan siswa: \${transcript}
  Ayat asli: \${originalAyat}
  Berikan feedback tajwid & makhraj dalam Bahasa Indonesia.
\`)`
  },
  {
    step: "06", title: "Learning Analytics (Simple)", icon: "📊", color: COLORS.slate,
    desc: "Analytics cukup pakai query SQL yang baik",
    flow: [
      "Log setiap event ke tabel learning_events (student_id, event_type, payload, ts)",
      "Dashboard teacher: query agregasi PostgreSQL, chart dengan Recharts",
      "Weekly digest: cron job Vercel → query → email ringkasan ke guru via Resend",
      "Alert sederhana: jika student inactive > 3 hari → notifikasi push/email",
    ],
    code: `-- query: student progress per topik
SELECT topic, AVG(mastery_score) as mastery,
  COUNT(*) as sessions
FROM learning_events  
WHERE student_id = $1 AND ts > NOW() - '30d'
GROUP BY topic`
  },
];

const folderStructure = `pai-learning-app/
├── app/                          # Next.js App Router
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── student/
│   │   │   ├── page.tsx          # Home siswa
│   │   │   ├── chat/page.tsx     # AI Chatbot
│   │   │   ├── session/          # Sesi pembelajaran
│   │   │   └── progress/page.tsx # Progress siswa
│   │   ├── teacher/
│   │   │   ├── page.tsx          # Dashboard guru
│   │   │   ├── class/            # Kelola kelas
│   │   │   └── analytics/        # Laporan
│   │   └── admin/
│   │       └── page.tsx
│   └── api/                      # Backend API routes
│       ├── auth/[...nextauth]/
│       ├── chat/route.ts          # AI Chatbot endpoint
│       ├── assess/
│       │   ├── pretest/route.ts
│       │   └── submit/route.ts
│       ├── tilawah/route.ts       # Speech analysis
│       ├── content/route.ts       # Konten PAI
│       └── analytics/route.ts
│
├── lib/                          # Core business logic
│   ├── ai/
│   │   ├── chatbot.ts            # RAG chatbot logic
│   │   ├── assess.ts             # Adaptive assessment
│   │   ├── recommend.ts          # Learning path
│   │   ├── speech.ts             # Whisper integration
│   │   └── embeddings.ts         # Vector operations
│   ├── db/
│   │   ├── schema.prisma         # Database schema
│   │   └── queries/              # Typed query helpers
│   └── utils/
│       ├── auth.ts               # Auth helpers
│       └── validators.ts         # Zod schemas
│
├── components/                   # Reusable UI
│   ├── chat/                     # Chat components
│   ├── assessment/               # Soal & jawaban
│   ├── analytics/                # Chart & progress
│   └── ui/                       # shadcn/ui base
│
├── scripts/
│   └── ingest-content.ts         # Sekali ingest konten PAI
│
└── prisma/
    └── migrations/               # DB migrations`;

const deploySteps = [
  {
    phase: "DAY 1", title: "Setup Foundation", color: COLORS.blue,
    steps: [
      "Buat repo GitHub + init Next.js 14",
      "Setup Supabase project (free tier) → dapat PostgreSQL + Auth + Storage",
      "Connect Vercel ke GitHub repo → auto deploy aktif",
      "Setup NextAuth.js + role-based middleware",
    ]
  },
  {
    phase: "WEEK 1", title: "Core Features", color: COLORS.green,
    steps: [
      "Prisma schema: users, sessions, content, assessments",
      "Ingest script: chunk & embed konten PAI ke pgvector",
      "API route /api/chat dengan RAG pipeline (Vercel AI SDK)",
      "Basic UI: student dashboard + chat interface",
    ]
  },
  {
    phase: "WEEK 2-3", title: "AI Features", color: COLORS.purple,
    steps: [
      "Adaptive pre-test dengan GPT-4o assessment",
      "Personalized learning path recommendations",
      "Teacher dashboard dengan analytics queries",
      "Supabase Realtime untuk notifikasi live",
    ]
  },
  {
    phase: "WEEK 4", title: "Advanced + Polish", color: COLORS.amber,
    steps: [
      "Tilawah recording + Whisper analysis",
      "Email digest via Resend (cron Vercel)",
      "Sentry error monitoring setup",
      "Performance: caching, optimistic updates",
    ]
  },
  {
    phase: "LAUNCH", title: "Go Live", color: COLORS.red,
    steps: [
      "Custom domain di Vercel (< 5 menit)",
      "Supabase upgrade ke Pro jika traffic naik",
      "Upstash Redis jika butuh caching lebih",
      "Monitoring: Vercel Analytics + Sentry alerts",
    ]
  },
];

const costEstimate = [
  { service: "Vercel", plan: "Hobby → Pro", cost: "Free → $20/bln", note: "Upgrade kalau traffic > 100 user aktif" },
  { service: "Supabase", plan: "Free → Pro", cost: "Free → $25/bln", note: "Free: 500MB DB, 1GB storage. Cukup buat MVP" },
  { service: "OpenAI", plan: "Pay as you go", cost: "~$10-50/bln", note: "GPT-4o mini lebih murah, cukup untuk banyak fitur" },
  { service: "Upstash Redis", plan: "Pay per use", cost: "< $5/bln", note: "Serverless, bayar per command. Opsional awal" },
  { service: "Sentry", plan: "Free tier", cost: "Gratis", note: "5K errors/bln gratis. Cukup buat startup" },
  { service: "Resend", plan: "Free → Paid", cost: "Free → $20/bln", note: "3000 email/bln gratis. Untuk notifikasi guru" },
];

export default function SimpleArch() {
  const [tab, setTab] = useState("overview");
  const [openStep, setOpenStep] = useState(null);
  const [openLayer, setOpenLayer] = useState(null);

  return (
    <div style={{
      background: "#fafafa",
      minHeight: "100vh",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      color: "#1e293b",
    }}>
      {/* Header */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e2e8f0",
        padding: "20px 28px 0",
        position: "sticky", top: 0, zIndex: 10,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "14px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span style={{
                background: "#dcfce7", color: "#16a34a",
                fontSize: "10px", fontWeight: 700, padding: "2px 8px",
                borderRadius: "20px", letterSpacing: "0.5px",
              }}>INDIE DEV EDITION</span>
              <span style={{ fontSize: "10px", color: "#94a3b8" }}>2-3 developers • Pragmatic stack</span>
            </div>
            <h1 style={{ fontSize: "18px", fontWeight: 800, margin: 0, color: "#0f172a" }}>
              PAI Learning System — Simple & Scalable
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "10px", color: "#94a3b8" }}>Est. biaya MVP</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#22c55e" }}>~Rp 0</div>
            <div style={{ fontSize: "9px", color: "#94a3b8" }}>sampai 100 user aktif</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "2px" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "8px 14px", fontSize: "12px",
              background: "transparent",
              color: tab === t.id ? "#3b82f6" : "#64748b",
              border: "none",
              borderBottom: tab === t.id ? "2px solid #3b82f6" : "2px solid transparent",
              cursor: "pointer", fontFamily: "inherit",
              fontWeight: tab === t.id ? 600 : 400,
              transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: "960px", margin: "0 auto" }}>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div>
            {/* Comparison Banner */}
            <div style={{
              background: "linear-gradient(135deg, #fffbeb, #fef3c7)",
              border: "1px solid #fcd34d",
              borderRadius: "12px", padding: "16px 20px",
              marginBottom: "24px",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#92400e", marginBottom: "10px" }}>
                💡 Mengapa BUKAN microservices untuk tim kecil?
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#ef4444", marginBottom: "6px" }}>❌ Enterprise Stack (sebelumnya)</div>
                  {["15+ services terpisah", "DevOps full-time", "3+ bulan setup awal", "$500-2000/bln infra cost", "Debugging lintas service nightmare"].map((item, i) => (
                    <div key={i} style={{ fontSize: "11px", color: "#78350f", padding: "2px 0" }}>• {item}</div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#22c55e", marginBottom: "6px" }}>✅ Pragmatic Stack (sekarang)</div>
                  {["1 repo, 1 deploy", "Zero DevOps", "MVP dalam 1 bulan", "Free s.d. 100 user aktif", "Debug mudah, stack trace jelas"].map((item, i) => (
                    <div key={i} style={{ fontSize: "11px", color: "#14532d", padding: "2px 0" }}>• {item}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Architecture Diagram Simple */}
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                🗺️ High-Level Architecture
              </h3>

              {/* User Tier */}
              <div style={{ textAlign: "center", marginBottom: "8px" }}>
                <div style={{ display: "inline-flex", gap: "8px" }}>
                  {["👨‍🎓 Siswa", "👩‍🏫 Guru", "⚙️ Admin"].map((u, i) => (
                    <div key={i} style={{
                      padding: "8px 16px", background: "#f1f5f9",
                      border: "1px solid #e2e8f0", borderRadius: "8px",
                      fontSize: "12px", color: "#475569", fontWeight: 600,
                    }}>{u}</div>
                  ))}
                </div>
                <div style={{ color: "#94a3b8", fontSize: "18px", margin: "4px" }}>↓</div>
              </div>

              {/* Next.js */}
              <div style={{
                background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
                border: "2px solid #3b82f6",
                borderRadius: "12px", padding: "16px 20px",
                marginBottom: "8px", textAlign: "center",
              }}>
                <div style={{ fontSize: "14px", fontWeight: 800, color: "#1d4ed8" }}>Next.js 14 (Fullstack)</div>
                <div style={{ fontSize: "11px", color: "#3b82f6", marginTop: "4px" }}>
                  App Router • API Routes • Auth • Middleware — SATU REPO UNTUK SEMUA
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                  {["UI Pages", "REST API", "Auth (NextAuth)", "Middleware (RBAC)", "Background Jobs"].map((f, i) => (
                    <span key={i} style={{
                      fontSize: "9px", padding: "3px 8px",
                      background: "rgba(59,130,246,0.15)",
                      border: "1px solid rgba(59,130,246,0.3)",
                      borderRadius: "20px", color: "#1d4ed8",
                    }}>{f}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "8px" }}>
                {["↓ DB queries", "↓ AI calls", "↓ File ops", "↓ Realtime"].map((a, i) => (
                  <span key={i} style={{ fontSize: "9px", color: "#94a3b8", padding: "0 4px" }}>{a}</span>
                ))}
              </div>

              {/* External Services */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                {[
                  { name: "Supabase", sub: "PostgreSQL + Auth\n+ Storage + Realtime", color: COLORS.green, bg: COLORS.greenBg, border: COLORS.greenBorder, icon: "🗄️" },
                  { name: "OpenAI", sub: "GPT-4o + Whisper\n+ Embeddings", color: COLORS.purple, bg: COLORS.purpleBg, border: COLORS.purpleBorder, icon: "🤖" },
                  { name: "Upstash", sub: "Redis Serverless\nCache + Queue", color: COLORS.amber, bg: COLORS.amberBg, border: COLORS.amberBorder, icon: "⚡" },
                  { name: "Vercel", sub: "Hosting + CDN\n+ Cron Jobs", color: COLORS.red, bg: COLORS.redBg, border: COLORS.redBorder, icon: "🚀" },
                ].map((svc, i) => (
                  <div key={i} style={{
                    background: svc.bg, border: `1px solid ${svc.border}`,
                    borderRadius: "10px", padding: "12px", textAlign: "center",
                  }}>
                    <div style={{ fontSize: "20px", marginBottom: "4px" }}>{svc.icon}</div>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: svc.color }}>{svc.name}</div>
                    <div style={{ fontSize: "9px", color: "#64748b", marginTop: "3px", whiteSpace: "pre-line" }}>{svc.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prinsip Arsitektur */}
            <div>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>
                🏛️ 5 Prinsip Arsitektur Ini
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { icon: "🧱", title: "Modular Monolith", desc: "Satu app, tapi kode diorganisir per modul. Mudah pecah jadi service nanti kalau perlu." },
                  { icon: "☁️", title: "Managed Everything", desc: "DB, auth, storage, queue — semua pakai managed service. Tim fokus ke fitur, bukan infra." },
                  { icon: "🤖", title: "API-First AI", desc: "Gunakan OpenAI API dulu. Jangan waste waktu training model. Prompt engineering cukup powerful." },
                  { icon: "📈", title: "Scale When Needed", desc: "Mulai gratis, bayar sesuai growth. Supabase Pro, Vercel Pro — bisa upgrade kapan saja." },
                  { icon: "🔄", title: "Convention over Config", desc: "Next.js file-based routing, Prisma auto-migration, shadcn/ui — kurangi keputusan trivial." },
                  { icon: "🛡️", title: "Simple but Secure", desc: "NextAuth.js RBAC, Supabase RLS (Row Level Security), Zod validation — keamanan by default." },
                ].map((p, i) => (
                  <div key={i} style={{
                    background: "#fff", border: "1px solid #e2e8f0",
                    borderRadius: "10px", padding: "14px",
                    display: "flex", gap: "10px",
                  }}>
                    <span style={{ fontSize: "20px" }}>{p.icon}</span>
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "3px" }}>{p.title}</div>
                      <div style={{ fontSize: "11px", color: "#64748b", lineHeight: "1.6" }}>{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STACK TAB */}
        {tab === "stack" && (
          <div>
            <div style={{
              background: "#f0fdf4", border: "1px solid #86efac",
              borderRadius: "10px", padding: "12px 16px",
              fontSize: "12px", color: "#166534", marginBottom: "20px",
            }}>
              💡 Semua pilihan di bawah punya <strong>free tier yang generous</strong>. Bisa mulai tanpa modal, upgrade bertahap sesuai kebutuhan.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {stackItems.map((layer, li) => (
                <div key={li} style={{
                  background: "#fff", border: `1px solid ${layer.border}`,
                  borderRadius: "12px", overflow: "hidden",
                  cursor: "pointer",
                }} onClick={() => setOpenLayer(openLayer === li ? null : li)}>
                  <div style={{
                    padding: "14px 18px",
                    background: layer.bg,
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "20px" }}>{layer.icon}</span>
                      <div>
                        <div style={{ fontSize: "12px", fontWeight: 700, color: layer.color, letterSpacing: "0.5px" }}>{layer.layer}</div>
                        <div style={{ fontSize: "10px", color: "#64748b", marginTop: "1px" }}>{layer.why}</div>
                      </div>
                    </div>
                    <span style={{ color: "#94a3b8" }}>{openLayer === li ? "▲" : "▼"}</span>
                  </div>

                  {openLayer === li && (
                    <div style={{ padding: "14px 18px" }}>
                      {layer.choices.map((c, ci) => (
                        <div key={ci} style={{
                          display: "flex", alignItems: "flex-start", gap: "12px",
                          padding: "10px 0",
                          borderBottom: ci < layer.choices.length - 1 ? "1px solid #f1f5f9" : "none",
                        }}>
                          <span style={{
                            fontSize: "9px", padding: "2px 7px",
                            background: c.badge === "UTAMA" ? "#dcfce7" : "#fef9c3",
                            color: c.badge === "UTAMA" ? "#166534" : "#92400e",
                            border: `1px solid ${c.badge === "UTAMA" ? "#86efac" : "#fde047"}`,
                            borderRadius: "20px", fontWeight: 700,
                            minWidth: "44px", textAlign: "center", marginTop: "1px",
                          }}>{c.badge}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{c.name}</span>
                              <span style={{ fontSize: "10px", color: layer.color, fontWeight: 500 }}>— {c.role}</span>
                            </div>
                            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px", lineHeight: "1.5" }}>{c.reason}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI PIPELINE TAB */}
        {tab === "ai" && (
          <div>
            <div style={{
              background: "#faf5ff", border: "1px solid #d8b4fe",
              borderRadius: "10px", padding: "12px 16px",
              fontSize: "12px", color: "#6b21a8", marginBottom: "20px",
            }}>
              🧠 Semua fitur AI ini bisa dibangun dengan <strong>OpenAI API + prompt engineering yang baik</strong>. Tidak perlu ML engineer atau custom model training.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {aiPipeline.map((pipe, i) => (
                <div key={i} style={{
                  background: "#fff", border: "1px solid #e2e8f0",
                  borderRadius: "12px", overflow: "hidden",
                  borderLeft: `4px solid ${pipe.color}`,
                }}>
                  <div
                    style={{
                      padding: "14px 18px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "12px",
                    }}
                    onClick={() => setOpenStep(openStep === i ? null : i)}
                  >
                    <span style={{
                      fontSize: "10px", fontWeight: 700, color: pipe.color,
                      background: `${pipe.color}18`,
                      padding: "3px 8px", borderRadius: "20px",
                      border: `1px solid ${pipe.color}44`,
                    }}>STEP {pipe.step}</span>
                    <span style={{ fontSize: "18px" }}>{pipe.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{pipe.title}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{pipe.desc}</div>
                    </div>
                    <span style={{ color: "#94a3b8" }}>{openStep === i ? "▲" : "▼"}</span>
                  </div>

                  {openStep === i && (
                    <div style={{ padding: "0 18px 16px", borderTop: "1px solid #f1f5f9" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "14px" }}>
                        <div>
                          <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "10px" }}>IMPLEMENTATION STEPS</div>
                          {pipe.flow.map((f, fi) => (
                            <div key={fi} style={{
                              display: "flex", gap: "8px", marginBottom: "8px",
                            }}>
                              <span style={{
                                minWidth: "18px", height: "18px",
                                background: pipe.color, color: "#fff",
                                borderRadius: "50%", fontSize: "9px", fontWeight: 700,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                flexShrink: 0, marginTop: "1px",
                              }}>{fi + 1}</span>
                              <span style={{ fontSize: "11px", color: "#475569", lineHeight: "1.6" }}>{f}</span>
                            </div>
                          ))}
                        </div>
                        <div>
                          <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "10px" }}>CODE SNIPPET</div>
                          <div style={{
                            background: "#0f172a", borderRadius: "8px",
                            padding: "14px", fontSize: "10px",
                            color: "#94a3b8", fontFamily: "'Fira Code', 'Courier New', monospace",
                            lineHeight: "1.8", overflowX: "auto",
                            whiteSpace: "pre",
                          }}>{pipe.code}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOLDER STRUCTURE TAB */}
        {tab === "folder" && (
          <div>
            <div style={{
              background: "#fff", border: "1px solid #e2e8f0",
              borderRadius: "12px", padding: "20px",
              marginBottom: "20px",
            }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                📁 Struktur Folder (Monorepo — 1 Repo Semua)
              </div>
              <pre style={{
                background: "#0f172a", borderRadius: "10px",
                padding: "20px", fontSize: "11px",
                color: "#94a3b8", fontFamily: "'Fira Code', 'Courier New', monospace",
                lineHeight: "1.9", overflow: "auto", margin: 0,
              }}>{folderStructure}</pre>
            </div>

            {/* Key Design Decisions */}
            <div>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>
                🔑 Keputusan Desain Penting
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { title: "lib/ai/ terpisah dari API routes", color: COLORS.purple, desc: "Logic AI di lib/ bisa di-test tanpa HTTP. Mudah refactor jika mau pindah provider (e.g. dari OpenAI ke Gemini)." },
                  { title: "app/api/ sebagai thin controller", color: COLORS.blue, desc: "API routes hanya handle HTTP concerns (auth check, parse body, send response). Business logic ada di lib/." },
                  { title: "Prisma schema sebagai source of truth", color: COLORS.green, desc: "Satu schema.prisma mendefinisikan semua tabel. TypeScript types di-generate otomatis. Tidak ada manual SQL." },
                  { title: "Supabase RLS untuk security", color: COLORS.amber, desc: "Row Level Security di database — siswa hanya bisa akses data miliknya, tanpa logic di aplikasi. Security by default." },
                ].map((d, i) => (
                  <div key={i} style={{
                    background: "#fff", border: `1px solid ${d.color}33`,
                    borderLeft: `4px solid ${d.color}`,
                    borderRadius: "8px", padding: "14px",
                  }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "6px" }}>{d.title}</div>
                    <div style={{ fontSize: "11px", color: "#64748b", lineHeight: "1.6" }}>{d.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DEPLOYMENT TAB */}
        {tab === "deploy" && (
          <div>
            {/* Timeline */}
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                🗓️ Roadmap Development (3 Developer, 1 Bulan)
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px" }}>
                {deploySteps.map((phase, i) => (
                  <div key={i} style={{
                    background: "#fff", border: `1px solid ${phase.color}33`,
                    borderRadius: "10px", padding: "14px",
                    borderTop: `3px solid ${phase.color}`,
                  }}>
                    <div style={{ fontSize: "9px", color: phase.color, fontWeight: 700, letterSpacing: "1px", marginBottom: "4px" }}>{phase.phase}</div>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginBottom: "10px" }}>{phase.title}</div>
                    {phase.steps.map((s, si) => (
                      <div key={si} style={{
                        fontSize: "10px", color: "#64748b", padding: "4px 0",
                        borderBottom: "1px solid #f8fafc", lineHeight: "1.5",
                        display: "flex", gap: "6px",
                      }}>
                        <span style={{ color: phase.color, flexShrink: 0 }}>›</span>
                        {s}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Table */}
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                💰 Estimasi Biaya (Sangat Terjangkau)
              </h3>
              <div style={{
                background: "#fff", border: "1px solid #e2e8f0",
                borderRadius: "12px", overflow: "hidden",
              }}>
                <div style={{
                  display: "grid", gridTemplateColumns: "1fr 1fr 1fr 2fr",
                  padding: "10px 16px",
                  background: "#f8fafc", borderBottom: "1px solid #e2e8f0",
                  fontSize: "10px", fontWeight: 700, color: "#64748b",
                  letterSpacing: "0.5px",
                }}>
                  <span>SERVICE</span><span>PLAN</span><span>BIAYA</span><span>CATATAN</span>
                </div>
                {costEstimate.map((item, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "1fr 1fr 1fr 2fr",
                    padding: "10px 16px",
                    borderBottom: i < costEstimate.length - 1 ? "1px solid #f1f5f9" : "none",
                    fontSize: "11px", alignItems: "center",
                  }}>
                    <span style={{ fontWeight: 700, color: "#0f172a" }}>{item.service}</span>
                    <span style={{ color: "#64748b" }}>{item.plan}</span>
                    <span style={{ color: "#22c55e", fontWeight: 700 }}>{item.cost}</span>
                    <span style={{ color: "#94a3b8", fontSize: "10px" }}>{item.note}</span>
                  </div>
                ))}
                <div style={{
                  display: "grid", gridTemplateColumns: "1fr 1fr 1fr 2fr",
                  padding: "12px 16px",
                  background: "#f0fdf4", borderTop: "2px solid #86efac",
                  fontSize: "11px",
                }}>
                  <span style={{ fontWeight: 800, color: "#0f172a" }}>TOTAL MVP</span>
                  <span></span>
                  <span style={{ fontWeight: 800, color: "#16a34a", fontSize: "14px" }}>Rp 0 / bln</span>
                  <span style={{ color: "#166534", fontSize: "10px" }}>Sampai ~100 user aktif. Upgrade bertahap sesuai growth.</span>
                </div>
              </div>
            </div>

            {/* When to Scale */}
            <div>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>
                📈 Kapan Perlu Upgrade / Scale?
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { trigger: "> 500 user aktif harian", action: "Upgrade Supabase Pro + Vercel Pro", color: COLORS.blue },
                  { trigger: "> $50/bln OpenAI cost", action: "Explore GPT-4o-mini untuk fitur non-kritis", color: COLORS.purple },
                  { trigger: "API response > 2 detik", action: "Tambah Upstash Redis untuk caching agresif", color: COLORS.amber },
                  { trigger: "> 5000 user, tim > 5 orang", action: "Extract AI service menjadi dedicated Python service", color: COLORS.green },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: "#fff", border: "1px solid #e2e8f0",
                    borderRadius: "8px", padding: "12px",
                    display: "flex", gap: "10px", alignItems: "flex-start",
                  }}>
                    <span style={{ fontSize: "18px" }}>📊</span>
                    <div>
                      <div style={{ fontSize: "11px", color: "#ef4444", fontWeight: 600, marginBottom: "3px" }}>Trigger: {s.trigger}</div>
                      <div style={{ fontSize: "11px", color: "#475569" }}>→ {s.action}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
