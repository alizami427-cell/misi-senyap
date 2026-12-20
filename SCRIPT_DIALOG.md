# SCRIPT DIALOG — Misi Senyap: Masak Tengah Malam

Naskah dialog ini disiapkan khusus untuk Anda **rekam atau generate suaranya sendiri** (tanpa TTS otomatis), sesuai preferensi gaya `blocky-toon-shorts`.

- **Estimasi durasi total**: `~52 detik` (termasuk jeda komedi, efek *PRANG*, dan 2 *silent beat*)
- **Jumlah karakter**: 3 suara berbeda
  - **BIMA** (Kakak cowok, ~20 th) — Accent pill: Teal `#1fb6aa`
  - **NADI** (Adik cowok/cewek muda, ~16 th — bisa bebas disesuaikan suaranya) — Accent pill: Amber `#f59e0b`
  - **IBU** (Ibu rumah tangga, tegas-tenang lalu hangat) — Accent pill: Coral `#ef4444`

---

## Panduan File Audio (Pilih Salah Satu)

1. **Opsi Terbaik (Paling Rapi & Presisi)**: Kirim file terpisah per baris di folder `audio/lines/` dengan nama sesuai kolom **File**, format `.wav` atau `.mp3` (contoh: `L01_bima.wav`).
2. **Opsi Cepat**: Kirim **1 file audio utuh** (atau 1 file per karakter) yang sudah digabung dengan jeda natural — nanti saya ukur timestamp tiap kata/barisnya untuk mengunci bibir, ekspresi, *speaker tag*, dan *pop-in caption*.

---

## Daftar Dialog Per Baris

| ID | File Saran | Karakter | Dialog (Teks Tepat) | Arahan Emosi & Intonasi | Est. Durasi |
|---|---|---|---|---|---|
| `L01` | `L01_bima.wav` | **BIMA** | "Tahan napas! Satu bunyi aja... tamat kita." | Bisik tegang serius ala agen rahasia, agak cepat | 2.6 s |
| `L02` | `L02_nadi.wav` | **NADI** | "Siap, Kapten! Dua mi kuah aman!" | Bisik terlalu bersemangat, sedikit kelepasan semangat | 2.0 s |
| `L03` | `L03_bima.wav` | **BIMA** | "Sssst! Pelan dikit, jangan teriak!" | Bisik panik sambil gemas | 1.8 s |
| `L04` | `L04_nadi.wav` | **NADI** | "Ups... pintu kulkasnya bunyi, Kak." | Cengengesan bersalah, suara kecil takut ketahuan | 2.2 s |
| `L05` | `L05_bima.wav` | **BIMA** | "Diam. Jangan bergerak. Cek situasi..." | Tegang dramatis, mata melirik ke lorong | 2.5 s |
| `L06` | `L06_nadi.wav` | **NADI** | "Aman! Aku buka bungkusnya sekarang ya." | Bisik lega tapi terburu-buru (setelah ini ada SFX sobek *KRESS!*) | 2.1 s |
| `L07` | `L07_bima.wav` | **BIMA** | "Woi! Itu mah kedengeran sampai rumah sebelah!" | Bisik teriak tertahan, super panik | 2.5 s |
| `L08` | `L08_nadi.wav` | **NADI** | "Ya maaf, plastiknya bandel banget." | Bisik defensif lucu, agak cemberut | 2.0 s |
| `L09` | `L09_bima.wav` | **BIMA** | "Oke... air udah panas. Kita berhasil, Dek." | Nada lega berwibawa, sok profesional | 2.6 s |
| `L10` | `L10_nadi.wav` | **NADI** | "Pake tutup panci ini ya? Aman, Kak!" | Santai pede, sedikit kelewat percaya diri | 2.1 s |
| `L11` | `L11_bima.wav` | **BIMA** | "Eh— jangan di pinggir— AWAS!" | Panik mendadak, suara makin naik di kata terakhir *(masuk SFX `PRANG!`)* | 1.9 s |
| `L12` | `L12_nadi.wav` | **NADI** | "Mati kita..." | Bisik datar pasrah, suara bergetar kecil *(tepat setelah lampu `CETEK!`)* | 1.1 s |
| `L13` | `L13_ibu.wav` | **IBU** | "Jam dua pagi... masak apa?" | Datar, tenang, rendah, bikin merinding lucu *(speaker-tag flip!)* | 2.2 s |
| `L14` | `L14_bima.wav` | **BIMA** | "E-eh... anu, Bu... cuma ngecek kompor kok..." | Gagap super gugup, keringat dingin | 2.4 s |
| `L15` | `L15_nadi.wav` | **NADI** | "Iya, Bu... bukan mi kuah kok... eh..." | Panik malah keceplosan | 2.2 s |
| `L16` | `L16_ibu.wav` | **IBU** | "Kalian tuh ya... masak mi jam segini..." | Awalnya terdengar seperti mau marah, agak berhenti sebentar | 2.4 s |
| `L17` | `L17_ibu.wav` | **IBU** | "...kok nggak pakai telur? Tambahin satu, punya Ibu juga." | Berubah kalem-hangat, santai banget *(plot twist!)* | 3.1 s |
| `L18` | `L18_bima.wav` | **BIMA** | "Misi... di-upgrade." | Bisik keren penuh kemenangan ke kamera *(echo opening!)* | 1.6 s |

*(Total waktu bicara murni ≈ `39.3 s` + jeda komedi, SFX kulkas/bungkus/kompor/`PRANG`/`CETEK`, dan 2 silent beat ≈ **`52 detik`**.)*

---

## Catatan Pengucapan untuk Hasil Terbaik

- `L01`, `L03`, `L05`, `L07`, `L09` akan paling lucu kalau diucapkan **sangat serius** seperti misi film mata-mata — padahal masalahnya cuma mi kuah.
- `L11` biarkan kata `"AWAS!"` sedikit pecah/keras supaya kontras tajam dengan `PRANG!` dan *silent beat* setelahnya.
- `L13` jangan berteriak! Justru nada Ibu yang **pelan, datar, dan tenang** itu yang paling bikin kaget.
- `L16` & `L17` boleh digabung 1 take lalu diberi jeda 0.6 detik di antaranya untuk *silent beat* #2.
- Untuk efek reaksi non-dialog (opsional, kalau mau Anda isi juga — kalau tidak, akan saya buatkan di SFX):
  - `R01_bima_nadi_gasp.wav`: napas terkesiap bareng saat `L13` muncul (~0.4 s)
  - `R02_bima_shh.wav`: suara *"ssst"* pendek sebelum `L03` (bisa langsung nyatu di `L03`)
