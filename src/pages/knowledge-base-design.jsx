import { useState } from "react";

const TABS = [
  { id: "concept", label: "💡 Konsep RAG" },
  { id: "scope", label: "🔐 Scope & Akses" },
  { id: "scenario", label: "🧪 Skenario Nyata" },
  { id: "schema", label: "🗄️ Schema Data" },
  { id: "flow", label: "⚙️ RAG Query Flow" },
];

const scopeLevels = [
  {
    id: "global",
    level: "Level 1",
    name: "GLOBAL",
    icon: "🌐",
    color: "#6366f1",
    bg: "#eef2ff",
    border: "#a5b4fc",
    who: "Admin / Sistem",
    desc: "Materi resmi kurikulum Kemenag/Kemendikbud. Standar nasional, berlaku untuk semua.",
    examples: ["KI-KD Fiqih kelas 7-12", "Silabus PAI resmi", "Glosarium istilah Islam", "Panduan ibadah standar"],
    canWrite: ["Admin"],
    canRead: ["Semua user"],
    sharing: "OTOMATIS SHARED ke semua mapel & guru",
    ragWeight: "Bobot tinggi — selalu disertakan dalam retrieval",
  },
  {
    id: "subject",
    level: "Level 2",
    name: "SUBJECT POOL",
    icon: "📚",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    border: "#7dd3fc",
    who: "Semua Guru Mapel yang sama",
    desc: "Pool bersama antar guru dalam satu mata pelajaran. Guru bisa contribute, bisa consume.",
    examples: ["Modul Fiqih Ibadah (dibuat Guru A)", "Bank soal Fiqih Muamalah (Guru B)", "Rangkuman bab oleh Guru C", "Materi pengayaan kolektif"],
    canWrite: ["Guru mapel terkait + approval Koordinator"],
    canRead: ["Semua guru mapel + siswa mereka"],
    sharing: "SHARING OPT-IN — guru publish ke pool mapel",
    ragWeight: "Bobot sedang — disertakan jika relevan dengan query",
  },
  {
    id: "teacher",
    level: "Level 3",
    name: "TEACHER PRIVATE",
    icon: "👩‍🏫",
    color: "#f59e0b",
    bg: "#fffbeb",
    border: "#fcd34d",
    who: "Guru individual",
    desc: "Materi privat milik guru. Hanya siswa yang terdaftar di kelas guru tersebut yang bisa dapat manfaatnya.",
    examples: ["Catatan pengajaran personal", "Materi tambahan kelas", "Draft modul belum publish", "Konteks lokal / kearifan lokal"],
    canWrite: ["Guru pemilik saja"],
    canRead: ["Guru + siswa kelas guru ini"],
    sharing: "TIDAK SHARING — kecuali guru publish ke Subject Pool",
    ragWeight: "Bobot sedang — hanya aktif untuk siswa guru ini",
  },
  {
    id: "class",
    level: "Level 4",
    name: "CLASS SPECIFIC",
    icon: "🏫",
    color: "#10b981",
    bg: "#f0fdf4",
    border: "#6ee7b7",
    who: "Guru untuk kelas tertentu",
    desc: "Materi yang di-assign ke kelas spesifik. Bisa berbeda antar kelas meski gurunya sama.",
    examples: ["Ringkasan diskusi kelas 9A", "PR dan pembahasan kelas 10B", "Catatan remedial kelas tertentu", "Materi differensiasi per kelas"],
    canWrite: ["Guru kelas tersebut"],
    canRead: ["Siswa kelas terdaftar saja"],
    sharing: "TIDAK SHARING — terisolasi per kelas",
    ragWeight: "Bobot tinggi untuk siswa kelas ini — kontekstual",
  },
];

const scenarios = [
  {
    title: "Skenario A: 2 Guru Fiqih, Beda Kelas",
    icon: "👩‍🏫👨‍🏫",
    color: "#6366f1",
    actors: [
      { name: "Guru Aisyah", mapel: "Fiqih", kelas: "Kelas 9A & 9B" },
      { name: "Guru Budi", mapel: "Fiqih", kelas: "Kelas 10A & 10B" },
    ],
    question: "Siswa kelas 9A tanya ke AI: 'Jelaskan hukum shalat Jumat'",
    ragQuery: [
      { scope: "GLOBAL", included: true, reason: "KI-KD Fiqih resmi → SELALU masuk" },
      { scope: "SUBJECT POOL", included: true, reason: "Modul Fiqih Ibadah yang Guru Budi publish ke pool → IKUT MASUK" },
      { scope: "Guru Aisyah (Teacher)", included: true, reason: "Materi Aisyah → masuk karena siswa adalah siswa Aisyah" },
      { scope: "Guru Budi (Teacher Private)", included: false, reason: "Draft Budi yang belum dipublish → TIDAK MASUK" },
      { scope: "Kelas 10A", included: false, reason: "Kelas Budi → TIDAK MASUK, siswa beda kelas" },
    ],
    insight: "Siswa 9A dapat manfaat dari materi Budi HANYA jika Budi publish ke Subject Pool. Materi privat Budi tidak bocor ke siswa lain.",
  },
  {
    title: "Skenario B: Guru Upload Materi Baru",
    icon: "📤",
    color: "#0ea5e9",
    actors: [
      { name: "Guru Aisyah", mapel: "Fiqih", kelas: "Kelas 9A" },
    ],
    question: "Aisyah upload modul 'Fiqih Zakat Kontemporer'",
    ragQuery: [
      { scope: "Simpan sebagai TEACHER PRIVATE", included: true, reason: "Default → hanya siswa Aisyah yang bisa dapat" },
      { scope: "Publish ke SUBJECT POOL", included: true, reason: "Aisyah klik 'Bagikan ke Guru Fiqih' → perlu approval Koordinator" },
      { scope: "Pending Approval", included: false, reason: "Sebelum disetujui Koordinator → belum masuk Subject Pool RAG" },
      { scope: "Setelah Approved", included: true, reason: "Semua guru & siswa Fiqih bisa dapat manfaatnya" },
    ],
    insight: "Ada mekanisme approval sebelum masuk Subject Pool. Mencegah konten tidak terstandar masuk ke RAG bersama.",
  },
  {
    title: "Skenario C: Siswa Pindah Kelas / Guru",
    icon: "🔄",
    color: "#10b981",
    actors: [
      { name: "Ahmad (Siswa)", mapel: "Fiqih", kelas: "Pindah dari 9A ke 9B (ganti guru)" },
    ],
    question: "Ahmad pindah dari kelas Guru Aisyah ke kelas Guru Budi",
    ragQuery: [
      { scope: "GLOBAL", included: true, reason: "Tidak berubah — tetap dapat akses" },
      { scope: "SUBJECT POOL", included: true, reason: "Tidak berubah — tetap dapat akses pool Fiqih" },
      { scope: "Guru Aisyah (lama)", included: false, reason: "Sudah tidak terdaftar → akses dicabut otomatis" },
      { scope: "Guru Budi (baru)", included: true, reason: "Terdaftar di kelas Budi → dapat akses materi Budi" },
      { scope: "Riwayat belajar Ahmad", included: true, reason: "Learning history tetap terbawa — AI masih kenal profil Ahmad" },
    ],
    insight: "Saat siswa pindah kelas, sistem otomatis update scope akses. Riwayat belajar tidak hilang, hanya akses konten guru yang berubah.",
  },
];

const schemaSQL = `-- Tabel utama knowledge base untuk RAG
CREATE TABLE knowledge_chunks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content     TEXT NOT NULL,              -- Teks materi
  embedding   vector(1536),               -- OpenAI embedding
  
  -- SCOPE CONTROL ← Ini kunci utamanya
  scope       VARCHAR NOT NULL,           -- 'global' | 'subject' | 'teacher' | 'class'
  
  -- Kepemilikan & Konteks
  subject_id  UUID REFERENCES subjects(id),   -- Mata pelajaran
  teacher_id  UUID REFERENCES users(id),      -- Null jika scope = global
  class_id    UUID REFERENCES classes(id),    -- Null kecuali scope = class
  school_id   UUID REFERENCES schools(id),    -- Multi-tenant ready
  
  -- Metadata Pedagogis
  topic       VARCHAR,                    -- Topik spesifik (shalat, zakat, dll)
  grade_level INT,                        -- Jenjang kelas (7-12)
  bloom_level INT,                        -- C1-C6
  difficulty  INT DEFAULT 3,              -- 1-5
  
  -- Lifecycle
  status      VARCHAR DEFAULT 'draft',   -- draft | pending_approval | published | archived
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  created_by  UUID NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  
  -- Indexing
  metadata    JSONB DEFAULT '{}'         -- Fleksibel untuk metadata tambahan
);

-- Index untuk performa RAG query
CREATE INDEX ON knowledge_chunks USING ivfflat (embedding vector_cosine_ops);
CREATE INDEX ON knowledge_chunks (scope, subject_id, status);
CREATE INDEX ON knowledge_chunks (teacher_id, class_id);`;

const ragQuerySQL = `-- Fungsi RAG: ambil chunk relevan berdasarkan akses siswa
CREATE OR REPLACE FUNCTION match_knowledge_for_student(
  query_embedding vector(1536),
  p_student_id    UUID,
  match_count     INT DEFAULT 5
)
RETURNS TABLE (content TEXT, similarity FLOAT, scope VARCHAR)
LANGUAGE sql
AS $$
  WITH student_context AS (
    -- Ambil konteks siswa: teacher_id, class_id, subject_id mereka
    SELECT 
      e.teacher_id,
      e.class_id,
      c.subject_id,
      u.school_id
    FROM enrollments e
    JOIN classes c ON e.class_id = c.id
    JOIN users u ON u.id = p_student_id
    WHERE e.student_id = p_student_id
      AND e.is_active = true
  )
  SELECT 
    kc.content,
    1 - (kc.embedding <=> query_embedding) AS similarity,
    kc.scope
  FROM knowledge_chunks kc, student_context sc
  WHERE kc.status = 'published'
    AND kc.school_id = sc.school_id
    AND (
      -- Level 1: Global - semua bisa akses
      kc.scope = 'global'
      
      -- Level 2: Subject Pool - mapel yang sama
      OR (kc.scope = 'subject' AND kc.subject_id = sc.subject_id)
      
      -- Level 3: Teacher - guru siswa ini
      OR (kc.scope = 'teacher' AND kc.teacher_id = sc.teacher_id)
      
      -- Level 4: Class - kelas siswa ini
      OR (kc.scope = 'class' AND kc.class_id = sc.class_id)
    )
  ORDER BY similarity DESC
  LIMIT match_count;
$$;`;

export default function KnowledgeBaseDesign() {
  const [tab, setTab] = useState("concept");
  const [openScenario, setOpenScenario] = useState(0);
  const [openScope, setOpenScope] = useState("global");

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: "#1e293b" }}>

      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "20px 28px 0" }}>
        <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>KNOWLEDGE BASE & ACCESS CONTROL DESIGN</div>
        <h1 style={{ fontSize: "19px", fontWeight: 800, margin: "0 0 3px", color: "#0f172a" }}>
          Konsep RAG + Hak Akses Materi PAI
        </h1>
        <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 14px" }}>
          Multi-scope knowledge base — siapa bisa upload apa, siapa bisa dapat apa
        </p>
        <div style={{ display: "flex", gap: "2px" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "8px 14px", fontSize: "12px", background: "transparent",
              color: tab === t.id ? "#6366f1" : "#64748b",
              border: "none", borderBottom: tab === t.id ? "2px solid #6366f1" : "2px solid transparent",
              cursor: "pointer", fontFamily: "inherit",
              fontWeight: tab === t.id ? 600 : 400, transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: "980px", margin: "0 auto" }}>

        {/* CONCEPT TAB */}
        {tab === "concept" && (
          <div>
            {/* Core Confirmation */}
            <div style={{
              background: "linear-gradient(135deg, #ede9fe, #e0e7ff)",
              border: "2px solid #a5b4fc", borderRadius: "14px",
              padding: "20px 24px", marginBottom: "24px",
            }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "32px" }}>✅</span>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 800, color: "#3730a3", marginBottom: "8px" }}>
                    Benar! Semua jawaban AI harus berbasis RAG dari data yang tersedia
                  </div>
                  <div style={{ fontSize: "12px", color: "#4338ca", lineHeight: "1.8" }}>
                    AI Chatbot <strong>tidak boleh menjawab dari pengetahuan umum GPT</strong> untuk konten PAI. 
                    Setiap jawaban harus di-<em>ground</em> dari materi yang sudah diverifikasi dan diupload oleh guru/admin.
                    Ini penting untuk <strong>akurasi akidah dan fiqih</strong> — tidak boleh ada "halusinasi" AI soal hukum Islam.
                  </div>
                </div>
              </div>
            </div>

            {/* RAG Flow Visual */}
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                🔄 Bagaimana RAG Bekerja di Sistem Ini
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  {
                    step: "1", icon: "👨‍🏫", title: "Guru Upload Materi",
                    desc: "Guru upload modul, ringkasan, bank soal → sistem otomatis chunk & embed ke vector database",
                    color: "#f59e0b", note: "Input: PDF, Word, teks manual",
                  },
                  {
                    step: "2", icon: "🗄️", title: "Embedding & Simpan ke pgvector",
                    desc: "Setiap chunk teks dikonversi ke vector 1536 dimensi via OpenAI Embeddings, disimpan dengan metadata scope",
                    color: "#6366f1", note: "Metadata: scope, subject, teacher, grade, topik",
                  },
                  {
                    step: "3", icon: "🎓", title: "Siswa Tanya ke AI Chatbot",
                    desc: "Pertanyaan siswa diembed → similarity search ke chunks yang BOLEH diakses siswa tersebut (filter by scope)",
                    color: "#0ea5e9", note: "Query difilter berdasarkan: mapel + guru + kelas siswa",
                  },
                  {
                    step: "4", icon: "🔍", title: "Retrieve Chunks Relevan",
                    desc: "Ambil top-5 chunk paling mirip dari vector search. HANYA dari scope yang boleh diakses siswa",
                    color: "#10b981", note: "Global + Subject Pool + Teacher + Class milik siswa",
                  },
                  {
                    step: "5", icon: "🤖", title: "GPT Generate Jawaban Berbasis Konteks",
                    desc: "Chunks yang diambil dijadikan konteks prompt: 'Jawab HANYA berdasarkan materi ini, jangan tambah info lain'",
                    color: "#ef4444", note: "Jika tidak ada konteks relevan → AI jawab 'materi belum tersedia, tanyakan guru'",
                  },
                ].map((step, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "14px", alignItems: "flex-start",
                    background: "#fff", border: "1px solid #e2e8f0",
                    borderRadius: "10px", padding: "14px",
                    borderLeft: `4px solid ${step.color}`,
                  }}>
                    <div style={{
                      minWidth: "32px", height: "32px",
                      background: step.color, color: "#fff",
                      borderRadius: "50%", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 800, flexShrink: 0,
                    }}>{step.step}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <span style={{ fontSize: "16px" }}>{step.icon}</span>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{step.title}</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#475569", lineHeight: "1.6", marginBottom: "6px" }}>{step.desc}</div>
                      <span style={{
                        fontSize: "9px", padding: "2px 8px",
                        background: `${step.color}15`, color: step.color,
                        border: `1px solid ${step.color}44`, borderRadius: "20px",
                      }}>{step.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Decision */}
            <div style={{
              background: "#fff7ed", border: "1px solid #fed7aa",
              borderRadius: "10px", padding: "16px 20px",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#c2410c", marginBottom: "10px" }}>
                ⚠️ Keputusan Penting: AI HANYA boleh menjawab dari RAG
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#dc2626", marginBottom: "6px" }}>❌ JANGAN lakukan ini</div>
                  <div style={{ fontSize: "11px", color: "#7f1d1d", lineHeight: "1.7" }}>
                    Biarkan AI menjawab bebas dari GPT training data → rawan jawaban fiqih yang tidak sesuai mazhab yang diajarkan, atau pendapat kontroversial
                  </div>
                </div>
                <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#16a34a", marginBottom: "6px" }}>✅ Yang benar</div>
                  <div style={{ fontSize: "11px", color: "#14532d", lineHeight: "1.7" }}>
                    System prompt: "Kamu hanya boleh menjawab berdasarkan konteks materi berikut. Jika pertanyaan di luar konteks, katakan kepada siswa untuk bertanya langsung ke guru."
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCOPE TAB */}
        {tab === "scope" && (
          <div>
            <div style={{
              background: "#fff", border: "1px solid #e2e8f0",
              borderRadius: "12px", padding: "16px 20px",
              marginBottom: "20px",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "8px" }}>
                🏛️ Jawaban atas pertanyaan kamu: Sharing atau tidak?
              </div>
              <div style={{ fontSize: "12px", color: "#475569", lineHeight: "1.8" }}>
                <strong>Jawabannya: Tergantung scope yang dipilih guru.</strong> Sistem dirancang dengan <strong>4 level scope</strong> 
                yang memungkinkan sharing selektif. Guru Fiqih A bisa memilih: 
                materi ini untuk saya sendiri, atau saya bagikan ke semua guru Fiqih.
              </div>
            </div>

            {/* Scope Pyramid */}
            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                {scopeLevels.map(scope => (
                  <button key={scope.id} onClick={() => setOpenScope(scope.id)} style={{
                    flex: 1, padding: "10px 8px",
                    background: openScope === scope.id ? scope.bg : "#fff",
                    border: `2px solid ${openScope === scope.id ? scope.color : "#e2e8f0"}`,
                    borderRadius: "10px", cursor: "pointer",
                    fontFamily: "inherit", transition: "all 0.2s",
                    textAlign: "center",
                  }}>
                    <div style={{ fontSize: "20px", marginBottom: "4px" }}>{scope.icon}</div>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: openScope === scope.id ? scope.color : "#94a3b8" }}>
                      {scope.level}
                    </div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: openScope === scope.id ? scope.color : "#64748b" }}>
                      {scope.name}
                    </div>
                  </button>
                ))}
              </div>

              {/* Detail Panel */}
              {(() => {
                const s = scopeLevels.find(x => x.id === openScope);
                if (!s) return null;
                return (
                  <div style={{
                    background: s.bg, border: `2px solid ${s.border}`,
                    borderRadius: "12px", padding: "20px",
                  }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                          <span style={{ fontSize: "28px" }}>{s.icon}</span>
                          <div>
                            <div style={{ fontSize: "15px", fontWeight: 800, color: s.color }}>{s.name}</div>
                            <div style={{ fontSize: "11px", color: "#64748b" }}>Dikelola oleh: {s.who}</div>
                          </div>
                        </div>
                        <p style={{ fontSize: "12px", color: "#374151", lineHeight: "1.7", margin: "0 0 12px" }}>{s.desc}</p>
                        
                        <div style={{ marginBottom: "12px" }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>CONTOH KONTEN</div>
                          {s.examples.map((ex, i) => (
                            <div key={i} style={{ fontSize: "11px", color: "#475569", padding: "3px 0", display: "flex", gap: "6px" }}>
                              <span style={{ color: s.color }}>›</span> {ex}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div style={{ marginBottom: "12px" }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>✍️ SIAPA YANG BISA UPLOAD?</div>
                          {s.canWrite.map((w, i) => (
                            <span key={i} style={{
                              display: "inline-block", fontSize: "10px",
                              background: `${s.color}18`, color: s.color,
                              border: `1px solid ${s.border}`,
                              borderRadius: "20px", padding: "3px 10px", margin: "2px",
                            }}>{w}</span>
                          ))}
                        </div>

                        <div style={{ marginBottom: "12px" }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>👁️ SIAPA YANG BISA AKSES?</div>
                          {s.canRead.map((r, i) => (
                            <span key={i} style={{
                              display: "inline-block", fontSize: "10px",
                              background: "#f1f5f9", color: "#475569",
                              border: "1px solid #e2e8f0",
                              borderRadius: "20px", padding: "3px 10px", margin: "2px",
                            }}>{r}</span>
                          ))}
                        </div>

                        <div style={{
                          background: "#fff", borderRadius: "8px",
                          padding: "10px 12px", marginBottom: "10px",
                          border: `1px solid ${s.border}`,
                        }}>
                          <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "4px" }}>🔄 KEBIJAKAN SHARING</div>
                          <div style={{ fontSize: "11px", color: "#374151", fontWeight: 600 }}>{s.sharing}</div>
                        </div>

                        <div style={{
                          background: "#fff", borderRadius: "8px",
                          padding: "10px 12px",
                          border: `1px solid ${s.border}`,
                        }}>
                          <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "4px" }}>⚖️ RAG RETRIEVAL</div>
                          <div style={{ fontSize: "11px", color: s.color, fontWeight: 600 }}>{s.ragWeight}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Roles Table */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #f1f5f9", background: "#f8fafc" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>👥 Matrix Hak Akses per Role</div>
              </div>
              <div style={{ overflow: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                  <thead>
                    <tr style={{ background: "#f8fafc" }}>
                      <th style={{ padding: "10px 14px", textAlign: "left", color: "#64748b", fontWeight: 600, fontSize: "10px" }}>ROLE</th>
                      {["Global", "Subject Pool", "Teacher Own", "Teacher Others", "Class Own", "Class Others"].map(h => (
                        <th key={h} style={{ padding: "10px 8px", textAlign: "center", color: "#64748b", fontWeight: 600, fontSize: "9px" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { role: "🔧 Admin", vals: ["R+W", "R+W", "R", "R", "R", "R"], note: "Akses semua" },
                      { role: "📋 Koordinator Mapel", vals: ["R", "R+W+Approve", "R", "R (mapel sama)", "R", "R"], note: "Approve Subject Pool" },
                      { role: "👩‍🏫 Guru (mapel sendiri)", vals: ["R", "R+Contribute", "R+W", "—", "R+W", "—"], note: "Bisa contribute ke pool" },
                      { role: "🎓 Siswa", vals: ["R", "R (mapel aktif)", "—", "—", "R (kelas aktif)", "—"], note: "Read only, scope terbatas" },
                      { role: "👨‍👩‍👧 Orang Tua", vals: ["R", "—", "—", "—", "—", "—"], note: "Global saja" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderTop: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "10px 14px", fontWeight: 600, color: "#374151" }}>
                          {row.role}
                          <div style={{ fontSize: "9px", color: "#94a3b8", fontWeight: 400 }}>{row.note}</div>
                        </td>
                        {row.vals.map((v, vi) => (
                          <td key={vi} style={{ padding: "10px 8px", textAlign: "center" }}>
                            {v === "—" ? (
                              <span style={{ color: "#e2e8f0", fontSize: "14px" }}>—</span>
                            ) : (
                              <span style={{
                                fontSize: "9px", padding: "2px 6px", borderRadius: "4px",
                                background: v.includes("W") ? "#dcfce7" : "#eff6ff",
                                color: v.includes("W") ? "#16a34a" : "#3b82f6",
                                fontWeight: 700,
                              }}>{v}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SCENARIO TAB */}
        {tab === "scenario" && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {scenarios.map((sc, i) => (
                <div key={i} style={{
                  background: "#fff", border: `1px solid ${sc.color}33`,
                  borderRadius: "12px", overflow: "hidden",
                  borderTop: `3px solid ${sc.color}`,
                }}>
                  <div
                    onClick={() => setOpenScenario(openScenario === i ? -1 : i)}
                    style={{
                      padding: "16px 20px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "12px",
                    }}>
                    <span style={{ fontSize: "24px" }}>{sc.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{sc.title}</div>
                      <div style={{ display: "flex", gap: "6px", marginTop: "4px", flexWrap: "wrap" }}>
                        {sc.actors.map((a, ai) => (
                          <span key={ai} style={{
                            fontSize: "9px", padding: "2px 8px",
                            background: `${sc.color}12`, color: sc.color,
                            border: `1px solid ${sc.color}33`, borderRadius: "20px",
                          }}>{a.name} · {a.mapel} · {a.kelas}</span>
                        ))}
                      </div>
                    </div>
                    <span style={{ color: "#94a3b8" }}>{openScenario === i ? "▲" : "▼"}</span>
                  </div>

                  {openScenario === i && (
                    <div style={{ padding: "0 20px 20px", borderTop: "1px solid #f1f5f9" }}>
                      <div style={{
                        background: "#f8fafc", border: "1px solid #e2e8f0",
                        borderRadius: "8px", padding: "12px",
                        margin: "14px 0",
                      }}>
                        <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "4px" }}>PERTANYAAN / AKSI</div>
                        <div style={{ fontSize: "12px", color: "#374151", fontStyle: "italic" }}>"{sc.question}"</div>
                      </div>

                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "10px" }}>
                        HASIL RAG SCOPE FILTERING:
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "14px" }}>
                        {sc.ragQuery.map((q, qi) => (
                          <div key={qi} style={{
                            display: "flex", alignItems: "flex-start", gap: "10px",
                            padding: "10px 12px",
                            background: q.included ? "#f0fdf4" : "#fef2f2",
                            border: `1px solid ${q.included ? "#86efac" : "#fca5a5"}`,
                            borderRadius: "8px",
                          }}>
                            <span style={{ fontSize: "16px", flexShrink: 0 }}>{q.included ? "✅" : "🚫"}</span>
                            <div>
                              <div style={{ fontSize: "11px", fontWeight: 700, color: q.included ? "#16a34a" : "#dc2626" }}>
                                {q.scope}
                              </div>
                              <div style={{ fontSize: "10px", color: "#64748b" }}>{q.reason}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        background: `${sc.color}0f`, border: `1px solid ${sc.color}33`,
                        borderRadius: "8px", padding: "12px",
                        display: "flex", gap: "10px",
                      }}>
                        <span style={{ fontSize: "18px" }}>💡</span>
                        <div style={{ fontSize: "11px", color: "#374151", lineHeight: "1.7" }}>
                          <strong>Insight:</strong> {sc.insight}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEMA TAB */}
        {tab === "schema" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "10px" }}>
                  🗄️ Tabel knowledge_chunks (PostgreSQL + pgvector)
                </div>
                <pre style={{
                  background: "#0f172a", borderRadius: "10px",
                  padding: "16px", fontSize: "10px",
                  color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                  lineHeight: "1.9", overflow: "auto", margin: 0,
                }}>{schemaSQL}</pre>
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "10px" }}>
                  ⚡ SQL Function RAG dengan Scope Filter
                </div>
                <pre style={{
                  background: "#0f172a", borderRadius: "10px",
                  padding: "16px", fontSize: "10px",
                  color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                  lineHeight: "1.9", overflow: "auto", margin: 0,
                }}>{ragQuerySQL}</pre>
              </div>
            </div>

            <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
              {[
                { title: "Tabel subjects", fields: ["id, name (Fiqih, Akidah...)", "grade_level_range", "kurikulum_version", "school_id"], color: "#6366f1" },
                { title: "Tabel enrollments", fields: ["student_id", "class_id", "teacher_id", "subject_id", "is_active, joined_at"], color: "#0ea5e9" },
                { title: "Tabel content_approvals", fields: ["chunk_id", "submitted_by (guru)", "reviewed_by (koordinator)", "status, reviewed_at", "notes"], color: "#f59e0b" },
              ].map((t, i) => (
                <div key={i} style={{
                  background: "#fff", border: `1px solid ${t.color}33`,
                  borderRadius: "10px", padding: "14px",
                  borderLeft: `3px solid ${t.color}`,
                }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: t.color, marginBottom: "8px" }}>{t.title}</div>
                  {t.fields.map((f, fi) => (
                    <div key={fi} style={{
                      fontSize: "10px", color: "#64748b", padding: "3px 0",
                      borderBottom: "1px solid #f8fafc", fontFamily: "monospace",
                    }}>{f}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FLOW TAB */}
        {tab === "flow" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {/* Upload Flow */}
              <div>
                <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>
                  📤 Alur Upload Materi (Guru)
                </h3>
                {[
                  { step: "1", text: "Guru upload file (PDF/Word/teks) di dashboard", icon: "📄" },
                  { step: "2", text: "Pilih scope: Private / Subject Pool / Class", icon: "🎯" },
                  { step: "3", text: "Sistem chunk dokumen (500-800 token per chunk)", icon: "✂️" },
                  { step: "4", text: "OpenAI Embeddings → vector 1536 dimensi per chunk", icon: "🔢" },
                  { step: "5", text: "Simpan ke pgvector dengan metadata scope + mapel", icon: "💾" },
                  { step: "6", text: "Jika scope = Subject Pool → kirim ke Koordinator untuk approval", icon: "📋" },
                  { step: "7", text: "Setelah approved → status = published, RAG aktif", icon: "✅" },
                ].map((s, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "10px", alignItems: "flex-start",
                    padding: "8px 0", borderBottom: "1px solid #f1f5f9",
                  }}>
                    <span style={{ fontSize: "14px" }}>{s.icon}</span>
                    <div style={{ display: "flex", gap: "6px", alignItems: "flex-start" }}>
                      <span style={{
                        minWidth: "18px", height: "18px",
                        background: "#6366f1", color: "#fff",
                        borderRadius: "50%", fontSize: "9px", fontWeight: 700,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, marginTop: "1px",
                      }}>{s.step}</span>
                      <span style={{ fontSize: "11px", color: "#374151", lineHeight: "1.6" }}>{s.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Query Flow */}
              <div>
                <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>
                  🔍 Alur RAG Query (Siswa Bertanya)
                </h3>
                {[
                  { step: "1", text: "Siswa kirim pertanyaan di chat AI", icon: "💬" },
                  { step: "2", text: "Sistem ambil konteks siswa: teacher_id, class_id, subject_id aktif", icon: "👤" },
                  { step: "3", text: "Pertanyaan di-embed → vector query", icon: "🔢" },
                  { step: "4", text: "pgvector similarity search dengan filter scope (SQL function)", icon: "🔍" },
                  { step: "5", text: "Ambil top-5 chunks: Global + Subject + Teacher + Class milik siswa", icon: "📦" },
                  { step: "6", text: "Build prompt: system prompt PAI + chunks + chat history", icon: "📝" },
                  { step: "7", text: "GPT-4o stream jawaban — hanya berdasarkan konteks yang tersedia", icon: "🤖" },
                  { step: "8", text: "Jika confidence rendah: 'Materi belum ada, tanya langsung ke guru'", icon: "⚠️" },
                ].map((s, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "10px", alignItems: "flex-start",
                    padding: "8px 0", borderBottom: "1px solid #f1f5f9",
                  }}>
                    <span style={{ fontSize: "14px" }}>{s.icon}</span>
                    <div style={{ display: "flex", gap: "6px", alignItems: "flex-start" }}>
                      <span style={{
                        minWidth: "18px", height: "18px",
                        background: "#0ea5e9", color: "#fff",
                        borderRadius: "50%", fontSize: "9px", fontWeight: 700,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, marginTop: "1px",
                      }}>{s.step}</span>
                      <span style={{ fontSize: "11px", color: "#374151", lineHeight: "1.6" }}>{s.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Box */}
            <div style={{
              marginTop: "20px",
              background: "linear-gradient(135deg, #f0fdf4, #eff6ff)",
              border: "1px solid #86efac",
              borderRadius: "12px", padding: "16px 20px",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a", marginBottom: "10px" }}>
                📌 Ringkasan: Jawaban atas pertanyaan kamu
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div style={{ fontSize: "11px", color: "#374151", lineHeight: "1.8" }}>
                  <strong>Q: Semua data harus berbasis RAG?</strong><br />
                  ✅ Ya. AI TIDAK boleh menjawab di luar materi yang diupload. Ini krusial untuk akurasi konten keagamaan.
                </div>
                <div style={{ fontSize: "11px", color: "#374151", lineHeight: "1.8" }}>
                  <strong>Q: 2 guru Fiqih — bisa sharing RAG?</strong><br />
                  ✅ Bisa, tapi <strong>opt-in</strong>. Default = private. Guru aktif publish ke <em>Subject Pool</em> jika ingin berbagi.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
