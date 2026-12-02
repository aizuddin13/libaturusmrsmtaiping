// ===== Ruang Luah — data dikongsi antara halaman pelajar & dashboard guru =====
const RL_ROOT = "ruangLuah/luahan";

const EMOSI = [
  { id: "gembira", label: "Gembira", emoji: "😊", warna: "#f2b33d" },
  { id: "tenang",  label: "Tenang",  emoji: "😌", warna: "#45b293" },
  { id: "penat",   label: "Penat",   emoji: "😮‍💨", warna: "#8d99ae" },
  { id: "risau",   label: "Risau",   emoji: "😟", warna: "#e8873a" },
  { id: "sedih",   label: "Sedih",   emoji: "😢", warna: "#4f86c6" },
  { id: "marah",   label: "Marah",   emoji: "😠", warna: "#de4f4a" },
  { id: "keliru",  label: "Keliru",  emoji: "😕", warna: "#9b7fd1" }
];
const EMOSI_MAP = Object.fromEntries(EMOSI.map(e => [e.id, e]));
const EMOSI_NEGATIF = ["penat", "risau", "sedih", "marah", "keliru"];

const CARA = { bakar: "Bakar", belon: "Belon", hanyut: "Hanyut", ronyok: "Ronyok" };

// Frasa yang menandakan risiko mencederakan diri — luahan ditanda MERAH untuk kaunselor
const KATA_RISIKO = [
  "bunuh diri", "nak mati", "mahu mati", "ingin mati", "baik aku mati", "lebih baik mati", "nak mampus",
  "tak nak hidup", "tak mahu hidup", "tidak mahu hidup", "x nak hidup", "penat hidup", "letih hidup",
  "tak guna hidup", "takde guna hidup", "tiada guna hidup", "hidup tak bermakna",
  "cederakan diri", "sakiti diri", "sakitkan diri", "kelar", "toreh", "gantung diri", "terjun bangunan",
  "hilang dari dunia", "tak nak bangun lagi", "semua orang lebih baik tanpa aku",
  "suicide", "kill myself", "self harm", "selfharm", "want to die", "end it all"
];

// Frasa buli / keselamatan — ditanda KUNING
const KATA_BULI = [
  "buli", "dibuli", "kena buli", "membuli", "dipukul", "kena pukul", "ditampar", "kena tampar", "ugut", "diugut",
  "kena ragging", "ragging", "dipaksa", "kena paksa", "diejek", "kena ejek", "dipulau", "kena pulau",
  "sentuh aku", "raba", "gangguan seksual", "bully", "bullied"
];

// Tema / punca
const TEMA = [
  { id: "akademik", label: "Akademik", kata: ["exam","peperiksaan","periksa","ujian","test","spm","pt3","homework","kerja rumah","assignment","tugasan","kelas","belajar","study","markah","gagal","result","keputusan","subjek","matematik","math","sains","fizik","kimia","biologi","add math","addmath","prep","kuiz","quiz","target","gred"] },
  { id: "rakan", label: "Rakan", kata: ["kawan","member","rakan","geng","roommate","gaduh","bergaduh","sahabat","bff","crush","couple","putus","clash","dipulau","diejek"] },
  { id: "keluarga", label: "Keluarga", kata: ["mak","ayah","abah","ibu","bapa","emak","mama","papa","umi","walid","keluarga","family","adik","abang","kakak","rumah","rindu","balik kampung","cerai"] },
  { id: "asrama", label: "Asrama", kata: ["asrama","dorm","dom","warden","dewan makan","makanan","bilik","senior","junior","outing","roll call","spot check","prep malam","katil"] },
  { id: "guru", label: "Guru", kata: ["cikgu","guru","teacher","ustaz","ustazah","sir","madam","tutor"] },
  { id: "diri", label: "Diri sendiri", kata: ["diri","yakin","malu","takut","insecure","stres","stress","tertekan","sunyi","lonely","sorang","seorang","overthinking","overthink","tak cukup","tak pandai","bodoh","gagal","berat"] },
  { id: "kesihatan", label: "Kesihatan & tidur", kata: ["sakit","demam","pening","tidur","mengantuk","ngantuk","letih","penat","lapar","selesema","batuk","migraine","insomnia"] }
];

const STOP = new Set(("aku saya kamu awak engkau kau dia kita kami mereka dorang diorang depa yang dan di ke dari daripada ni tu ini itu " +
  "tak tidak x nak hendak mahu dengan untuk utk pun lah la je jer aje sahaja saja sangat sgt rasa ada juga sebab sbb kerana krn bila " +
  "kalau kalo klu macam mcm apa hari dah sudah akan boleh blh lagi lg kat dekat dkt org orang kan pada dalam atau tapi tetapi semua " +
  "banyak byk sikit buat jadi oleh ya ok okay okey haha hahaha hmm huhu tau tahu cuma just the i and to is it my a me so but of in " +
  "that this was for you not be am are have im dont sangat2 selalu masa time bagi pergi ingat nk tk dgn yg sy sbnrnya sebenarnya " +
  "camne camtu camni macamana bagaimana kenapa why what how lepas lps sampai smpai tadi esok semalam harini td").split(/\s+/));

function rlNormal(s) { return " " + String(s || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ") + " "; }
function rlAda(teks, senarai) { const t = rlNormal(teks); return senarai.filter(k => t.includes(" " + k + " ")); }
function rlRisiko(teks) { return rlAda(teks, KATA_RISIKO); }
function rlBuli(teks) { return rlAda(teks, KATA_BULI); }
function rlTema(teks) { const t = rlNormal(teks); return TEMA.filter(g => g.kata.some(k => t.includes(" " + k + " "))).map(g => g.id); }
function rlEsc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
