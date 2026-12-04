const LEVELS = [
  // ================= DUNIA 1: MEMBACA (6 Level) =================
  {
    id: "m1",
    theme: "Membaca",
    mechanic: "highlight-sentence",
    mechanicLabel: "Sorot Kalimat Utama",
    title: "Temukan Kalimat Utama!",
    subtitle: "Klik langsung kalimat yang menjadi gagasan utama paragraf berikut.",
    sentences: [
      "Kebun apotek hidup di sekolah kami ditanami berbagai tumbuhan obat seperti jahe, kunyit, dan serai.",
      "Siswa kelas lima dan enam bergiliran menyiram tanaman tersebut setiap pagi sebelum bel masuk berbunyi.",
      "Selain memperindah halaman, tanaman obat itu juga dimanfaatkan sebagai bahan praktik pelajaran IPA."
    ],
    answer: 0,
    explanation: "Kalimat pertama merupakan kalimat utama (paragraf deduktif) yang memperkenalkan kebun apotek hidup, sedangkan kalimat kedua dan ketiga menjelaskannya."
  },
  {
    id: "m2",
    theme: "Membaca",
    mechanic: "find-word",
    mechanicLabel: "Detektif Scanning",
    title: "Cari Informasi Cepat!",
    subtitle: "Gunakan teknik scanning: klik kata yang menunjukkan HARI kunjungan perpustakaan keliling.",
    passage: "Perpustakaan keliling daerah selalu mengunjungi halaman sekolah kami setiap hari Selasa pukul 09.00 hingga selesai.",
    targetWord: "Selasa",
    explanation: "Teknik scanning dipakai untuk menemukan informasi spesifik secara cepat—pada teks ini hari kunjungannya adalah Selasa."
  },
  {
    id: "m3",
    theme: "Membaca",
    mechanic: "classify",
    mechanicLabel: "Pilih Teknik Membaca",
    title: "Skimming atau Scanning?",
    subtitle: "Tentukan teknik membaca yang paling tepat untuk situasi di bawah ini.",
    statement: "\"Rina membuka kamus tebal untuk mencari arti kata 'aksara' secepat mungkin.\"",
    choices: [
      { id: "skimming", title: "Skimming (Sekilas)", desc: "Mencari gambaran umum atau topik utama bacaan." },
      { id: "scanning", title: "Scanning (Memindai)", desc: "Mencari satu kata, angka, atau info spesifik secara cepat." }
    ],
    answer: "scanning",
    explanation: "Mencari arti satu kata tertentu di dalam kamus termasuk membaca memindai (scanning)."
  },
  {
    id: "m4",
    theme: "Membaca",
    mechanic: "highlight-sentence",
    mechanicLabel: "Sorot Kalimat Utama",
    title: "Awas! Paragraf Induktif!",
    subtitle: "Bacalah dari awal hingga akhir, lalu klik kalimat utama pada paragraf ini.",
    sentences: [
      "Setiap hari Minggu, warga membersihkan saluran air dari sampah plastik dan dedaunan kering.",
      "Mereka juga menanam pepohonan di sepanjang tepi jalan agar air hujan mudah meresap ke tanah.",
      "Oleh karena itu, menjaga kebersihan lingkungan bersama terbukti ampuh mencegah banjir saat musim hujan."
    ],
    answer: 2,
    explanation: "Pada paragraf induktif, kalimat utama berada di akhir paragraf (ditandai simpulan 'Oleh karena itu...')."
  },
  {
    id: "m5",
    theme: "Membaca",
    mechanic: "find-word",
    mechanicLabel: "Detektif Scanning",
    title: "Temukan Benda yang Tertinggal!",
    subtitle: "Klik satu kata pada pengumuman berikut yang menyebutkan alat penunjuk arah yang tertinggal.",
    passage: "Diumumkan kepada regu pramuka bahwa sebuah kompas milik panitia ditemukan di dekat tenda utama.",
    targetWord: "kompas",
    explanation: "Alat penunjuk arah yang disebutkan pada teks pengumuman tersebut adalah kompas."
  },
  {
    id: "m6",
    theme: "Membaca",
    mechanic: "quiz-card",
    mechanicLabel: "Tantangan Membaca",
    title: "Panca Indra pada Teks Deskripsi",
    subtitle: "Bacalah kutipan teks deskripsi di bawah ini dengan saksama.",
    storyTitle: "Pagi di Pasar Tradisional",
    storyText: "Suara tawar-menawar pedagang dan pembeli terdengar riuh sejak subuh. Denting timbangan besi beradu dengan seruan penjual sayur yang menawarkan dagangannya.",
    question: "Panca indra yang paling dominan digambarkan penulis dalam kutipan tersebut adalah indra ...",
    options: ["Penglihatan", "Pendengaran", "Penciuman", "Perabaan"],
    answer: 1,
    explanation: "Kata 'suara tawar-menawar', 'terdengar riuh', 'denting timbangan', dan 'seruan penjual' melibatkan indra pendengaran."
  },

  // ================= DUNIA 2: MEMAHAMI (6 Level) =================
  {
    id: "u1",
    theme: "Memahami",
    mechanic: "classify",
    mechanicLabel: "Sortir Fakta vs Opini",
    title: "Fakta atau Opini?",
    subtitle: "Tentukan apakah pernyataan berikut merupakan fakta objektif atau pendapat (opini).",
    statement: "\"Matahari terbit di sebelah timur dan terbenam di sebelah barat.\"",
    choices: [
      { id: "fakta", title: "FAKTA", desc: "Kenyataan objektif yang dapat dibuktikan kebenarannya." },
      { id: "opini", title: "OPINI", desc: "Pendapat, penilaian pribadi, atau saran." }
    ],
    answer: "fakta",
    explanation: "Pernyataan tentang arah terbit dan terbenamnya matahari adalah kenyataan alam yang dapat dibuktikan secara objektif."
  },
  {
    id: "u2",
    theme: "Memahami",
    mechanic: "classify",
    mechanicLabel: "Sortir Fakta vs Opini",
    title: "Fakta atau Opini?",
    subtitle: "Analisis kata kunci pada kalimat ini sebelum memilih!",
    statement: "\"Menurut saya, membaca komik sejarah jauh lebih seru daripada menonton televisi.\"",
    choices: [
      { id: "fakta", title: "FAKTA", desc: "Kenyataan objektif yang dapat dibuktikan kebenarannya." },
      { id: "opini", title: "OPINI", desc: "Pendapat, penilaian pribadi, atau saran." }
    ],
    answer: "opini",
    explanation: "Frasa 'Menurut saya' dan kata sifat subjektif 'lebih seru' menandakan kalimat opini."
  },
  {
    id: "u3",
    theme: "Memahami",
    mechanic: "quiz-card",
    mechanicLabel: "Analisis Tokoh Cerita",
    title: "Kenali Watak Tokoh",
    subtitle: "Bacalah cuplikan cerita pendek berikut.",
    storyTitle: "Lani dan Celengan Bambu",
    storyText: "Setiap hari Lani menyisihkan sebagian uang sakunya ke dalam celengan bambu. Ketika sahabatnya kesulitan membeli buku pelajaran, Lani dengan tulus meminjamkan tabungannya tanpa meminta imbalan.",
    question: "Watak tokoh Lani yang paling menonjol dalam cuplikan tersebut adalah ...",
    options: ["Hemat dan suka menolong", "Pemalu dan penakut", "Boros dan ceroboh", "Sombong dan keras kepala"],
    answer: 0,
    explanation: "Menyisihkan uang saku menunjukkan sifat hemat, dan membantu sahabat dengan tulus menunjukkan sifat suka menolong."
  },
  {
    id: "u4",
    theme: "Memahami",
    mechanic: "quiz-card",
    mechanicLabel: "Pertanyaan ADIKSIMBA",
    title: "Cocokkan Kata Tanya!",
    subtitle: "Bacalah teks eksplanasi singkat berikut.",
    storyTitle: "Proses Terjadinya Pelangi",
    storyText: "Pelangi muncul ketika cahaya matahari mengenai tetesan air hujan di udara, lalu mengalami pembiasan dan penguraian menjadi tujuh spektrum warna.",
    question: "Pertanyaan ADIKSIMBA yang jawabannya dijelaskan secara langsung dalam kalimat di atas adalah ...",
    options: [
      "Siapa penemu warna pelangi pertama kali?",
      "Bagaimana proses terbentuknya pelangi di langit?",
      "Berapa harga prisma kaca di laboratorium?",
      "Kapan terakhir kali hujan turun di kota ini?"
    ],
    answer: 1,
    explanation: "Teks menjelaskan proses terjadinya peristiwa (pembiasan cahaya oleh tetesan air), yang dijawab dengan kata tanya 'Bagaimana'."
  },
  {
    id: "u5",
    theme: "Memahami",
    mechanic: "quiz-card",
    mechanicLabel: "Detektif Ungkapan",
    title: "Pahami Makna Ungkapan",
    subtitle: "Cermati penggunaan ungkapan dalam konteks kalimat berikut.",
    question: "Kalimat: \"Meskipun telah meraih juara nasional, Bagas tetap rendah hati di hadapan teman-temannya.\" Makna ungkapan rendah hati adalah ...",
    options: ["Merasa paling hebat", "Tidak sombong", "Mudah tersinggung", "Suka mengeluh"],
    answer: 1,
    explanation: "Ungkapan 'rendah hati' bermakna tidak sombong atau tidak angkuh."
  },
  {
    id: "u6",
    theme: "Memahami",
    mechanic: "quiz-card",
    mechanicLabel: "Amanat Bacaan",
    title: "Tentukan Pesan Moral",
    subtitle: "Simpulkan amanat cerita singkat di bawah ini.",
    storyTitle: "Semut dan Persediaan Musim Hujan",
    storyText: "Sepanjang musim kemarau, koloni semut rajin mengumpulkan butiran biji ke dalam sarang. Saat hujan deras turun berhari-hari, mereka tetap aman dan berkecukupan tanpa kelaparan.",
    question: "Amanat yang tepat dari cerita tersebut adalah ...",
    options: [
      "Kita tidak perlu bekerja sebelum hujan turun",
      "Persiapan dan kerja keras sejak dini membantu menghadapi masa sulit",
      "Semut hanya boleh keluar sarang pada malam hari",
      "Musim kemarau selalu lebih baik daripada musim hujan"
    ],
    answer: 1,
    explanation: "Ketekunan semut menyiapkan persediaan sebelum musim hujan mengajarkan pentingnya bersiap dan bekerja keras sejak awal."
  },

  // ================= DUNIA 3: TANDA BACA (6 Level) =================
  {
    id: "t1",
    theme: "Tanda Baca",
    mechanic: "punctuation-slots",
    mechanicLabel: "Bengkel Tanda Baca",
    title: "Lengkapi Kalimat Perincian!",
    subtitle: "Pasang tanda baca yang tepat pada kotak kosong untuk memisahkan daftar belanja.",
    parts: [
      "Ibu membeli buku", { slot: 0 },
      " pensil", { slot: 1 },
      " penghapus", { slot: 2 },
      " dan penggaris", { slot: 3 }
    ],
    expected: [",", ",", ",", "."],
    tray: [".", ",", "?", "!", ":"],
    explanation: "Tanda koma (,) memisahkan unsur dalam perincian lebih dari dua, termasuk sebelum kata 'dan', lalu kalimat berita diakhiri tanda titik (.)."
  },
  {
    id: "t2",
    theme: "Tanda Baca",
    mechanic: "punctuation-slots",
    mechanicLabel: "Bengkel Tanda Baca",
    title: "Rakit Kalimat Langsung!",
    subtitle: "Lengkapi tanda baca untuk kalimat langsung berbentuk pesan berikut.",
    parts: [
      "Ibu berpesan", { slot: 0 }, " ", { slot: 1 },
      "Jangan lupa mencuci tangan sebelum makan", { slot: 2 }, { slot: 3 }
    ],
    expected: [",", "\"", ".", "\""],
    tray: [".", ",", "\"", ":", "!"],
    explanation: "Bagian pengiring dipisah dengan koma (,), ucapan langsung diapit tanda petik (\"...\"), dan titik penutup berada di dalam petik penutup."
  },
  {
    id: "t3",
    theme: "Tanda Baca",
    mechanic: "punctuation-slots",
    mechanicLabel: "Bengkel Tanda Baca",
    title: "Ekspresi Kalimat Seruan!",
    subtitle: "Pasang tanda baca setelah kata seru 'Wah' dan di akhir kalimat.",
    parts: [
      "Wah", { slot: 0 }, " indah sekali pemandangan pantai ini", { slot: 1 }
    ],
    expected: [",", "!"],
    tray: [".", ",", "?", "!", "-"],
    explanation: "Kata seru ('Wah') diikuti tanda koma (,), dan kalimat seruan kekaguman diakhiri tanda seru (!)."
  },
  {
    id: "t4",
    theme: "Tanda Baca",
    mechanic: "punctuation-slots",
    mechanicLabel: "Bengkel Tanda Baca",
    title: "Gunakan Titik Dua & Koma!",
    subtitle: "Lengkapi kalimat pernyataan yang diikuti perincian perlengkapan berkemah.",
    parts: [
      "Kami membawa alat berkemah", { slot: 0 },
      " tenda", { slot: 1 },
      " kompas", { slot: 2 },
      " dan senter", { slot: 3 }
    ],
    expected: [":", ",", ",", "."],
    tray: [":", ",", ".", ";", "?"],
    explanation: "Tanda titik dua (:) dipakai pada akhir pernyataan lengkap yang diikuti pemerian, dilanjutkan koma antarunsur dan titik di akhir."
  },
  {
    id: "t5",
    theme: "Tanda Baca",
    mechanic: "spot-error",
    mechanicLabel: "Detektif Kesalahan EYD V",
    title: "Tangkap Kesalahan Tanda Baca!",
    subtitle: "Klik satu bagian kata/tanda baca yang penggunaannya TIDAK tepat pada baris berikut.",
    tokens: [
      { text: "Judul", wrong: false },
      { text: "karangan:", wrong: false },
      { text: "Indahnya", wrong: false },
      { text: "Kebersamaan", wrong: false },
      { text: "Desaku.", wrong: true }
    ],
    explanation: "Menurut EYD V, tanda titik (.) tidak dipakai pada akhir judul karangan, buku, atau kepala tabel."
  },
  {
    id: "t6",
    theme: "Tanda Baca",
    mechanic: "spot-error",
    mechanicLabel: "Detektif Kesalahan EYD V",
    title: "Periksa Tanggal Surat!",
    subtitle: "Klik bagian penulisan tempat dan tanggal surat yang tanda bacanya keliru.",
    tokens: [
      { text: "Bandung.", wrong: true },
      { text: "15", wrong: false },
      { text: "November", wrong: false },
      { text: "2026", wrong: false }
    ],
    explanation: "Penulisan tempat dan tanggal surat dipisahkan tanda koma (Bandung, 15 November 2026), bukan tanda titik."
  }
];

const LEADERBOARD_KEY = "petualangan_aksara_scores_v1";

const state = {
  mode: "petualangan",
  playerName: "Pemain",
  queue: [],
  idx: 0,
  score: 0,
  lives: 3,
  combo: 0,
  maxCombo: 0,
  correctCount: 0,
  soundEnabled: true,
  roundStartTime: 0,
  speedTimer: null,
  roundLocked: false,
  recap: [],
  slotValues: [],
  activeSlotIndex: 0
};

// Elements
const lobbyScreen = document.getElementById("lobbyScreen");
const playScreen = document.getElementById("playScreen");
const summaryScreen = document.getElementById("summaryScreen");

const playerNameInput = document.getElementById("playerNameInput");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const lobbyLeaderboardList = document.getElementById("lobbyLeaderboardList");
const clearLeaderboardBtn = document.getElementById("clearLeaderboardBtn");

const hudTheme = document.getElementById("hudTheme");
const hudLevel = document.getElementById("hudLevel");
const hudLives = document.getElementById("hudLives");
const hudCombo = document.getElementById("hudCombo");
const hudScore = document.getElementById("hudScore");
const progressFill = document.getElementById("progressFill");
const mechanicTag = document.getElementById("mechanicTag");
const speedBonusLabel = document.getElementById("speedBonusLabel");
const promptTitle = document.getElementById("promptTitle");
const promptSubtitle = document.getElementById("promptSubtitle");
const storyBox = document.getElementById("storyBox");
const storyTitle = document.getElementById("storyTitle");
const storyBody = document.getElementById("storyBody");
const stageArea = document.getElementById("stageArea");
const feedbackBox = document.getElementById("feedbackBox");
const feedbackStatus = document.getElementById("feedbackStatus");
const feedbackPoints = document.getElementById("feedbackPoints");
const feedbackExplain = document.getElementById("feedbackExplain");
const nextLevelBtn = document.getElementById("nextLevelBtn");

// Web Audio API Sound Effects
let audioCtx = null;
function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const playNote = (freq, start, dur, wave = "sine", gainVal = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    if (type === "correct") {
      playNote(523.25, now, 0.12, "triangle");
      playNote(659.25, now + 0.08, 0.16, "triangle");
    } else if (type === "combo") {
      playNote(587.33, now, 0.1, "triangle");
      playNote(783.99, now + 0.07, 0.12, "triangle");
      playNote(1046.5, now + 0.14, 0.22, "triangle");
    } else if (type === "wrong") {
      playNote(240, now, 0.16, "sawtooth", 0.05);
      playNote(190, now + 0.12, 0.22, "sawtooth", 0.05);
    } else if (type === "win") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playNote(f, now + i * 0.09, 0.22, "triangle", 0.08);
      });
    }
  } catch (_) {
    // Abaikan jika audio diblokir peramban
  }
}

function init() {
  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊 Suara: Aktif" : "🔇 Suara: Mati";
  });

  document.querySelectorAll(".world-card").forEach((btn) => {
    btn.addEventListener("click", () => startGame(btn.dataset.mode));
  });

  nextLevelBtn.addEventListener("click", advanceLevel);
  document.getElementById("quitGameBtn").addEventListener("click", showLobby);
  document.getElementById("playAgainBtn").addEventListener("click", () => startGame(state.mode));
  document.getElementById("backLobbyBtn").addEventListener("click", showLobby);

  clearLeaderboardBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
    } catch (_) {}
    renderLeaderboard();
  });

  renderLeaderboard();
}

function buildQueue(mode) {
  if (mode === "petualangan") {
    const read = LEVELS.filter((l) => l.theme === "Membaca").slice(0, 4);
    const understand = LEVELS.filter((l) => l.theme === "Memahami").slice(0, 4);
    const punct = LEVELS.filter((l) => l.theme === "Tanda Baca").slice(0, 4);
    return [...read, ...understand, ...punct];
  }
  return LEVELS.filter((l) => l.theme === mode);
}

function startGame(mode) {
  state.mode = mode;
  state.playerName = playerNameInput.value.trim() || "Petualang Bahasa";
  state.queue = buildQueue(mode);
  state.idx = 0;
  state.score = 0;
  state.lives = 3;
  state.combo = 0;
  state.maxCombo = 0;
  state.correctCount = 0;
  state.recap = [];

  lobbyScreen.hidden = true;
  summaryScreen.hidden = true;
  playScreen.hidden = false;

  renderLevel();
}

function computeSpeedBonus() {
  const elapsedSec = (Date.now() - state.roundStartTime) / 1000;
  if (elapsedSec <= 6) return 50;
  if (elapsedSec <= 12) return 35;
  if (elapsedSec <= 20) return 20;
  return 10;
}

function startSpeedTicker() {
  stopSpeedTicker();
  state.roundStartTime = Date.now();
  const update = () => {
    if (state.roundLocked) return;
    speedBonusLabel.textContent = `⚡ Bonus Kecepatan: +${computeSpeedBonus()}`;
  };
  update();
  state.speedTimer = setInterval(update, 500);
}

function stopSpeedTicker() {
  if (state.speedTimer) {
    clearInterval(state.speedTimer);
    state.speedTimer = null;
  }
}

function updateHud() {
  const level = state.queue[state.idx];
  hudTheme.textContent = `Dunia: ${level.theme}`;
  hudLevel.textContent = `Level ${state.idx + 1} / ${state.queue.length}`;
  hudLives.textContent = "❤️".repeat(Math.max(0, state.lives)) + "🖤".repeat(Math.max(0, 3 - state.lives));
  hudCombo.textContent = `🔥 Combo x${state.combo}`;
  hudScore.textContent = `⭐ ${state.score}`;
  const pct = Math.round((state.idx / state.queue.length) * 100);
  progressFill.style.width = `${pct}%`;
}

function renderLevel() {
  const level = state.queue[state.idx];
  state.roundLocked = false;
  feedbackBox.hidden = true;
  stageArea.innerHTML = "";

  updateHud();
  startSpeedTicker();

  mechanicTag.textContent = level.mechanicLabel;
  promptTitle.textContent = level.title;
  promptSubtitle.textContent = level.subtitle;

  if (level.storyText) {
    storyBox.hidden = false;
    storyTitle.textContent = level.storyTitle || "Bacaan";
    storyBody.textContent = level.storyText;
  } else {
    storyBox.hidden = true;
  }

  if (level.mechanic === "highlight-sentence") {
    renderHighlightSentence(level);
  } else if (level.mechanic === "find-word") {
    renderFindWord(level);
  } else if (level.mechanic === "classify") {
    renderClassify(level);
  } else if (level.mechanic === "quiz-card") {
    renderQuizCard(level);
  } else if (level.mechanic === "punctuation-slots") {
    renderPunctuationSlots(level);
  } else if (level.mechanic === "spot-error") {
    renderSpotError(level);
  }
}

function renderHighlightSentence(level) {
  const box = document.createElement("div");
  box.className = "sentence-paragraph";

  level.sentences.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sentence-btn";
    btn.textContent = text;
    btn.addEventListener("click", () => {
      if (state.roundLocked) return;
      const isRight = i === level.answer;
      box.querySelectorAll(".sentence-btn").forEach((b, bIdx) => {
        b.disabled = true;
        if (bIdx === level.answer) b.classList.add("correct");
        else if (bIdx === i && !isRight) b.classList.add("wrong");
      });
      resolveRound(isRight, level);
    });
    box.appendChild(btn);
  });

  stageArea.appendChild(box);
}

function renderFindWord(level) {
  const box = document.createElement("div");
  box.className = "scanning-box";

  const words = level.passage.split(/\s+/);
  words.forEach((raw) => {
    const clean = raw.replace(/[.,!?;:"]/g, "");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prose-word";
    btn.textContent = raw;
    btn.dataset.clean = clean;

    btn.addEventListener("click", () => {
      if (state.roundLocked) return;
      const isRight = clean.toLowerCase() === level.targetWord.toLowerCase();
      box.querySelectorAll(".prose-word").forEach((w) => {
        w.disabled = true;
        if (w.dataset.clean.toLowerCase() === level.targetWord.toLowerCase()) {
          w.classList.add("correct");
        }
      });
      if (!isRight) btn.classList.add("wrong");
      resolveRound(isRight, level);
    });
    box.appendChild(btn);
    box.appendChild(document.createTextNode(" "));
  });

  stageArea.appendChild(box);
}

function renderClassify(level) {
  const card = document.createElement("div");
  card.className = "statement-card";
  card.textContent = level.statement;
  stageArea.appendChild(card);

  const grid = document.createElement("div");
  grid.className = "classify-grid";

  level.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "classify-btn";
    btn.innerHTML = `<strong>${choice.title}</strong><span>${choice.desc}</span>`;
    btn.addEventListener("click", () => {
      if (state.roundLocked) return;
      const isRight = choice.id === level.answer;
      grid.querySelectorAll(".classify-btn").forEach((b, idx) => {
        b.disabled = true;
        if (level.choices[idx].id === level.answer) b.classList.add("correct");
      });
      if (!isRight) btn.classList.add("wrong");
      resolveRound(isRight, level);
    });
    grid.appendChild(btn);
  });

  stageArea.appendChild(grid);
}

function renderQuizCard(level) {
  const qEl = document.createElement("p");
  qEl.style.fontWeight = "700";
  qEl.style.fontSize = "1.05rem";
  qEl.style.marginTop = "0";
  qEl.textContent = level.question;
  stageArea.appendChild(qEl);

  const list = document.createElement("div");
  list.className = "quiz-options";
  const letters = ["A", "B", "C", "D"];

  level.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-opt-btn";

    const lSpan = document.createElement("span");
    lSpan.className = "q-opt-letter";
    lSpan.textContent = letters[i];
    const tSpan = document.createElement("span");
    tSpan.textContent = opt;

    btn.appendChild(lSpan);
    btn.appendChild(tSpan);

    btn.addEventListener("click", () => {
      if (state.roundLocked) return;
      const isRight = i === level.answer;
      list.querySelectorAll(".q-opt-btn").forEach((b, idx) => {
        b.disabled = true;
        if (idx === level.answer) b.classList.add("correct");
      });
      if (!isRight) btn.classList.add("wrong");
      resolveRound(isRight, level);
    });
    list.appendChild(btn);
  });

  stageArea.appendChild(list);
}

function renderPunctuationSlots(level) {
  state.slotValues = new Array(level.expected.length).fill("");
  state.activeSlotIndex = 0;

  const sentenceBox = document.createElement("div");
  sentenceBox.className = "slot-sentence";

  const slotButtons = [];
  level.parts.forEach((part) => {
    if (typeof part === "string") {
      sentenceBox.appendChild(document.createTextNode(part));
    } else {
      const slotBtn = document.createElement("button");
      slotBtn.type = "button";
      slotBtn.className = "punct-slot";
      slotBtn.textContent = "_";
      slotBtn.dataset.slot = part.slot;
      slotBtn.addEventListener("click", () => {
        if (state.roundLocked) return;
        if (state.slotValues[part.slot]) {
          state.slotValues[part.slot] = "";
        }
        state.activeSlotIndex = part.slot;
        refreshSlots();
      });
      slotButtons[part.slot] = slotBtn;
      sentenceBox.appendChild(slotBtn);
    }
  });

  const trayLabel = document.createElement("div");
  trayLabel.className = "tray-label";
  trayLabel.textContent = "Pilih tanda baca di bawah untuk mengisi kotak yang disorot (klik kotak terisi jika ingin menghapus):";

  const tray = document.createElement("div");
  tray.className = "punct-tray";

  level.tray.forEach((symbol) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "punct-chip";
    chip.textContent = symbol;
    chip.addEventListener("click", () => {
      if (state.roundLocked) return;
      if (state.activeSlotIndex === -1) return;
      state.slotValues[state.activeSlotIndex] = symbol;
      const nextEmpty = state.slotValues.findIndex((v) => v === "");
      state.activeSlotIndex = nextEmpty;
      refreshSlots();
    });
    tray.appendChild(chip);
  });

  const actions = document.createElement("div");
  actions.className = "slot-actions";

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "action-btn action-primary";
  checkBtn.textContent = "Periksa Kalimat";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "action-btn action-secondary";
  resetBtn.textContent = "Reset Kotak";

  resetBtn.addEventListener("click", () => {
    if (state.roundLocked) return;
    state.slotValues.fill("");
    state.activeSlotIndex = 0;
    refreshSlots();
  });

  checkBtn.addEventListener("click", () => {
    if (state.roundLocked) return;
    let allRight = true;
    slotButtons.forEach((btn, i) => {
      btn.disabled = true;
      btn.classList.remove("active");
      if (state.slotValues[i] === level.expected[i]) {
        btn.classList.add("correct");
      } else {
        allRight = false;
        btn.classList.add("wrong");
        btn.textContent = `${state.slotValues[i] || "_"} → ${level.expected[i]}`;
      }
    });
    tray.querySelectorAll("button").forEach((b) => (b.disabled = true));
    checkBtn.disabled = true;
    resetBtn.disabled = true;
    resolveRound(allRight, level);
  });

  function refreshSlots() {
    slotButtons.forEach((btn, i) => {
      const val = state.slotValues[i];
      btn.textContent = val || "_";
      btn.classList.toggle("filled", Boolean(val));
      btn.classList.toggle("active", i === state.activeSlotIndex);
    });
    const allFilled = state.slotValues.every((v) => v !== "");
    checkBtn.disabled = !allFilled;
  }

  actions.appendChild(checkBtn);
  actions.appendChild(resetBtn);

  stageArea.appendChild(sentenceBox);
  stageArea.appendChild(trayLabel);
  stageArea.appendChild(tray);
  stageArea.appendChild(actions);
  refreshSlots();
}

function renderSpotError(level) {
  const box = document.createElement("div");
  box.className = "spot-box";

  level.tokens.forEach((tok, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "spot-token";
    btn.textContent = tok.text;
    btn.addEventListener("click", () => {
      if (state.roundLocked) return;
      const isRight = tok.wrong === true;
      box.querySelectorAll(".spot-token").forEach((b, bIdx) => {
        b.disabled = true;
        if (level.tokens[bIdx].wrong) b.classList.add("correct");
        else if (bIdx === i && !isRight) b.classList.add("wrong");
      });
      resolveRound(isRight, level);
    });
    box.appendChild(btn);
  });

  stageArea.appendChild(box);
}

function resolveRound(isRight, level) {
  state.roundLocked = true;
  stopSpeedTicker();

  let gained = 0;
  if (isRight) {
    state.correctCount++;
    state.combo++;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    const speedBonus = computeSpeedBonus();
    const comboBonus = state.combo >= 2 ? (state.combo - 1) * 25 : 0;
    gained = 100 + speedBonus + comboBonus;
    state.score += gained;
    playTone(state.combo >= 2 ? "combo" : "correct");
  } else {
    state.combo = 0;
    state.lives--;
    playTone("wrong");
  }

  state.recap.push({
    theme: level.theme,
    title: level.title,
    ok: isRight,
    explanation: level.explanation
  });

  updateHud();

  feedbackBox.hidden = false;
  feedbackBox.className = `feedback-box ${isRight ? "ok" : "err"}`;
  feedbackStatus.textContent = isRight
    ? state.combo >= 2
      ? `🎉 Tepat Sekali! Combo x${state.combo}`
      : "✅ Jawaban Benar!"
    : state.lives <= 0
      ? "💔 Nyawa Habis! Kesempatan berakhir pada ronde ini."
      : "❌ Kurang Tepat (-1 Nyawa)";
  feedbackPoints.textContent = isRight ? `+${gained} Poin` : "+0 Poin";
  feedbackExplain.textContent = level.explanation;

  const isFinished = state.lives <= 0 || state.idx >= state.queue.length - 1;
  nextLevelBtn.textContent = isFinished ? "Lihat Hasil Akhir →" : "Lanjut Level Berikutnya →";
}

function advanceLevel() {
  if (state.lives <= 0 || state.idx >= state.queue.length - 1) {
    finishGame();
    return;
  }
  state.idx++;
  renderLevel();
}

function finishGame() {
  stopSpeedTicker();
  playScreen.hidden = true;
  summaryScreen.hidden = false;
  progressFill.style.width = "100%";

  const totalPlayed = state.recap.length || 1;
  const accuracy = Math.round((state.correctCount / totalPlayed) * 100);
  const survived = state.lives > 0;

  let stars = "⭐";
  let rank = "Penjelajah Pemula";
  if (survived && accuracy >= 85) {
    stars = "⭐⭐⭐";
    rank = "Maestro Aksara";
    playTone("win");
  } else if (accuracy >= 60) {
    stars = "⭐⭐";
    rank = "Detektif Bahasa Andal";
    playTone("win");
  }

  document.getElementById("summaryStars").textContent = stars;
  document.getElementById("summaryHeadline").textContent = survived ? "Misi Selesai!" : "Permainan Berakhir";
  document.getElementById("summaryPlayerLine").textContent =
    `${state.playerName} • Mode: ${state.mode === "petualangan" ? "Petualangan Lengkap" : "Dunia " + state.mode}`;
  document.getElementById("summaryRank").textContent = rank;

  document.getElementById("sumScore").textContent = state.score;
  document.getElementById("sumAccuracy").textContent = `${accuracy}%`;
  document.getElementById("sumMaxCombo").textContent = `${state.maxCombo}x`;
  document.getElementById("sumLives").textContent = `${Math.max(0, state.lives)}/3`;

  saveScore({
    name: state.playerName,
    mode: state.mode === "petualangan" ? "Petualangan" : state.mode,
    score: state.score,
    accuracy
  });

  const recapList = document.getElementById("recapList");
  recapList.innerHTML = "";
  state.recap.forEach((r, idx) => {
    const div = document.createElement("div");
    div.className = `recap-item ${r.ok ? "" : "err"}`;
    div.innerHTML = `
      <strong>${idx + 1}. [${r.theme}] ${r.title} — ${r.ok ? "Benar" : "Salah"}</strong>
      <div>${r.explanation}</div>
    `;
    recapList.appendChild(div);
  });
}

function saveScore(entry) {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.push({ ...entry, date: new Date().toLocaleDateString("id-ID") });
    list.sort((a, b) => b.score - a.score);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list.slice(0, 5)));
  } catch (_) {}
}

function renderLeaderboard() {
  lobbyLeaderboardList.innerHTML = "";
  let list = [];
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    list = raw ? JSON.parse(raw) : [];
  } catch (_) {}

  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "lb-empty";
    empty.textContent = "Belum ada catatan skor. Jadilah pemain pertama yang mencetak rekor!";
    lobbyLeaderboardList.appendChild(empty);
    return;
  }

  list.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "lb-row";
    const left = document.createElement("span");
    left.textContent = `#${idx + 1} ${item.name} (${item.mode})`;
    const right = document.createElement("strong");
    right.textContent = `${item.score} pts • ${item.accuracy}%`;
    row.appendChild(left);
    row.appendChild(right);
    lobbyLeaderboardList.appendChild(row);
  });
}

function showLobby() {
  stopSpeedTicker();
  playScreen.hidden = true;
  summaryScreen.hidden = true;
  lobbyScreen.hidden = false;
  renderLeaderboard();
}

init();
