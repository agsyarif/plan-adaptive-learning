import { useState } from "react";

const TABS = [
  { id: "overview", label: "🎯 Konsep Utama" },
  { id: "types", label: "📋 Tipe Assessment" },
  { id: "generation", label: "⚙️ Generate Soal" },
  { id: "algorithm", label: "🧠 Adaptive Logic" },
  { id: "path", label: "🗺️ Learning Path" },
  { id: "scope", label: "📚 1 vs Multi Materi" },
];

const assessmentTypes = [
  {
    id: "diagnostic",
    name: "Diagnostic Assessment",
    subtitle: "Pre-test Awal",
    icon: "🔬",
    color: "#6366f1",
    bg: "#eef2ff",
    when: "Sebelum memulai unit/semester",
    purpose: "Peta pengetahuan awal siswa di semua topik dalam satu mapel",
    duration: "20-30 menit",
    questionCount: "15-20 soal",
    topicCoverage: "SEMUA topik dalam mapel (cakupan lebar, kedalaman rendah)",
    bloomLevels: ["C1", "C2", "C3"],
    adaptive: true,
    aiGenerate: false,
    output: "Student Knowledge Map per topik → trigger personalized path",
    example: "Fiqih: 3 soal Thaharah + 3 Shalat + 3 Zakat + 3 Puasa + 3 Muamalah",
    scheduledBy: "Guru (wajib, di awal semester/unit)",
  },
  {
    id: "formative",
    name: "Formative Assessment",
    subtitle: "Cek Pemahaman Rutin",
    icon: "📝",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    when: "Setelah selesai 1 topik / sub-bab",
    purpose: "Cek apakah siswa sudah memahami topik yang baru dipelajari",
    duration: "5-10 menit",
    questionCount: "5-8 soal",
    topicCoverage: "1 TOPIK saja (fokus, kedalaman tinggi)",
    bloomLevels: ["C1", "C2", "C3", "C4"],
    adaptive: true,
    aiGenerate: true,
    output: "Update mastery score topik → adjust materi selanjutnya",
    example: "Setelah belajar Shalat: 8 soal tentang shalat saja, dari C1 hingga C4",
    scheduledBy: "Otomatis sistem / guru setelah tandai topik selesai",
  },
  {
    id: "summative",
    name: "Summative Assessment",
    subtitle: "Penilaian Akhir Unit",
    icon: "📊",
    color: "#f59e0b",
    bg: "#fffbeb",
    when: "Akhir unit / sebelum ujian resmi",
    purpose: "Penilaian menyeluruh satu unit belajar, grading formal",
    duration: "30-45 menit",
    questionCount: "20-30 soal",
    topicCoverage: "SEMUA topik dalam 1 unit (2-4 topik terkait)",
    bloomLevels: ["C1", "C2", "C3", "C4", "C5"],
    adaptive: false,
    aiGenerate: false,
    output: "Nilai formal + laporan ke guru + rekomendasi remedial/pengayaan",
    example: "Unit Ibadah: Thaharah + Shalat + Puasa + Zakat — soal tetap dari bank",
    scheduledBy: "Guru (jadwal tetap, tidak bisa diubah siswa)",
  },
  {
    id: "practice",
    name: "Adaptive Practice",
    subtitle: "Latihan Mandiri Harian",
    icon: "🎮",
    color: "#10b981",
    bg: "#f0fdf4",
    when: "Kapan saja (triggered dari learning path)",
    purpose: "Latihan harian untuk memperkuat materi lemah, gamifikasi",
    duration: "5-15 menit (fleksibel)",
    questionCount: "5-10 soal (bisa infinite scroll)",
    topicCoverage: "Topik LEMAH siswa yang terdeteksi dari assessment sebelumnya",
    bloomLevels: ["C1", "C2", "C3", "C4"],
    adaptive: true,
    aiGenerate: true,
    output: "XP points, streak, update mastery score real-time",
    example: "Ahmad lemah di Zakat → sistem generate latihan Zakat sampai mastery ≥ 80%",
    scheduledBy: "AI rekomendasikan otomatis berdasarkan gap analisis",
  },
];

const questionGeneration = {
  bankBased: {
    title: "Bank Soal (Pre-made)",
    icon: "🗃️",
    color: "#6366f1",
    when: "Diagnostic + Summative",
    pros: ["Kualitas terjamin — sudah divalidasi guru", "Bisa dikontrol level kesulitan secara pasti", "Tidak ada risiko soal 'aneh' dari AI", "Cocok untuk penilaian formal/grading"],
    cons: ["Butuh waktu buat soal di awal", "Bank soal bisa habis jika sering dipakai", "Siswa bisa hafal soal jika bank terlalu kecil"],
    process: [
      "Guru input soal via dashboard (manual / import Excel)",
      "Tag setiap soal: topik, Bloom level (C1-C6), difficulty (1-5)",
      "Validasi: soal baru masuk status 'draft' → koordinator review",
      "Setelah approved → masuk bank, siap dipakai",
      "Sistem pilih soal dari bank berdasarkan adaptive algorithm",
    ],
    minBank: "Minimal 30-50 soal per topik agar tidak repetitif",
  },
  aiGenerated: {
    title: "AI Generated (Dinamis)",
    icon: "🤖",
    color: "#10b981",
    when: "Formative + Adaptive Practice",
    pros: ["Soal selalu fresh, tidak bisa dihafal", "Generate dari materi RAG yang sudah diupload guru", "Bisa scale unlimited tanpa guru input manual", "Variasi soal sangat tinggi"],
    cons: ["Kualitas perlu di-review (bisa ada soal kurang tepat)", "Tidak cocok untuk penilaian formal/grading resmi", "Butuh prompt engineering yang baik", "Perlu fallback ke bank soal jika AI gagal"],
    process: [
      "Ambil chunk relevan dari RAG berdasarkan topik + Bloom level target",
      "Prompt GPT-4o: 'Buat 5 soal pilihan ganda level C3 tentang topik ini'",
      "GPT generate soal + 4 pilihan + jawaban benar + penjelasan",
      "Validasi format: pastikan ada 1 jawaban benar, pilihan masuk akal",
      "Simpan ke cache sementara (Redis TTL 24 jam) untuk efisiensi",
    ],
    minBank: "Tidak perlu bank — generate on-demand dari RAG content",
  },
};

const adaptiveAlgorithm = [
  {
    phase: "INIT",
    title: "Mulai Assessment",
    icon: "🚀",
    color: "#6366f1",
    logic: "Mulai dari difficulty = 3 (tengah) untuk setiap topik baru. Jika ada riwayat sebelumnya, mulai dari mastery terakhir siswa.",
    code: `const startDifficulty = (studentMastery) => {
  if (!studentMastery) return 3; // Default tengah
  if (studentMastery >= 0.8) return 4; // Sudah bagus → mulai tinggi
  if (studentMastery <= 0.3) return 2; // Lemah → mulai rendah
  return 3;
};`,
  },
  {
    phase: "ADAPT",
    title: "Adaptasi Per Jawaban",
    icon: "🎯",
    color: "#0ea5e9",
    logic: "Setiap jawaban mengubah difficulty soal berikutnya. Benar → naik. Salah → turun. Ada 'tolerance window' untuk menghindari fluktuasi ekstrem.",
    code: `const nextDifficulty = (current, isCorrect, streak) => {
  if (isCorrect) {
    // Benar 2x berturut → naik 1 level
    return streak >= 2 ? Math.min(5, current + 1) : current;
  } else {
    // Salah langsung → turun 1 level
    return Math.max(1, current - 1);
  }
};`,
  },
  {
    phase: "SCORE",
    title: "Hitung Mastery Score",
    icon: "📊",
    color: "#f59e0b",
    logic: "Bukan sekedar persentase benar/salah. Soal sulit lebih berbobot. Menggunakan simplified IRT (Item Response Theory) — cukup weighted scoring tanpa ML kompleks.",
    code: `const updateMastery = (current, isCorrect, difficulty) => {
  // Bobot: difficulty 1=0.5, 3=1.0, 5=2.0
  const weight = difficulty * 0.4;
  const delta = isCorrect ? weight * 0.1 : -weight * 0.07;
  
  // Clamp 0.0 - 1.0
  return Math.max(0, Math.min(1, current + delta));
};`,
  },
  {
    phase: "STOP",
    title: "Kapan Berhenti",
    icon: "🏁",
    color: "#10b981",
    logic: "Assessment berhenti jika: (1) jumlah soal maksimum tercapai, (2) mastery sudah stabil (confidence interval sempit), atau (3) waktu habis.",
    code: `const shouldStop = (answers, mastery, maxQ) => {
  if (answers.length >= maxQ) return true;
  
  // Mastery stabil: 5 soal terakhir hasilnya konsisten
  const recent = answers.slice(-5);
  const variance = calcVariance(recent.map(a => a.correct));
  if (variance < 0.1 && answers.length >= 8) return true;
  
  return false;
};`,
  },
];

const learningPathLogic = [
  {
    step: "01", icon: "🔍", title: "Analisis Hasil Assessment",
    color: "#6366f1",
    desc: "Setelah assessment selesai, sistem membuat 'Knowledge Map' siswa",
    detail: [
      "Setiap topik punya mastery score 0.0 - 1.0",
      "Bloom level tertinggi yang berhasil dicapai per topik",
      "Gap analysis: topik mana yang di bawah threshold (default: 0.6)",
      "Bandingkan dengan target kompetensi dasar (KD) di kurikulum",
    ],
    output: `{
  "fiqih_thaharah": { mastery: 0.85, bloom: 3 }, ← KUAT
  "fiqih_shalat":   { mastery: 0.45, bloom: 2 }, ← LEMAH
  "fiqih_zakat":    { mastery: 0.30, bloom: 1 }, ← SANGAT LEMAH
  "fiqih_puasa":    { mastery: 0.70, bloom: 3 }  ← CUKUP
}`,
  },
  {
    step: "02", icon: "🎯", title: "Prioritasi Topik",
    color: "#0ea5e9",
    desc: "Urutkan topik berdasarkan prioritas belajar menggunakan logika sederhana",
    detail: [
      "Prioritas 1: Topik prasyarat yang belum tuntas (dependency check)",
      "Prioritas 2: Topik dengan mastery paling rendah",
      "Prioritas 3: Topik yang akan diujikan paling dekat",
      "Siswa bisa override urutan (dengan notifikasi AI)",
    ],
    output: `Priority Queue:
1. Fiqih Zakat (mastery 0.30) ← prasyarat Infaq
2. Fiqih Shalat (mastery 0.45) ← target KD belum tercapai  
3. Fiqih Puasa (mastery 0.70) ← polish & deepen
4. Fiqih Thaharah (skip, sudah ≥ 0.80)`,
  },
  {
    step: "03", icon: "📦", title: "Pilih Konten dari RAG",
    color: "#f59e0b",
    desc: "Untuk setiap topik lemah, query konten dari knowledge base sesuai level siswa",
    detail: [
      "Query RAG: topik=zakat + bloom_level=siswa+1 (satu level di atas kemampuan)",
      "Filter scope: Global + Subject Pool + Teacher private siswa ini",
      "Urutkan: mulai dari konsep dasar (C1-C2) → aplikasi (C3-C4)",
      "Mix format: teks, video jika ada, latihan soal",
    ],
    output: `Konten untuk Zakat (mastery 0.30, bloom 1):
1. [Teks] Pengertian & Dalil Zakat (C1) ← mulai sini
2. [Teks] Jenis-jenis Zakat & Nisab (C1-C2)
3. [Latihan] 5 soal C2 Zakat
4. [Teks] Perhitungan Zakat Mal Kontemporer (C3)
5. [Latihan] 5 soal C3 Zakat aplikatif`,
  },
  {
    step: "04", icon: "🔄", title: "Update Path Secara Dinamis",
    color: "#10b981",
    desc: "Learning path bukan statis — terus diupdate berdasarkan aktivitas siswa",
    detail: [
      "Setiap selesai 1 konten → update mastery score (kecil)",
      "Setiap formative assessment → update mastery besar",
      "Jika mastery topik ≥ 0.80 → otomatis advance ke topik berikutnya",
      "Jika stuck (mastery tidak naik 3 sesi) → AI sarankan belajar dengan cara lain / tanya guru",
    ],
    output: `Trigger re-planning:
- Ahmad selesai konten Zakat, mastery naik 0.30 → 0.55
- Formative Assessment Zakat: mastery 0.55 → 0.72
- mastery ≥ 0.70 → advance ke Shalat (prioritas selanjutnya)
- AI: "Bagus! Kamu sudah lulus Zakat 🎉 Lanjut ke Shalat?"`,
  },
];

const scopeComparison = {
  single: {
    title: "1 Topik per Assessment",
    icon: "🎯",
    color: "#0ea5e9",
    pros: [
      "Fokus — siswa tidak overwhelmed",
      "Diagnosis lebih akurat per topik",
      "Mudah di-review guru: 'Kelas lemah di topik apa'",
      "Cocok untuk formative (setelah belajar 1 topik)",
      "AI generate soal lebih tepat sasaran",
    ],
    cons: [
      "Butuh banyak sesi assessment terpisah",
      "Tidak efisien untuk diagnostic awal semester",
      "Siswa tidak lihat gambaran besar kemampuannya",
    ],
    bestFor: "Formative Assessment & Adaptive Practice",
    avoid: "Diagnostic awal (terlalu banyak sesi)",
  },
  multi: {
    title: "Multi Topik per Assessment",
    icon: "📚",
    color: "#6366f1",
    pros: [
      "Peta lengkap kemampuan siswa dalam sekali tes",
      "Efisien untuk diagnostic awal semester",
      "Siswa dan guru lihat big picture",
      "Lebih realistis seperti ujian nyata",
      "Cocok untuk summative (akhir unit/semester)",
    ],
    cons: [
      "Durasi lebih panjang → siswa bisa kelelahan",
      "Jika terlalu banyak topik, masing-masing kurang mendalam",
      "Kompleksitas adaptive algorithm lebih tinggi",
    ],
    bestFor: "Diagnostic Assessment & Summative Assessment",
    avoid: "Latihan harian (terlalu berat)",
  },
};

export default function AdaptiveAssessment() {
  const [tab, setTab] = useState("overview");
  const [openType, setOpenType] = useState("diagnostic");
  const [openGen, setOpenGen] = useState("bankBased");
  const [openStep, setOpenStep] = useState(0);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: "#1e293b" }}>

      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "20px 28px 0" }}>
        <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>ADAPTIVE ASSESSMENT SYSTEM DESIGN</div>
        <h1 style={{ fontSize: "19px", fontWeight: 800, margin: "0 0 3px", color: "#0f172a" }}>
          Konsep Assessment Adaptif → Personalized Learning Path
        </h1>
        <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 14px" }}>
          Dari soal dinamis hingga rekomendasi belajar yang dipersonalisasi
        </p>
        <div style={{ display: "flex", gap: "2px", overflowX: "auto" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "8px 14px", fontSize: "12px", background: "transparent",
              color: tab === t.id ? "#6366f1" : "#64748b", border: "none",
              borderBottom: tab === t.id ? "2px solid #6366f1" : "2px solid transparent",
              cursor: "pointer", fontFamily: "inherit",
              fontWeight: tab === t.id ? 600 : 400, whiteSpace: "nowrap",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: "980px", margin: "0 auto" }}>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            {/* Key Answer */}
            <div style={{
              background: "linear-gradient(135deg, #ede9fe, #e0e7ff)",
              border: "2px solid #a5b4fc", borderRadius: "14px",
              padding: "20px 24px", marginBottom: "24px",
            }}>
              <div style={{ fontSize: "13px", fontWeight: 800, color: "#3730a3", marginBottom: "12px" }}>
                💡 Jawaban Singkat Pertanyaanmu
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                {[
                  {
                    q: "Soal digenerate otomatis?",
                    a: "HYBRID. Bank soal untuk assessment formal. AI generate untuk latihan harian & formative.",
                    icon: "🤖", color: "#6366f1",
                  },
                  {
                    q: "Assessment untuk 1 atau multi materi?",
                    a: "TERGANTUNG TIPE. Diagnostic = multi topik. Formative = 1 topik. Summative = multi topik 1 unit.",
                    icon: "📚", color: "#0ea5e9",
                  },
                  {
                    q: "Hasilnya jadi learning path?",
                    a: "YA. Mastery score per topik langsung trigger personalized content path & adaptive practice.",
                    icon: "🗺️", color: "#10b981",
                  },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "#fff", borderRadius: "10px",
                    padding: "14px", border: `1px solid ${item.color}33`,
                  }}>
                    <div style={{ fontSize: "20px", marginBottom: "6px" }}>{item.icon}</div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: item.color, marginBottom: "6px" }}>{item.q}</div>
                    <div style={{ fontSize: "11px", color: "#374151", lineHeight: "1.6" }}>{item.a}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Overview */}
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
              🏗️ Ekosistem Assessment dalam Sistem
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "24px" }}>
              {assessmentTypes.map(type => (
                <div key={type.id} style={{
                  background: type.bg, border: `1px solid ${type.color}44`,
                  borderRadius: "10px", padding: "14px",
                  borderTop: `3px solid ${type.color}`,
                }}>
                  <div style={{ fontSize: "22px", marginBottom: "6px" }}>{type.icon}</div>
                  <div style={{ fontSize: "11px", fontWeight: 800, color: type.color }}>{type.name}</div>
                  <div style={{ fontSize: "9px", color: "#64748b", marginBottom: "8px" }}>{type.subtitle}</div>
                  <div style={{ fontSize: "9px", color: "#475569", lineHeight: "1.6" }}>
                    <div>⏱ {type.duration}</div>
                    <div>📝 {type.questionCount}</div>
                    <div style={{ marginTop: "4px" }}>
                      {type.adaptive && <span style={{ background: `${type.color}18`, color: type.color, fontSize: "8px", padding: "1px 5px", borderRadius: "4px", marginRight: "3px" }}>Adaptif</span>}
                      {type.aiGenerate && <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: "8px", padding: "1px 5px", borderRadius: "4px" }}>AI Generate</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mastery Threshold */}
            <div style={{
              background: "#fff", border: "1px solid #e2e8f0",
              borderRadius: "12px", padding: "18px",
            }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                📊 Mastery Score — Interpretasi & Tindakan
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {[
                  { range: "0.0 – 0.40", label: "Belum Paham", color: "#ef4444", bg: "#fef2f2", action: "Remedial — ulangi materi dari awal. AI chatbot aktif bantu penjelasan.", bloom: "Stuck di C1" },
                  { range: "0.40 – 0.60", label: "Paham Sebagian", color: "#f59e0b", bg: "#fffbeb", action: "Penguatan — latihan soal bertarget pada bagian yang lemah.", bloom: "C1-C2" },
                  { range: "0.60 – 0.80", label: "Cukup Paham", color: "#0ea5e9", bg: "#f0f9ff", action: "Pengembangan — dorong ke level Bloom lebih tinggi (C3-C4).", bloom: "C2-C3" },
                  { range: "0.80 – 1.00", label: "Sangat Paham", color: "#10b981", bg: "#f0fdf4", action: "Pengayaan — materi tantangan, bantu teman (peer learning).", bloom: "C4-C6" },
                ].map((m, i) => (
                  <div key={i} style={{
                    background: m.bg, border: `1px solid ${m.color}44`,
                    borderRadius: "8px", padding: "12px",
                    borderLeft: `4px solid ${m.color}`,
                  }}>
                    <div style={{ fontSize: "14px", fontWeight: 800, color: m.color, marginBottom: "2px" }}>{m.range}</div>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginBottom: "6px" }}>{m.label}</div>
                    <div style={{ fontSize: "9px", color: "#475569", lineHeight: "1.5", marginBottom: "6px" }}>{m.action}</div>
                    <div style={{ fontSize: "8px", color: m.color, background: `${m.color}15`, padding: "2px 6px", borderRadius: "4px", display: "inline-block" }}>
                      Bloom: {m.bloom}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TYPES TAB */}
        {tab === "types" && (
          <div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
              {assessmentTypes.map(t => (
                <button key={t.id} onClick={() => setOpenType(t.id)} style={{
                  padding: "8px 14px", fontSize: "11px", fontFamily: "inherit",
                  background: openType === t.id ? t.bg : "#fff",
                  border: `2px solid ${openType === t.id ? t.color : "#e2e8f0"}`,
                  borderRadius: "8px", cursor: "pointer",
                  color: openType === t.id ? t.color : "#64748b",
                  fontWeight: openType === t.id ? 700 : 400,
                  transition: "all 0.15s",
                }}>{t.icon} {t.name}</button>
              ))}
            </div>

            {(() => {
              const t = assessmentTypes.find(x => x.id === openType);
              if (!t) return null;
              return (
                <div style={{
                  background: "#fff", border: `2px solid ${t.color}44`,
                  borderRadius: "14px", padding: "24px",
                  borderTop: `4px solid ${t.color}`,
                }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                        <span style={{ fontSize: "32px" }}>{t.icon}</span>
                        <div>
                          <div style={{ fontSize: "16px", fontWeight: 800, color: t.color }}>{t.name}</div>
                          <div style={{ fontSize: "11px", color: "#64748b" }}>{t.subtitle}</div>
                        </div>
                      </div>

                      {[
                        { label: "📅 Kapan", val: t.when },
                        { label: "🎯 Tujuan", val: t.purpose },
                        { label: "⏱️ Durasi", val: t.duration },
                        { label: "📝 Jumlah Soal", val: t.questionCount },
                        { label: "📚 Cakupan Topik", val: t.topicCoverage },
                        { label: "👨‍🏫 Dijadwalkan oleh", val: t.scheduledBy },
                      ].map((row, i) => (
                        <div key={i} style={{
                          display: "flex", gap: "10px",
                          padding: "8px 0", borderBottom: "1px solid #f8fafc",
                        }}>
                          <span style={{ fontSize: "11px", color: "#94a3b8", minWidth: "120px", flexShrink: 0 }}>{row.label}</span>
                          <span style={{ fontSize: "11px", color: "#374151" }}>{row.val}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div style={{ marginBottom: "14px" }}>
                        <div style={{ fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "8px" }}>🎚️ BLOOM TAXONOMY LEVELS</div>
                        <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                          {["C1", "C2", "C3", "C4", "C5", "C6"].map(c => (
                            <span key={c} style={{
                              fontSize: "10px", padding: "4px 8px", borderRadius: "6px",
                              background: t.bloomLevels.includes(c) ? `${t.color}18` : "#f8fafc",
                              color: t.bloomLevels.includes(c) ? t.color : "#cbd5e1",
                              border: `1px solid ${t.bloomLevels.includes(c) ? t.color + "44" : "#e2e8f0"}`,
                              fontWeight: t.bloomLevels.includes(c) ? 700 : 400,
                            }}>{c}</span>
                          ))}
                        </div>
                        <div style={{ fontSize: "9px", color: "#94a3b8", marginTop: "6px" }}>
                          C1 Ingat · C2 Paham · C3 Terapkan · C4 Analisis · C5 Evaluasi · C6 Cipta
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
                        <div style={{
                          flex: 1, padding: "10px", borderRadius: "8px",
                          background: t.adaptive ? "#f0fdf4" : "#f8fafc",
                          border: `1px solid ${t.adaptive ? "#86efac" : "#e2e8f0"}`,
                          textAlign: "center",
                        }}>
                          <div style={{ fontSize: "16px" }}>{t.adaptive ? "✅" : "➖"}</div>
                          <div style={{ fontSize: "9px", fontWeight: 700, color: t.adaptive ? "#16a34a" : "#94a3b8" }}>
                            ADAPTIVE DIFFICULTY
                          </div>
                        </div>
                        <div style={{
                          flex: 1, padding: "10px", borderRadius: "8px",
                          background: t.aiGenerate ? "#f0fdf4" : "#f8fafc",
                          border: `1px solid ${t.aiGenerate ? "#86efac" : "#e2e8f0"}`,
                          textAlign: "center",
                        }}>
                          <div style={{ fontSize: "16px" }}>{t.aiGenerate ? "✅" : "➖"}</div>
                          <div style={{ fontSize: "9px", fontWeight: 700, color: t.aiGenerate ? "#16a34a" : "#94a3b8" }}>
                            AI GENERATE SOAL
                          </div>
                        </div>
                      </div>

                      <div style={{
                        background: `${t.color}0f`, border: `1px solid ${t.color}33`,
                        borderRadius: "8px", padding: "12px", marginBottom: "12px",
                      }}>
                        <div style={{ fontSize: "9px", fontWeight: 700, color: t.color, marginBottom: "6px" }}>📤 OUTPUT</div>
                        <div style={{ fontSize: "11px", color: "#374151" }}>{t.output}</div>
                      </div>

                      <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "12px" }}>
                        <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>📌 CONTOH NYATA</div>
                        <div style={{ fontSize: "11px", color: "#374151", fontStyle: "italic" }}>{t.example}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* GENERATION TAB */}
        {tab === "generation" && (
          <div>
            <div style={{
              background: "#fff7ed", border: "1px solid #fed7aa",
              borderRadius: "10px", padding: "14px 18px", marginBottom: "20px",
            }}>
              <div style={{ fontSize: "12px", color: "#92400e" }}>
                ⚠️ <strong>Prinsip penting:</strong> Soal AI-generated <strong>TIDAK BOLEH</strong> dipakai untuk penilaian formal (rapor, ujian).
                Gunakan hanya untuk latihan & formative. Penilaian resmi selalu dari bank soal yang divalidasi guru.
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
              {Object.entries(questionGeneration).map(([key, gen]) => (
                <div key={key}
                  onClick={() => setOpenGen(key)}
                  style={{
                    background: "#fff",
                    border: `2px solid ${openGen === key ? gen.color : "#e2e8f0"}`,
                    borderRadius: "12px", padding: "18px", cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: openGen === key ? `0 0 0 3px ${gen.color}15` : "none",
                  }}>
                  <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                    <span style={{ fontSize: "24px" }}>{gen.icon}</span>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 800, color: gen.color }}>{gen.title}</div>
                      <div style={{ fontSize: "10px", color: "#64748b" }}>Dipakai untuk: {gen.when}</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
                    <div>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#22c55e", marginBottom: "4px" }}>✅ PROS</div>
                      {gen.pros.map((p, i) => (
                        <div key={i} style={{ fontSize: "10px", color: "#374151", padding: "2px 0", lineHeight: "1.5" }}>› {p}</div>
                      ))}
                    </div>
                    <div>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#ef4444", marginBottom: "4px" }}>❌ CONS</div>
                      {gen.cons.map((c, i) => (
                        <div key={i} style={{ fontSize: "10px", color: "#374151", padding: "2px 0", lineHeight: "1.5" }}>› {c}</div>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    background: `${gen.color}0f`, border: `1px solid ${gen.color}33`,
                    borderRadius: "8px", padding: "10px",
                  }}>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: gen.color, marginBottom: "4px" }}>📋 PROSES</div>
                    {gen.process.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: "6px", padding: "2px 0" }}>
                        <span style={{ fontSize: "9px", color: gen.color, minWidth: "14px" }}>{i + 1}.</span>
                        <span style={{ fontSize: "10px", color: "#374151" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* AI Prompt Example */}
            <div style={{ background: "#0f172a", borderRadius: "12px", padding: "20px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "12px", letterSpacing: "1px" }}>
                CONTOH PROMPT AI GENERATE SOAL (Formative Fiqih Zakat C3)
              </div>
              <pre style={{
                fontSize: "10px", color: "#e2e8f0",
                fontFamily: "'Fira Code', monospace",
                lineHeight: "1.8", margin: 0, whiteSpace: "pre-wrap",
              }}>{`// System Prompt:
"Kamu adalah asisten pembuatan soal PAI. 
Buat soal HANYA berdasarkan materi yang diberikan.
Jangan tambah informasi di luar konteks.
Return JSON, bukan teks biasa."

// User Prompt (generated by system):
"Berdasarkan materi berikut:
[CHUNK 1]: Zakat mal wajib dikeluarkan jika harta mencapai nisab...
[CHUNK 2]: Cara menghitung zakat penghasilan kontemporer...

Buat 3 soal pilihan ganda:
- Level Bloom: C3 (Penerapan/Aplikasi)  
- Konteks: kehidupan sehari-hari pelajar SMA
- Bahasa: Indonesia yang mudah dipahami
- Format JSON: { soal, pilihan[A-D], jawaban, penjelasan }"

// Expected Output:
{
  "soal": "Ahmad memiliki tabungan Rp 10 juta selama 1 tahun. 
           Nisab zakat mal setara Rp 8,5 juta. Berapakah 
           zakat yang wajib dikeluarkan Ahmad?",
  "pilihan": {
    "A": "Rp 250.000 (2,5% dari Rp 10 juta)",  ← BENAR
    "B": "Rp 212.500 (2,5% dari Rp 8,5 juta)",
    "C": "Rp 375.000 (3,75% dari Rp 10 juta)",
    "D": "Tidak wajib zakat karena belum 1 haul"
  },
  "jawaban": "A",
  "penjelasan": "Zakat mal = 2,5% × total harta = 2,5% × Rp 10 juta"
}`}</pre>
            </div>
          </div>
        )}

        {/* ALGORITHM TAB */}
        {tab === "algorithm" && (
          <div>
            <div style={{
              background: "#f0fdf4", border: "1px solid #86efac",
              borderRadius: "10px", padding: "14px 18px", marginBottom: "20px",
            }}>
              <div style={{ fontSize: "12px", color: "#166534" }}>
                ✅ <strong>Good news:</strong> Tidak perlu machine learning atau model training!
                Adaptive algorithm ini cukup dengan <strong>logika JavaScript sederhana + weighted scoring</strong>.
                Cukup powerful untuk skala indie, bisa upgrade ke IRT penuh nanti jika butuh.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              {adaptiveAlgorithm.map((step, i) => (
                <div key={i}
                  onClick={() => setOpenStep(openStep === i ? -1 : i)}
                  style={{
                    background: "#fff", border: `1px solid ${step.color}33`,
                    borderRadius: "12px", overflow: "hidden",
                    borderLeft: `4px solid ${step.color}`,
                    cursor: "pointer",
                  }}>
                  <div style={{
                    padding: "14px 18px",
                    display: "flex", alignItems: "center", gap: "12px",
                  }}>
                    <span style={{
                      background: step.color, color: "#fff",
                      fontSize: "9px", fontWeight: 700, padding: "3px 8px",
                      borderRadius: "20px", letterSpacing: "1px",
                    }}>{step.phase}</span>
                    <span style={{ fontSize: "18px" }}>{step.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{step.title}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{step.logic}</div>
                    </div>
                    <span style={{ color: "#94a3b8" }}>{openStep === i ? "▲" : "▼ lihat kode"}</span>
                  </div>
                  {openStep === i && (
                    <pre style={{
                      background: "#0f172a", margin: 0,
                      padding: "16px 20px", fontSize: "11px",
                      color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                      lineHeight: "1.8", borderTop: "1px solid #1e293b",
                    }}>{step.code}</pre>
                  )}
                </div>
              ))}
            </div>

            {/* Visual Example */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "18px" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>
                📈 Contoh Simulasi: Ahmad mengerjakan Assessment Fiqih Zakat (8 soal)
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {[
                  { q: 1, diff: 3, correct: true, mastery: 0.40, next: 3, note: "Benar, tapi belum streak 2x → difficulty tetap" },
                  { q: 2, diff: 3, correct: true, mastery: 0.47, next: 4, note: "Benar 2x berturut → naik ke difficulty 4" },
                  { q: 3, diff: 4, correct: false, mastery: 0.41, next: 3, note: "Salah di difficulty tinggi → turun ke 3" },
                  { q: 4, diff: 3, correct: true, mastery: 0.48, next: 3, note: "Benar, streak reset → tetap 3" },
                  { q: 5, diff: 3, correct: true, mastery: 0.55, next: 4, note: "Streak 2x → naik ke 4" },
                  { q: 6, diff: 4, correct: true, mastery: 0.63, next: 4, note: "Benar → tetap, streak belum 2x" },
                  { q: 7, diff: 4, correct: true, mastery: 0.71, next: 5, note: "Streak 2x → naik ke difficulty 5" },
                  { q: 8, diff: 5, correct: false, mastery: 0.65, next: "STOP", note: "Soal 8 tercapai → assessment selesai" },
                ].map((row, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "30px 60px 60px 80px 60px 1fr",
                    gap: "8px", alignItems: "center",
                    padding: "8px 12px",
                    background: row.correct ? "#f0fdf4" : "#fef2f2",
                    border: `1px solid ${row.correct ? "#86efac" : "#fca5a5"}`,
                    borderRadius: "6px", fontSize: "10px",
                  }}>
                    <span style={{ fontWeight: 700, color: "#64748b" }}>Q{row.q}</span>
                    <span style={{ color: "#94a3b8" }}>Diff: {row.diff}/5</span>
                    <span style={{ fontWeight: 700, color: row.correct ? "#16a34a" : "#dc2626" }}>
                      {row.correct ? "✅ Benar" : "❌ Salah"}
                    </span>
                    <span style={{ color: "#6366f1", fontWeight: 700 }}>
                      Mastery: {(row.mastery * 100).toFixed(0)}%
                    </span>
                    <span style={{ color: "#0ea5e9", fontSize: "9px" }}>
                      → {row.next === "STOP" ? "🏁 SELESAI" : `Diff ${row.next}`}
                    </span>
                    <span style={{ color: "#64748b", fontSize: "9px" }}>{row.note}</span>
                  </div>
                ))}
                <div style={{
                  marginTop: "8px", padding: "12px",
                  background: "#eff6ff", border: "1px solid #bfdbfe",
                  borderRadius: "8px", fontSize: "11px", color: "#1e40af",
                }}>
                  📊 <strong>Hasil Final Ahmad (Zakat):</strong> Mastery 65% → "Cukup Paham" → 
                  Learning path: Lanjut ke konten Zakat level C3-C4, 
                  5 latihan soal adaptive practice untuk mencapai mastery ≥ 80%
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEARNING PATH TAB */}
        {tab === "path" && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              {learningPathLogic.map((step, i) => (
                <div key={i} style={{
                  background: "#fff", border: `1px solid ${step.color}33`,
                  borderRadius: "12px", padding: "18px",
                  borderLeft: `4px solid ${step.color}`,
                }}>
                  <div style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
                    <div style={{
                      minWidth: "32px", height: "32px",
                      background: step.color, color: "#fff",
                      borderRadius: "50%", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      fontSize: "12px", fontWeight: 800, flexShrink: 0,
                    }}>{step.step}</div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "18px" }}>{step.icon}</span>
                        <span style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>{step.title}</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{step.desc}</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "8px" }}>DETAIL PROSES</div>
                      {step.detail.map((d, di) => (
                        <div key={di} style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                          <span style={{ color: step.color, flexShrink: 0 }}>›</span>
                          <span style={{ fontSize: "11px", color: "#374151", lineHeight: "1.5" }}>{d}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>CONTOH OUTPUT</div>
                      <pre style={{
                        background: "#0f172a", borderRadius: "8px",
                        padding: "12px", fontSize: "9px",
                        color: "#94a3b8", fontFamily: "'Fira Code', monospace",
                        lineHeight: "1.8", margin: 0, whiteSpace: "pre-wrap",
                      }}>{step.output}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCOPE TAB */}
        {tab === "scope" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
              {Object.entries(scopeComparison).map(([key, sc]) => (
                <div key={key} style={{
                  background: "#fff", border: `2px solid ${sc.color}44`,
                  borderRadius: "14px", padding: "20px",
                  borderTop: `4px solid ${sc.color}`,
                }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "14px" }}>
                    <span style={{ fontSize: "28px" }}>{sc.icon}</span>
                    <div style={{ fontSize: "15px", fontWeight: 800, color: sc.color }}>{sc.title}</div>
                  </div>

                  <div style={{ marginBottom: "12px" }}>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: "#22c55e", marginBottom: "6px" }}>✅ KELEBIHAN</div>
                    {sc.pros.map((p, i) => (
                      <div key={i} style={{ fontSize: "11px", color: "#374151", padding: "3px 0", display: "flex", gap: "6px" }}>
                        <span style={{ color: "#22c55e" }}>›</span> {p}
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: "14px" }}>
                    <div style={{ fontSize: "9px", fontWeight: 700, color: "#ef4444", marginBottom: "6px" }}>❌ KEKURANGAN</div>
                    {sc.cons.map((c, i) => (
                      <div key={i} style={{ fontSize: "11px", color: "#374151", padding: "3px 0", display: "flex", gap: "6px" }}>
                        <span style={{ color: "#ef4444" }}>›</span> {c}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "8px", padding: "10px" }}>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#16a34a", marginBottom: "3px" }}>👍 PAKAI UNTUK</div>
                      <div style={{ fontSize: "11px", color: "#166534" }}>{sc.bestFor}</div>
                    </div>
                    <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: "8px", padding: "10px" }}>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: "#c2410c", marginBottom: "3px" }}>⚠️ HINDARI UNTUK</div>
                      <div style={{ fontSize: "11px", color: "#92400e" }}>{sc.avoid}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Recommendation */}
            <div style={{
              background: "linear-gradient(135deg, #ede9fe, #eff6ff)",
              border: "2px solid #a5b4fc", borderRadius: "14px", padding: "20px",
            }}>
              <div style={{ fontSize: "13px", fontWeight: 800, color: "#3730a3", marginBottom: "14px" }}>
                🎯 Rekomendasi Final: Gunakan Keduanya, Sesuai Konteks
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {[
                  { type: "Diagnostic", scope: "Multi Topik", reason: "Peta penuh di awal semester", color: "#6366f1" },
                  { type: "Formative", scope: "1 Topik", reason: "Cek paham setelah belajar", color: "#0ea5e9" },
                  { type: "Summative", scope: "Multi Topik (1 Unit)", reason: "Penilaian formal akhir unit", color: "#f59e0b" },
                  { type: "Practice", scope: "1 Topik Lemah", reason: "Latihan targeted dari gap analisis", color: "#10b981" },
                ].map((rec, i) => (
                  <div key={i} style={{
                    background: "#fff", borderRadius: "10px",
                    padding: "12px", border: `1px solid ${rec.color}33`,
                    borderTop: `3px solid ${rec.color}`,
                  }}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: rec.color }}>{rec.type}</div>
                    <div style={{ fontSize: "12px", fontWeight: 800, color: "#0f172a", margin: "4px 0" }}>{rec.scope}</div>
                    <div style={{ fontSize: "10px", color: "#64748b" }}>{rec.reason}</div>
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
