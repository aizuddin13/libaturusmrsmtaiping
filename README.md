# Sesi Libat Urus — MRSM Taiping

Dashboard live polling & word cloud sendiri (tanpa Mentimeter/AhaSlides), untuk sesi libat urus guru-guru Sains.

## Struktur
- `index.html` — menu utama (pilih Peserta / Fasilitator)
- `sertai.html` — halaman peserta (dibuka di telefon masing-masing)
- `papar.html` — halaman fasilitator/paparan projektor (kawal soalan + lihat keputusan live)
- `app.js` — soalan sesi & logik Firebase
- `firebase-config.js` — **kena diisi dengan config Firebase anda (langkah di bawah)**

## Langkah 1 — Buat projek Firebase (percuma)
1. Pergi ke https://console.firebase.google.com
2. "Add project" → namakan contoh `libat-urus-mrsm`
3. Matikan Google Analytics (tak perlu) → Create project

## Langkah 2 — Aktifkan Realtime Database
1. Dalam projek, menu kiri → **Build → Realtime Database**
2. "Create Database" → pilih lokasi **Singapore (asia-southeast1)**
3. Mode: pilih **Start in test mode** (benarkan baca/tulis buat sementara)
4. Selepas database dicipta, pergi tab **Rules** dan tampal:
   ```json
   {
     "rules": {
       "libatUrus": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
   Klik **Publish**. (Ini membenarkan sesiapa dengan pautan untuk baca/tulis data sesi — sesuai untuk sesi dalaman pendek. Jangan guna untuk data sensitif jangka panjang.)

## Langkah 3 — Dapatkan config & isi `firebase-config.js`
1. Klik ikon gear ⚙️ (Project settings) di menu kiri atas
2. Scroll ke **Your apps** → klik ikon `</>` (Web app)
3. Nickname: `libat-urus-web` → Register app (jangan tick Firebase Hosting)
4. Firebase akan papar objek `firebaseConfig` — salin semua nilai
5. Buka fail `firebase-config.js` dalam repo ini, gantikan setiap `GANTI_...` dengan nilai sebenar
6. Commit & push perubahan tersebut

## Langkah 4 — Aktifkan GitHub Pages
1. Repo ini → **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save
3. Tunggu ~1 minit, pautan laman akan muncul di situ (contoh: `https://aizuddin13.github.io/libaturusmrsmtaiping/`)

## Guna semasa mesyuarat
1. Buka `papar.html` di projektor/laptop anda (Fasilitator)
2. Kongsikan pautan `sertai.html` kepada guru-guru (QR code atau link pendek)
3. Guru buka pautan di telefon masing-masing, dan paparan akan ikut soalan yang anda pilih di panel Fasilitator
4. Klik "Seterusnya →" untuk bergerak ke soalan seterusnya; keputusan terkini dipaparkan live
5. "Reset Sesi Ini" memadam semua respons jika nak guna semula untuk sesi lain

---

# Ruang Luah — ruang luahan emosi pelajar

- `ruang-luah.html` — halaman pelajar: pilih emosi, tulis, pilih animasi lepaskan (Bakar / Belon / Hanyut / Ronyok). Disimpan **tanpa nama** (tiada nama, kelas atau ID peranti).
- `analisis-emosi.html` — dashboard guru (perlu log masuk): taburan emosi, trend harian, tema/punca, perkataan kerap, luahan "Perlu perhatian" (risiko diri / buli), senarai penuh, eksport CSV.
- `ruang-luah-data.js` — senarai emosi, kata kunci risiko/buli dan tema. Tambah atau ubah kata kunci di sini.
- `database.rules.json` — Firebase Rules lengkap (sesi libat urus + Ruang Luah).

## Setup (sekali sahaja)
1. **Aktifkan log masuk guru:** Firebase Console → Build → **Authentication** → Get started → Sign-in method → **Email/Password** → Enable.
2. **Cipta akaun guru:** tab **Users** → Add user → masukkan emel & kata laluan guru/kaunselor yang dibenarkan.
3. **Tutup pendaftaran awam:** Authentication → Settings → User actions → **nyahtanda "Enable create (sign-up)"**, supaya orang lain tak boleh cipta akaun sendiri.
4. **Rules:** Realtime Database → Rules → tampal isi `database.rules.json`, gantikan `GANTI_EMEL_GURU_1` / `GANTI_EMEL_GURU_2` dengan emel guru (tambah/kurang ikut keperluan) → **Publish**.
   - Pelajar hanya boleh **menghantar** luahan baharu; tak boleh membaca atau memadam.
   - Hanya emel guru yang disenaraikan boleh membaca, menanda "sudah disemak" dan memadam.
5. Kongsi pautan `ruang-luah.html` kepada pelajar (QR code).

## Penting
- Pelajar dimaklumkan di skrin awal bahawa luahan disimpan tanpa nama dan dibaca oleh cikgu/kaunselor. Jangan ubah notis ini tanpa makluman.
- Bincang dengan unit kaunseling & pentadbir: siapa membaca data, tindakan bila ada luahan berisiko, dan berapa lama data disimpan. Padam data lama secara berkala (butang Padam dalam dashboard, atau Firebase Console).
- Pengesanan kata kunci hanya alat bantu: ada luahan berisiko yang tak dikesan, ada yang tersalah tanda. Baca juga senarai penuh.
- Bila pelajar menulis frasa berisiko, skrin akhir memaparkan talian bantuan: Talian HEAL 15555 (8 pagi–12 malam), Befrienders KL 03-7627 2929 (24 jam), Talian Kasih 15999 (24 jam), 999 untuk kecemasan.
