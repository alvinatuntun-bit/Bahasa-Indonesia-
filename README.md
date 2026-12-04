# Petualangan Aksara & Evaluasi Bahasa Indonesia

Repositori ini berisi **Game Edukasi Interaktif** dan **Paket Soal Evaluasi Mata Pelajaran Bahasa Indonesia** untuk tiga materi utama:

1. **Membaca** — Kalimat utama & ide pokok (deduktif/induktif), teknik membaca cepat (*scanning* dan *skimming*), membaca nyaring, serta panca indra pada teks deskripsi.
2. **Memahami** — Membedakan fakta dan opini, watak tokoh, amanat cerita, pertanyaan ADIKSIMBA (5W+1H), hubungan sebab-akibat, serta makna ungkapan.
3. **Tanda Baca** — Penerapan kaidah EYD V untuk tanda titik (`.`), koma (`,`), tanya (`?`), seru (`!`), petik (`"..."`), titik dua (`:`), tanda hubung (`-`), serta penulisan tempat/tanggal surat dan judul.

---

## Fitur Utama

### 1. Game Interaktif: *Petualangan Aksara* ([index.html](./index.html))
- **4 Mode Bermain:** *Petualangan Lengkap* (12 level gabungan 3 materi), *Dunia Membaca* (6 level), *Dunia Memahami* (6 level), dan *Dunia Tanda Baca* (6 level).
- **6 Mekanik Gameplay Interaktif:**
  - **Sorot Kalimat Utama** (klik kalimat langsung di dalam paragraf).
  - **Detektif Scanning** (klik kata kunci informasi spesifik dalam teks).
  - **Sortir Cepat** (klasifikasi Fakta vs Opini dan Skimming vs Scanning).
  - **Bengkel Tanda Baca** (isi kotak tanda baca yang hilang dengan chip simbol interaktif).
  - **Detektif Kesalahan EYD V** (temukan dan klik bagian kalimat yang tanda bacanya keliru).
  - **Kartu Tantangan** (watak tokoh, amanat, ADIKSIMBA, ungkapan, dan teks deskripsi).
- **Mekanik Game:** 3 Nyawa (`❤️`), sistem *Combo Streak* (`🔥`), bonus kecepatan, efek suara Web Audio API (bisa dimatikan/diaktifkan), catatan pembahasan per level, dan papan skor tertinggi lokal (`localStorage`).

### 2. Mode Evaluasi Lengkap ([evaluasi.html](./evaluasi.html) & Dokumen Markdown)
- Kuis evaluasi terstruktur berisi **30 soal Pilihan Ganda** + **9 soal Uraian** dengan pembahasan otomatis.
- Versi dokumen cetak tersedia pada:
  - [soal-evaluasi-bahasa-indonesia.md](./soal-evaluasi-bahasa-indonesia.md)
  - [kunci-jawaban-dan-pembahasan.md](./kunci-jawaban-dan-pembahasan.md)

---

## Struktur Repositori

| File | Keterangan |
| :--- | :--- |
| [index.html](./index.html) | Halaman utama **Game Interaktif Bahasa Indonesia** (*Petualangan Aksara*). |
| [game.css](./game.css) | Tata letak dan gaya antarmuka game interaktif yang responsif. |
| [game.js](./game.js) | Logika 6 mekanik game, 18 level materi, audio Web Audio API, dan papan skor lokal. |
| [evaluasi.html](./evaluasi.html) | Halaman **Mode Evaluasi** (30 soal Pilihan Ganda + 9 Uraian). |
| [style.css](./style.css) | Gaya antarmuka untuk Mode Evaluasi. |
| [script.js](./script.js) | Bank soal dan penilaian otomatis untuk Mode Evaluasi. |
| [soal-evaluasi-bahasa-indonesia.md](./soal-evaluasi-bahasa-indonesia.md) | Naskah soal evaluasi lengkap versi dokumen Markdown. |
| [kunci-jawaban-dan-pembahasan.md](./kunci-jawaban-dan-pembahasan.md) | Kunci jawaban, pembahasan, dan pedoman penskoran. |

---

## Cara Menjalankan
1. Buka langsung [index.html](./index.html) di peramban modern (Chrome, Edge, Firefox), **atau**
2. Aktifkan **GitHub Pages** pada pengaturan repositori (`Settings -> Pages -> Branch: main`) untuk memainkan game secara daring.
