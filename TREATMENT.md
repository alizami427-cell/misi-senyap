# TREATMENT — Misi Senyap: Masak Tengah Malam

- **Format**: Vertical 9:16 (`1080×1920`), `24 fps`
- **Duration**: `59.40 s` (terkunci presisi ke rekaman suara pengguna `audio/voice_raw.wav` dengan `+0.30 s` lead-in dan `+0.80 s` jeda hening bersih tepat di `raw 31.70 s` untuk *PRANG!* + *Silent Beat #1* + *CETEK!*)
- **Language**: Bahasa Indonesia (audio & *burned-in* pop-in captions + `subtitles_id.srt`)
- **Style**: `blocky-toon-shorts` (Chunky beveled 3D + 2–3 band `MeshToonMaterial` cel-shading + warm espresso `#231b14` outlines + swappable 2D expressive faces + comic overlays + shallow physical DoF + speaker-tag pop-in captions)
- **Audio Target**: `−14 LUFS`, 3 lapisan (ambience dapur malam, foley komedi sinkron, skor pizzicato/marimba dengan 2 *silent beat* nyata)
- **Voice Workflow**: Naskah dialog dikirim terlebih dulu (`SCRIPT_DIALOG.md`) **tanpa TTS otomatis**. Pengguna merekam/generate suara per karakter; animasi bibir, ekspresi, *speaker tag*, dan *pop-in caption* lalu disinkronkan presisi ke timestamp audio.

---

## 1. Tiga Kandidat Struktur & Pilihan

1. **Kandidat A — Countdown Timer (Gagal Sebelum Air Mendidih)**
   Dua bersaudara berlomba memasak mi dalam 3 menit sebelum alarm Ibu berbunyi jam 2. Terlalu sibuk dengan grafis hitung mundur sehingga fokus bergeser dari ekspresi wajah ke angka.
2. **Kandidat B — Narasi Voice-Over Dokumenter Alam**
   Adegan masak tengah malam dikomentari narator ala film satwa liar. Lucu, tetapi kurang memaksimalkan *speaker-tag flip* dan *banter* dua arah antar karakter khas `blocky-toon-shorts`.
3. **Kandidat C — Misi Mata-Mata Esakalatif + Plot Twist Hangat *(DIPILIH)***
   Kakak-adik memperlakukan masak mi jam 02:00 seperti operasi penyusupan tingkat tinggi dengan dialog bisik-bisik cepat. Ketegangan dibangun melalui 3 rintangan bunyi kecil (pintu kulkas, bungkus mi, tutup panci), memuncak pada *PRANG!* + *silent beat* + lampu menyala + *speaker-tag flip* Ibu — lalu dibalik dengan *twist* hangat dan *echo* kalimat pembuka.
   - **Alasan dipilih**: Paling pas untuk 45–60 detik, kaya ekspresi 2D (panik, lega, syok, berbinar), punya kontras cahaya dramatis (remang malam → terang benderang), dan memakai ketiga *native moves* gaya ini secara organik.

---

## 2. Logline & Arc

- **Logline**: Pukul 02:00 pagi, dua bersaudara menjalankan operasi senyap demi memasak mi kuah tanpa membangunkan Ibu — sampai satu tutup panci mengkhianati mereka, berujung *twist* tak terduga.
- **Setup (0–25 s)**: Bima & Nadi menyelinap ke dapur gelap, melewati rintangan bunyi pintu kulkas dan bungkus mi sambil saling berbisik panik.
- **Turn (25–42 s)**: Sesaat setelah merayakan keberhasilan, tutup panci tergelincir dan jatuh *PRANG!*. *Silent beat*, saklar lampu *CETEK!*, Ibu muncul dari kegelapan dengan nada datar mematikan.
- **Ending (42–52 s)**: Setelah *silent beat* kedua yang menegangkan, Ibu justru mengeluarkan sebutir telur dan menyuruh mereka sekalian memasakkan satu porsi untuknya. Bima menatap kamera dan membisikkan *echo* pembuka: *"Misi... di-upgrade."*

---

## 3. Benchmark (Referensi Tata Bahasa, Bukan Desain)

- **Referensi**: Komedi sketsa *slice-of-life* vertikal (ritme *whip-in* & *reaction cut*) + adegan pencurian dapur film animasi keluarga klasik.
- **Yang dipelajari**: Timing bisik-bisik yang kontras dengan satu ledakan suara besar; perubahan palet cahaya saat "tertangkap"; siluet tubuh kaku saat ketahuan.
- **Yang TIDAK diambil**: Karakter, seragam, logo merek mi instan, tata letak ruangan, atau melodi apa pun dari karya lain.

---

## 4. Karakter & Palet Aksen (100% Orisinal)

| Karakter | Peran & Siluet | Kostum | Accent Pill Tag |
|---|---|---|---|
| **BIMA** | Kakak (~20 th), "kapten misi" sok tenang tapi gampang panik. Rambut jambul miring gelap. | Kaus *oversized* hijau zaitun kusam (`#6b7a5e`), celana pendek krem. | Teal **`#1fb6aa`** |
| **NADI** | Adik (~16 th), antusias, laper, ceroboh. Rambut poni bulat agak acak. | Hoodie kuning mustard pudar (`#d1a34b`), celana panjang abu hangat. | Amber **`#f59e0b`** |
| **IBU** | Penguasa dapur jam 02:00. Rambut cepol rapi + jepit kayu kecil. | Daster rumah merah bata lembut (`#b35c4e`) bermotif titik krem minimalis, membawa sebutir telur & ikat sawi kecil di reveal akhir. | Coral **`#ef4444`** |

- **Latar dapur**: Dinding krem-zaitun hangat, lemari kayu cokelat redup, kompor gas 2 tungku sederhana, kulkas putih tulang polos tanpa merek, rak piring, meja makan kecil, jendela dengan cahaya bulan kebiruan lembut (saat mode senyap) → berubah terang benderang krem-kuning hangat saat lampu menyala.
- **Properti orisinal**: Dua bungkus mi kuah generik berwarna kuning-oranye polos dengan label ikon mangkuk (tanpa teks merek dagang), panci aluminium bertutup, sendok sayur, mangkuk keramik, 1 butir telur.
- **Outlines**: Warm dark espresso `#231b14` (bukan `#000000`), melunak pada objek latar yang terkena DoF.

---

## 5. Daftar Shot (Shot List)

| Shot | Waktu | Framing | Angle | Gerakan Kamera | Durasi | Alasan |
|---|---|---|---|---|---|---|
| **S01** | 0.0–3.2 s | Close-Up (Bima) | Eye-level | Micro push-in cepat + shake tipis | 3.2 s | Hook 3 detik langsung ke mata melotot & bisikan tegang Bima |
| **S02** | 3.2–7.0 s | Medium Two-Shot | Sedikit low | Pull-back perlahan reveal dapur gelap | 3.8 s | Memperkenalkan Bima & Nadi mengendap di dekat kulkas & kompor |
| **S03** | 7.0–12.0 s | Medium Close (Nadi + Kulkas) | Slight right | Pan pendek ikut tangan buka kulkas | 5.0 s | Rintangan #1: bunyi engsel pintu kulkas *ngik* |
| **S04** | 12.0–15.0 s | Close-Up (Bima) | Eye-level | **Panic zoom-in** (0.20 s ease-out) | 3.0 s | *Native move #1*: keringat dingin biru pop-in + background blur kuat |
| **S05** | 15.0–20.5 s | Medium Two-Shot (Kompor) | Over-counter | Track menyamping ringan ke panci | 5.5 s | Rintangan #2: sobek bungkus mi *KRESS!* di samping Bima yang melotot |
| **S06** | 20.5–25.0 s | Medium Close (Bima & Nadi) | Eye-level | Steady hold (bernapas halus) | 4.5 s | Napas lega palsu: air sudah mendidih, tinggal tutup panci |
| **S07** | 25.0–30.0 s | Insert → Close-Up (Tutup panci & Nadi) | High-to-low whip | Whip tilt mengikuti tutup panci jatuh | 5.0 s | Rintangan #3: *slow-anticipation* tutup goyang, usaha tangkap, lalu jatuh |
| **S08** | 30.0–33.2 s | Extreme Close-Up (Wajah Bima & Nadi) | Symmetrical front | Hard zoom + micro shake saat *PRANG!* lalu **freeze** | 3.2 s | Dampak puncak + **Silent Beat #1** (0.7 s hening total) |
| **S09** | 33.2–36.5 s | Wide Kitchen Reveal | Slight low | Pull-back cepat saat lampu *CETEK!* | 3.3 s | Kontras cahaya dramatis (remang → terang benderang) |
| **S10** | 36.5–40.2 s | Close-Up (Pintu → Ibu) | Slight low (otoritatif) | **Speaker-tag flip** + pan cepat ke Ibu | 3.7 s | *Native move #2*: pill coral **IBU** menyela, *head-snap* keduanya |
| **S11** | 40.2–44.5 s | Medium Two-Shot (Bima & Nadi) | Slight high (mengecil) | Steady hold → perlahan push-in | 4.3 s | Keduanya membeku pasrah + **Silent Beat #2** (0.6 s) sebelum twist |
| **S12** | 44.5–48.8 s | Medium Close (Ibu + Telur & Sawi) | Eye-level | Push-in hangat ringan (bokeh dapur) | 4.3 s | *Twist*: Ibu tersenyum kalem mengangkat telur & sawi |
| **S13** | 48.8–52.0 s | Close-Up (Bima, Nadi blur belakang) | Eye-level | Quick punch-in **Signature Echo** + hold | 3.2 s | Echo opening: mata berbinar lega, *"Misi... di-upgrade."* |

*(Total: 13 shot, ≥ 5 gerakan kamera berbeda: push-in, pull-back, pan/track, whip tilt, panic zoom-in + steady hold).*

---

## 6. Beat Sheet (Per Detik)

- **0.0–3.2 s**: Layar dapur remang. Bima bisik tegang ke kamera (`L01`). Keringat kecil muncul di pelipis.
- **3.2–7.0 s**: Pull-back. Nadi mengacungkan dua bungkus mi polos penuh semangat (`L02`), Bima buru-buru *shhh!* (`L03`).
- **7.0–12.0 s**: Nadi membuka kulkas pelan — *NGIIIIK* (`L04` berbisik panik sambil minta maaf).
- **12.0–15.0 s**: *Panic zoom-in* ke Bima yang menoleh waspada ke lorong kamar (`L05`). Keringat biru pop-in.
- **15.0–20.5 s**: Balik ke kompor. Nadi menyobek bungkus mi — *KRESS!* kelewat kencang (`L06`–`L07`). Bima nutup mulut Nadi gemas.
- **20.5–25.0 s**: Kompor nyala kecil (*klik-tek-fush*). Keduanya lega, senyum bangga ala agen profesional (`L08`–`L09`).
- **25.0–30.0 s**: Nadi menaruh tutup panci di tepi meja (*"Aman, Kak!"* `L10`). Tutup bergetar, miring, melayang — Bima & Nadi berebut menangkap, malah saling menyenggol (`L11`).
- **30.0–33.2 s**: **PRANG!!** Logam memantul dua kali (*prang... ting...*). **SILENT BEAT #1 (0.7 s)** — musik putus total, lampu kulkas & bulan saja, mata keduanya berubah titik kecil syok.
- **33.2–36.5 s**: **J-cut / Saklar**: *CETEK!* Lampu dapur langsung terang hangat benderang. Keduanya kaku seperti patung pegang panci (`L12`).
- **36.5–40.2 s**: **Speaker-tag flip** ke coral **IBU** dari belakang (`L13`): *"Jam dua pagi... masak apa?"* Keduanya *head-snap* 180° dengan suara napas tertahan.
- **40.2–44.5 s**: Bima & Nadi gagap pasrah saling menyalahkan pelan (`L14`–`L15`). **SILENT BEAT #2 (0.6 s)** — hanya bunyi detak jam dinding dan kedipan pelan.
- **44.5–48.8 s**: Ibu melangkah maju, ekspresi datar melembut jadi senyum tipis, mengangkat telur & sawi (`L16`–`L17`).
- **48.8–52.0 s**: Bima & Nadi langsung berubah mata berbinar (*sparkle*). Punch-in ke Bima berbisik penuh kemenangan ke kamera (`L18`: *"Misi... di-upgrade."*). *Ding!* kompor/mangkuk hangat menutup layar.

---

## 7. Cue Map & Grid Musik

- **Tempo dasar**: `116 BPM` (1 ketukan = `0.517 s`, 1 birama 4/4 = `2.069 s`).
- **Bagian A (0.0–25.0 s, ~12 birama)**: *Sneak Pizzicato* — bassoon/plucked cello pelan, shaker halus, woodblock seperti langkah kaki mengendap. Ducked `−12 dB` di bawah dialog.
- **Bagian B (25.0–30.0 s, ~2.5 birama)**: *Escalation* — tempo terasa naik (pola *tremolo/staccato* cepat saat tutup panci goyang & jatuh).
- **Silent Beat #1 (30.5–33.2 s)**: *Dead Silence* (gema *PRANG* luruh habis, hening mutlak 0.7 s sebelum *CETEK!*).
- **Bagian C (33.2–43.5 s, ~5 birama)**: *Caught Sting* — satu hit pizzicato rendah / bass thud saat lampu menyala, lalu hanya dengung kulkas + detak jam dinding pelan yang menegangkan.
- **Silent Beat #2 (43.5–44.5 s)**: *Dead Silence* (0.6–1.0 s sebelum Ibu mengangkat telur).
- **Bagian D (44.5–52.0 s, ~3.5 birama)**: *Cozy Resolution* — marimba/kalimba & pizzicato riang-hangat kembali, berakhir dengan satu *bell/ding* bersih di `51.4 s`.

*(Seluruh titik cut dan keyframe akan digeser presisi setelah durasi asli file audio dari pengguna terukur.)*

---

## 8. Tabel Sound Design

| Seksi | Ambience | Foley Utama | Status Musik |
|---|---|---|---|
| **S01–S02** (Hook & Reveal) | Dengung kulkas malam, jangkrik pelan dari jendela | Langkah kaus kaki di lantai keramik, napas bisik | Pizzicato mengendap (−12 dB) |
| **S03–S04** (Kulkas) | Dengung kulkas sedikit membesar | Engsel kulkas *ngik* panjang, *pop/bloop* keringat biru, *whoosh* zoom-in | Staccato tegang singkat |
| **S05–S06** (Bungkus & Kompor) | Desis air mulai panas | Sobek plastik *KRESS!* nyaring, pemantik kompor *klik-tek-fush* | Pizzicato lega & lincah |
| **S07–S08** (Tutup Panci) | Hening menipis | Getar logam kecil, *whoosh* jatuh, **`PRANG!!`** berbunyi nyaring + pantulan *ting* | Naik cepat → **PUTUS TOTAL** |
| **S09–S11** (Lampu & Ibu) | Detak jam dinding jelas, dengung tipis | Saklar lampu **`CETEK!`** keras, napas kaget *gasp*, kain daster halus | Bass thud → hening tegang |
| **S12–S13** (Twist & Echo) | Dapur hangat nyaman | Suara ketukan telur pelan, *sparkle chime*, *ding!* penutup | Marimba/pizzicato hangat |

---

## 9. Desain Tipografi, Caption & Safe Zone (`1080×1920`)

- **Speaker-Tag Pill**: Kapsul bulat kecil tepat di atas teks caption, menampilkan ikon speaker kecil + nama karakter huruf kapital tebal (`BIMA`, `NADI`, `IBU`) dengan warna aksen masing-masing (Teal `#1fb6aa`, Amber `#f59e0b`, Coral `#ef4444`).
- **Pop-in Caption**: Font sans geometris tebal (self-hosted OFL seperti `Poppins` ExtraBold atau `Fredoka` Bold), warna putih dengan stroke/outline dark espresso `#231b14` (tanpa kotak buram besar), **1–3 kata per pop** disinkronkan ketat ke audio suara pengguna.
- **Posisi Safe Zone**: Pusat horizontal di `y = 66–74%` tinggi frame (`1267–1420 px` pada `1080×1920`), jauh dari tombol UI kanan & strip caption bawah 18%.
- **Subtitle Export**: `subtitles_id.srt` ikut diekspor bersama video final.
- **Tanpa watermark atau kredit pihak luar yang tidak terkait.**

---

## 10. Checklist Keaslian (Originality)

- Tidak ada nama/logo merek dagang (pakai "mi kuah" / bungkus polos).
- Tidak ada karakter, seragam, atau latar milik kreator lain.
- Render akhir dijalankan melalui **GitHub Actions** (`LEMO_ANGLE=swiftshader`) setelah audio pengguna diterima dan disinkronkan.
