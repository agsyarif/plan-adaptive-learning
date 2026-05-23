import { useState } from "react";

const options = [
  {
    id: "nestjs-react",
    label: "NestJS + React",
    tag: "Pilihan Kamu",
    tagColor: "#3b82f6",
    icon: "🏗️",
    verdict: "SOLID",
    verdictColor: "#3b82f6",
    score: { dx: 4, perf: 4, ai: 3, scale: 5, learn: 3 },
    backend: { name: "NestJS", lang: "TypeScript", style: "Opinionated / Modular" },
    frontend: { name: "React + Vite", lang: "TypeScript", style: "SPA / Flexible" },
    pros: [
      "Struktur modul sangat terorganisir — cocok untuk tim",
      "TypeScript end-to-end, type sharing dengan shared lib",
      "DI (Dependency Injection) bagus untuk testability",
      "Guard + Interceptor = RBAC dan logging bersih",
      "WebSocket built-in untuk realtime session",
      "Swagger auto-generate dari decorator",
      "Scale ke microservice kalau suatu saat butuh",
    ],
    cons: [
      "Boilerplate paling banyak — module/controller/service/dto per fitur",
      "Kurva belajar tinggi jika belum kenal Angular pattern",
      "Terasa 'over-engineered' untuk API sederhana",
      "Cold start lambat di serverless (tidak cocok di Lambda/Edge)",
    ],
    bestFor: "Tim yang disiplin dengan struktur besar, familiar TypeScript OOP",
    notFor: "Tim kecil yang butuh gerak cepat di awal",
    aiNote: "Integrasi AI via OpenAI SDK atau LangChain.js — lancar",
  },
  {
    id: "hono-react",
    label: "Hono + React",
    tag: "Rekomendasi #1",
    tagColor: "#f59e0b",
    icon: "⚡",
    verdict: "TERBAIK untuk indie",
    verdictColor: "#f59e0b",
    score: { dx: 5, perf: 5, ai: 4, scale: 4, learn: 5 },
    backend: { name: "Hono", lang: "TypeScript", style: "Minimal / Ultra-fast" },
    frontend: { name: "React + Vite", lang: "TypeScript", style: "SPA / Flexible" },
    pros: [
      "API router paling simpel — mirip Express tapi 3x lebih cepat",
      "Multiplatform: jalan di Node.js, Bun, Deno, Cloudflare Workers",
      "Boilerplate minimal — 1 file bisa jadi API berfungsi",
      "Zod validation built-in via @hono/zod-validator",
      "Deploy di Cloudflare Workers = gratis + edge global",
      "TypeScript first, RPC client bisa generate type dari server",
      "Learning curve hampir nol untuk yang sudah kenal Express",
    ],
    cons: [
      "Tidak se-opinionated NestJS — butuh disiplin tim untuk struktur",
      "Ekosistem lebih muda, plugin lebih sedikit",
      "DI harus manual atau pakai library tambahan",
      "Belum banyak tutorial Indonesia",
    ],
    bestFor: "Tim kecil yang mau produktif cepat dengan performa tinggi",
    notFor: "Tim yang butuh struktur enterprise dari hari pertama",
    aiNote: "Hono + LangChain.js + Vercel AI SDK — kombinasi paling smooth saat ini",
  },
  {
    id: "fastapi-react",
    label: "FastAPI + React",
    tag: "Rekomendasi #2",
    tagColor: "#10b981",
    icon: "🐍",
    verdict: "TERBAIK jika AI-heavy",
    verdictColor: "#10b981",
    score: { dx: 4, perf: 4, ai: 5, scale: 4, learn: 4 },
    backend: { name: "FastAPI", lang: "Python", style: "Modern / Async" },
    frontend: { name: "React + Vite", lang: "TypeScript", style: "SPA / Flexible" },
    pros: [
      "Python = akses penuh ekosistem AI: LangChain, HuggingFace, spaCy, pyArabic",
      "LangChain langsung di backend — RAG pipeline lebih powerful",
      "AraBERT, IndoBERT bisa jalan langsung tanpa API external",
      "Swagger/OpenAPI auto-generate dari type hints Python",
      "Async/await native, performa sangat baik untuk I/O bound",
      "pyArabic untuk analisis teks Arab (tajwid, diacritics)",
      "Bisa tambah ML model custom tanpa vendor lock-in",
    ],
    cons: [
      "Dua bahasa (Python + TypeScript) — butuh tim yang versatile",
      "Tidak bisa share type antara frontend dan backend",
      "Deployment lebih kompleks (butuh Python runtime terpisah)",
      "Lebih mahal di hosting dibanding Node.js serverless",
    ],
    bestFor: "Tim dengan Python background, AI adalah core product",
    notFor: "Tim pure JavaScript/TypeScript yang tidak familiar Python",
    aiNote: "TERKUAT untuk AI — LangChain, HuggingFace, custom model semua available",
  },
  {
    id: "express-react",
    label: "Express + React",
    tag: "Klasik",
    tagColor: "#64748b",
    icon: "🛤️",
    verdict: "FAMILIAR",
    verdictColor: "#64748b",
    score: { dx: 3, perf: 3, ai: 3, scale: 3, learn: 5 },
    backend: { name: "Express.js", lang: "TypeScript", style: "Minimal / Flexible" },
    frontend: { name: "React + Vite", lang: "TypeScript", style: "SPA / Flexible" },
    pros: [
      "Paling banyak tutorial dan referensi",
      "Ekosistem middleware paling kaya",
      "Semua developer Node.js familiar",
      "Fleksibel total — bisa struktur sesuka hati",
    ],
    cons: [
      "Terlalu fleksibel — tanpa disiplin, jadi spaghetti code",
      "Tidak TypeScript-first, perlu banyak setup manual",
      "Tidak ada opini soal struktur — setiap dev bisa beda gaya",
      "Performa kalah dari Hono dan Fastify",
      "Error handling tidak konsisten tanpa framework tambahan",
    ],
    bestFor: "Proof of concept, solo dev, proyek kecil sederhana",
    notFor: "Tim 2-3 orang yang butuh konsistensi kode jangka panjang",
    aiNote: "Bisa, tapi tidak ada keunggulan dibanding Hono",
  },
];

const scoreLabel = { dx: "Dev Experience", perf: "Performance", ai: "AI Readiness", scale: "Scalability", learn: "Easy to Learn" };

const finalRec = {
  primary: {
    combo: "NestJS (Backend) + React Vite (Frontend)",
    why: "Karena kamu sudah menyebutkan ini sebagai rencana, dan ini VALID untuk PAI Learning System. Strukturnya mendukung growth dan konsistensi tim.",
    setup: [
      { name: "Monorepo dengan Turborepo/pnpm workspaces", desc: "apps/frontend (React Vite) + apps/backend (NestJS) + packages/shared (types, zod schemas)" },
      { name: "Shared TypeScript types", desc: "packages/shared berisi Zod schema dan DTO types — di-share antara FE dan BE, no more type mismatch" },
      { name: "NestJS modules per domain", desc: "AuthModule, ChatbotModule, AssessmentModule, ContentModule, AnalyticsModule — clean separation" },
      { name: "Prisma di NestJS", desc: "PrismaService sebagai singleton provider, type-safe queries di semua modul" },
      { name: "React Query di Frontend", desc: "Server state management, caching otomatis, stale-while-revalidate untuk UX smooth" },
    ]
  }
};

const monorepoStructure = `pai-learning/                    ← Root monorepo
├── apps/
│   ├── frontend/                 ← React + Vite
│   │   ├── src/
│   │   │   ├── pages/            ← Route pages
│   │   │   ├── components/       ← UI components
│   │   │   ├── hooks/            ← Custom hooks + React Query
│   │   │   ├── services/         ← API call functions (axios)
│   │   │   └── stores/           ← Zustand global state
│   │   └── vite.config.ts
│   │
│   └── backend/                  ← NestJS
│       ├── src/
│       │   ├── modules/
│       │   │   ├── auth/          ← AuthModule (JWT, RBAC, Guards)
│       │   │   ├── chatbot/       ← ChatbotModule (AI RAG pipeline)
│       │   │   ├── assessment/    ← AssessmentModule (adaptive test)
│       │   │   ├── content/       ← ContentModule (materi PAI)
│       │   │   ├── analytics/     ← AnalyticsModule (laporan)
│       │   │   └── speech/        ← SpeechModule (Whisper tilawah)
│       │   ├── common/
│       │   │   ├── guards/        ← RolesGuard, JwtAuthGuard
│       │   │   ├── interceptors/  ← LoggingInterceptor, TransformInterceptor
│       │   │   ├── decorators/    ← @Roles(), @CurrentUser()
│       │   │   └── filters/       ← GlobalExceptionFilter
│       │   ├── prisma/            ← PrismaService (singleton)
│       │   └── main.ts
│       └── nest-cli.json
│
└── packages/
    └── shared/                   ← Shared antara FE & BE
        ├── types/                ← TypeScript interfaces
        │   ├── auth.types.ts
        │   ├── assessment.types.ts
        │   └── chat.types.ts
        └── validators/           ← Zod schemas (reused FE & BE)
            ├── auth.schema.ts
            └── assessment.schema.ts`;

const nestModule = `// modules/chatbot/chatbot.module.ts
@Module({
  imports: [PrismaModule, ConfigModule],
  controllers: [ChatbotController],
  providers: [
    ChatbotService,      // Business logic
    RagService,          // RAG pipeline
    EmbeddingService,    // Vector operations
  ],
})
export class ChatbotModule {}

// modules/chatbot/chatbot.controller.ts
@Controller('chatbot')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChatbotController {
  @Post('message')
  @Roles(Role.STUDENT)
  @Sse()                          // Server-Sent Events untuk streaming
  async sendMessage(
    @Body() dto: SendMessageDto,   // Zod validated
    @CurrentUser() user: User,
  ) {
    return this.chatbotService.streamResponse(dto, user);
  }
}

// modules/chatbot/chatbot.service.ts
@Injectable()
export class ChatbotService {
  constructor(
    private prisma: PrismaService,
    private rag: RagService,
  ) {}

  async streamResponse(dto: SendMessageDto, user: User) {
    const context = await this.rag.retrieve(dto.message);
    return this.openai.streamChat({ context, user, message: dto.message });
  }
}`;

const ScoreBar = ({ value, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <div style={{ width: "80px", height: "6px", background: "#f1f5f9", borderRadius: "3px", overflow: "hidden" }}>
      <div style={{ width: `${value * 20}%`, height: "100%", background: color, borderRadius: "3px", transition: "width 0.5s" }} />
    </div>
    <span style={{ fontSize: "9px", color: "#94a3b8" }}>{value}/5</span>
  </div>
);

export default function StackComparison() {
  const [selected, setSelected] = useState("nestjs-react");
  const [showMonorepo, setShowMonorepo] = useState(false);

  const active = options.find(o => o.id === selected);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: "#1e293b" }}>

      {/* Header */}
      <div style={{
        background: "#fff", borderBottom: "1px solid #e2e8f0",
        padding: "20px 28px",
      }}>
        <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>ANALISIS STACK — 2-3 DEVELOPER INDIE</div>
        <h1 style={{ fontSize: "20px", fontWeight: 800, margin: "0 0 4px", color: "#0f172a" }}>
          Frontend & Backend Separated Stack
        </h1>
        <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>
          Perbandingan 4 kombinasi stack untuk PAI Learning System dengan AI features
        </p>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: "1000px", margin: "0 auto" }}>

        {/* Option Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "24px" }}>
          {options.map(opt => (
            <div key={opt.id} onClick={() => setSelected(opt.id)} style={{
              background: "#fff",
              border: `2px solid ${selected === opt.id ? opt.tagColor : "#e2e8f0"}`,
              borderRadius: "12px", padding: "14px",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: selected === opt.id ? `0 0 0 3px ${opt.tagColor}18` : "none",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <span style={{ fontSize: "24px" }}>{opt.icon}</span>
                <span style={{
                  fontSize: "8px", padding: "2px 6px", borderRadius: "20px",
                  background: `${opt.tagColor}18`, color: opt.tagColor,
                  border: `1px solid ${opt.tagColor}44`, fontWeight: 700,
                  whiteSpace: "nowrap",
                }}>{opt.tag}</span>
              </div>
              <div style={{ fontSize: "13px", fontWeight: 800, color: "#0f172a", marginBottom: "3px" }}>{opt.label}</div>
              <div style={{ fontSize: "9px", color: "#94a3b8", marginBottom: "10px" }}>
                {opt.backend.name} · {opt.frontend.name}
              </div>
              <div style={{
                fontSize: "10px", fontWeight: 700, color: opt.verdictColor,
                background: `${opt.verdictColor}12`,
                padding: "3px 8px", borderRadius: "6px",
                display: "inline-block",
              }}>{opt.verdict}</div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {active && (
          <div style={{
            background: "#fff", border: `1px solid ${active.tagColor}33`,
            borderRadius: "16px", padding: "24px",
            borderTop: `4px solid ${active.tagColor}`,
            marginBottom: "24px",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>

              {/* Pros & Cons */}
              <div style={{ gridColumn: "span 2" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: "#22c55e", letterSpacing: "1px", marginBottom: "10px" }}>
                      ✅ KELEBIHAN
                    </div>
                    {active.pros.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: "7px", marginBottom: "7px" }}>
                        <span style={{ color: "#22c55e", flexShrink: 0, fontSize: "12px" }}>›</span>
                        <span style={{ fontSize: "11px", color: "#374151", lineHeight: "1.5" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: "#ef4444", letterSpacing: "1px", marginBottom: "10px" }}>
                      ❌ KEKURANGAN
                    </div>
                    {active.cons.map((c, i) => (
                      <div key={i} style={{ display: "flex", gap: "7px", marginBottom: "7px" }}>
                        <span style={{ color: "#ef4444", flexShrink: 0, fontSize: "12px" }}>›</span>
                        <span style={{ fontSize: "11px", color: "#374151", lineHeight: "1.5" }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div style={{
                    background: "#f0fdf4", border: "1px solid #86efac",
                    borderRadius: "8px", padding: "10px",
                  }}>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: "#16a34a", marginBottom: "4px" }}>👍 TERBAIK UNTUK</div>
                    <div style={{ fontSize: "11px", color: "#166534" }}>{active.bestFor}</div>
                  </div>
                  <div style={{
                    background: "#fef2f2", border: "1px solid #fca5a5",
                    borderRadius: "8px", padding: "10px",
                  }}>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: "#dc2626", marginBottom: "4px" }}>👎 KURANG COCOK</div>
                    <div style={{ fontSize: "11px", color: "#991b1b" }}>{active.notFor}</div>
                  </div>
                </div>
              </div>

              {/* Scores + AI Note */}
              <div>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "12px" }}>
                  SKOR PENILAIAN
                </div>
                {Object.entries(active.score).map(([key, val]) => (
                  <div key={key} style={{ marginBottom: "10px" }}>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginBottom: "3px" }}>{scoreLabel[key]}</div>
                    <ScoreBar value={val} color={active.tagColor} />
                  </div>
                ))}

                <div style={{
                  marginTop: "16px",
                  background: `${active.tagColor}0f`,
                  border: `1px solid ${active.tagColor}33`,
                  borderRadius: "8px", padding: "12px",
                }}>
                  <div style={{ fontSize: "9px", fontWeight: 700, color: active.tagColor, marginBottom: "6px" }}>🤖 AI READINESS</div>
                  <div style={{ fontSize: "11px", color: "#374151", lineHeight: "1.6" }}>{active.aiNote}</div>
                </div>

                <div style={{ marginTop: "12px" }}>
                  <div style={{ fontSize: "10px", color: "#94a3b8", marginBottom: "6px" }}>STACK DETAIL</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {[
                      { label: "Backend", val: `${active.backend.name} (${active.backend.lang})` },
                      { label: "Style", val: active.backend.style },
                      { label: "Frontend", val: active.frontend.name },
                    ].map((s, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "10px" }}>
                        <span style={{ color: "#94a3b8" }}>{s.label}</span>
                        <span style={{ color: "#374151", fontWeight: 600 }}>{s.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Final Recommendation */}
        <div style={{
          background: "linear-gradient(135deg, #eff6ff, #f0fdf4)",
          border: "2px solid #3b82f6",
          borderRadius: "16px", padding: "24px",
          marginBottom: "24px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <span style={{ fontSize: "24px" }}>🎯</span>
            <div>
              <div style={{ fontSize: "10px", fontWeight: 700, color: "#3b82f6", letterSpacing: "1px" }}>REKOMENDASI FINAL</div>
              <div style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a" }}>
                {finalRec.primary.combo}
              </div>
            </div>
          </div>

          <div style={{
            background: "#fff", borderRadius: "10px",
            padding: "14px 18px", marginBottom: "16px",
            border: "1px solid #dbeafe",
          }}>
            <div style={{ fontSize: "11px", color: "#1e40af", lineHeight: "1.7" }}>
              ✅ <strong>Rencana kamu valid dan solid.</strong> NestJS + React adalah kombinasi profesional yang banyak dipakai di production. Strukturnya sangat mendukung growth jangka panjang dan konsistensi antar developer.
              <br /><br />
              💡 <strong>Satu saran penting:</strong> gunakan <strong>Monorepo (Turborepo)</strong> agar bisa berbagi TypeScript types dan Zod schema antara frontend dan backend — ini menghilangkan bug paling umum di separated stack: <em>type mismatch antara API response dan frontend expectation.</em>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {finalRec.primary.setup.map((s, i) => (
              <div key={i} style={{
                background: "#fff", border: "1px solid #dbeafe",
                borderRadius: "8px", padding: "12px",
                display: "flex", gap: "10px",
              }}>
                <div style={{
                  minWidth: "24px", height: "24px",
                  background: "#3b82f6", color: "#fff",
                  borderRadius: "50%", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "10px", fontWeight: 700, flexShrink: 0,
                }}>{i + 1}</div>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginBottom: "3px" }}>{s.name}</div>
                  <div style={{ fontSize: "10px", color: "#64748b", lineHeight: "1.5" }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monorepo Structure */}
        <div style={{ marginBottom: "24px" }}>
          <button
            onClick={() => setShowMonorepo(!showMonorepo)}
            style={{
              width: "100%", padding: "14px 20px",
              background: "#fff", border: "1px solid #e2e8f0",
              borderRadius: "12px", cursor: "pointer",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              fontFamily: "inherit", transition: "all 0.2s",
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "18px" }}>📁</span>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>Struktur Monorepo (NestJS + React + Shared)</div>
                <div style={{ fontSize: "10px", color: "#64748b" }}>Turborepo + pnpm workspaces — 1 repo, 2 app, 1 shared package</div>
              </div>
            </div>
            <span style={{ color: "#94a3b8" }}>{showMonorepo ? "▲ Tutup" : "▼ Lihat"}</span>
          </button>

          {showMonorepo && (
            <div style={{
              background: "#fff", border: "1px solid #e2e8f0",
              borderTop: "none", borderRadius: "0 0 12px 12px",
              padding: "20px",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "10px" }}>FOLDER STRUCTURE</div>
                  <pre style={{
                    background: "#0f172a", borderRadius: "10px",
                    padding: "16px", fontSize: "10px",
                    color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                    lineHeight: "1.8", overflow: "auto", margin: 0,
                  }}>{monorepoStructure}</pre>
                </div>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "10px" }}>NESTJS MODULE PATTERN</div>
                  <pre style={{
                    background: "#0f172a", borderRadius: "10px",
                    padding: "16px", fontSize: "10px",
                    color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                    lineHeight: "1.8", overflow: "auto", margin: 0,
                  }}>{nestModule}</pre>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Comparison Table */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>📊 Tabel Perbandingan Cepat</div>
          </div>
          <div style={{ overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ padding: "10px 16px", textAlign: "left", color: "#64748b", fontWeight: 600, fontSize: "10px" }}>ASPEK</th>
                  {options.map(o => (
                    <th key={o.id} style={{ padding: "10px 16px", textAlign: "center", color: o.tagColor, fontWeight: 700, fontSize: "10px" }}>{o.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Struktur Kode", vals: ["⭐⭐⭐⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐"] },
                  { label: "Kecepatan Dev Awal", vals: ["⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐"] },
                  { label: "AI Integration", vals: ["⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐"] },
                  { label: "TypeScript DX", vals: ["⭐⭐⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐", "⭐⭐⭐"] },
                  { label: "Deploy Simplicity", vals: ["⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐"] },
                  { label: "Long-term Scale", vals: ["⭐⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐"] },
                  { label: "Cocok Tim 2-3 Orang", vals: ["✅ Ya", "✅ Sangat", "✅ Ya (Python)", "⚠️ Cukup"] },
                ].map((row, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #f1f5f9", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                    <td style={{ padding: "10px 16px", color: "#374151", fontWeight: 600 }}>{row.label}</td>
                    {row.vals.map((v, vi) => (
                      <td key={vi} style={{
                        padding: "10px 16px", textAlign: "center", color: "#374151",
                        fontWeight: vi === 0 ? 700 : 400,
                        background: vi === 0 ? "#eff6ff" : "transparent",
                      }}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
