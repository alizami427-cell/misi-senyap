# ELEVENLABS PROMPTS — Misi Senyap: Masak Tengah Malam

Panduan siap pakai untuk men-generate suara **BIMA**, **NADI**, dan **IBU** di ElevenLabs (mendukung **Eleven v3 / Text-to-Dialogue** dan **Multilingual v2**).

---

## 1. Voice Design Prompts (Buat 3 Suara Karakter)

Tempel deskripsi berikut di fitur **Voices → Voice Design** di ElevenLabs (bahasa Inggris memberi akurasi karakter terbaik, lalu teks dialognya tetap bahasa Indonesia):

### **BIMA** (Teal `#1fb6aa` — Kakak, kapten misi sok serius)
```text
Young Indonesian male voice, early 20s, warm medium-low tenor, clean studio microphone, dry close-up sound. Naturally expressive comedic timing: sounds overly serious and tactical like a secret agent, yet easily cracks into panicked whispers. Clear Indonesian diction, lively, youthful, zero background noise.
```

### **NADI** (Amber `#f59e0b` — Adik, antusias & ceroboh)
```text
Teenage Indonesian voice, around 16 years old, bright slightly higher-pitched youthful energy, playful and slightly cheeky tone, very expressive and quick to get excited or guilty. Clean dry close-mic recording, clear natural Indonesian pronunciation, suitable for comedic animated shorts.
```

### **IBU** (Coral `#ef4444` — Ibu rumah tangga, datar menegangkan → hangat)
```text
Indonesian mother voice in her mid-40s, grounded warm alto, calm authoritative deadpan delivery that sounds slightly intimidating at first, yet easily softens into a cozy, loving everyday smile. Clean close-up studio audio, clear natural Indonesian diction, no background reverb.
```

---

## 2. Pengaturan Model yang Disarankan

- **Pilihan Terbaik — `Eleven v3` (atau mode `Text to Dialogue`)**
  - Mendukung *inline audio tags* di dalam kurung siku `[...]` agar ekspresi bisik, panik, dan jeda terdengar alami.
  - Stability: `Creative` atau `Natural` (hindari `Robust` agar komedi tidak datar).
- **Alternatif — `Eleven Multilingual v2`**
  - **HAPUS semua tag `[...]`** sebelum generate (jika dibiarkan, v2 dapat membacanya sebagai kata!).
  - Stability: `0.35`–`0.45` · Similarity Boost: `0.75`–`0.85` · Style Exaggeration: `0.45`–`0.65` · Speaker Boost: `ON`.

---

## 3. Script Siap Paste — Mode `Eleven v3` (`Text to Dialogue`)

Jika memakai **Text to Dialogue (Eleven v3)**, Anda bisa membuat 3 speaker (**BIMA**, **NADI**, **IBU**) dan generate satu per satu (atau berkelompok) dengan prompt berikut:

```text
[BIMA] [whispering] [tense] Tahan napas! Satu bunyi aja... tamat kita.
[NADI] [whispering] [excited] Siap, Kapten! Dua mi kuah aman!
[BIMA] [whispering] [panicked] Sssst! Pelan dikit, jangan teriak!
[NADI] [whispering] [nervous] [chuckles nervously] Ups... pintu kulkasnya bunyi, Kak.
[BIMA] [whispering] [serious] [dramatic] Diam. Jangan bergerak. Cek situasi...
[NADI] [whispering] [relieved] Aman! Aku buka bungkusnya sekarang ya.
[BIMA] [whispering] [shouting quietly] [panicked] Woi! Itu mah kedengeran sampai rumah sebelah!
[NADI] [whispering] [defensive] [whiny] Ya maaf, plastiknya bandel banget.
[BIMA] [whispering] [relieved] [proud] Oke... air udah panas. Kita berhasil, Dek.
[NADI] [whispering] [casual] [confident] Pake tutup panci ini ya? Aman, Kak!
[BIMA] [panicked] [urgent] Eh— jangan di pinggir— AWAS!
[NADI] [whispering] [flat] [defeated] Mati kita...
[IBU] [calm] [deadpan] [low voice] Jam dua pagi... masak apa?
[BIMA] [nervous] [stuttering] E-eh... anu, Bu... cuma ngecek kompor kok...
[NADI] [nervous] [panicked] Iya, Bu... bukan mi kuah kok... eh...
[IBU] [stern] [calm] Kalian tuh ya... masak mi jam segini... [short pause]
[IBU] [warm] [amused] ...kok nggak pakai telur? Tambahin satu, punya Ibu juga.
[BIMA] [whispering] [cool] [smug] Misi... di-upgrade.
```

---

## 4. Prompt Per Baris (Untuk File Terpisah `L01`–`L18`)

Jika di-generate satu per satu (paling rapi untuk sinkronisasi animasi bibir & caption!), simpan dengan nama file ini:

| File | Karakter | Prompt `Eleven v3` (pakai tag) | Teks Bersih `Multilingual v2` (tanpa tag) |
|---|---|---|---|
| `L01_bima.mp3` | BIMA | `[whispering] [tense] Tahan napas! Satu bunyi aja... tamat kita.` | `Tahan napas! Satu bunyi aja... tamat kita.` |
| `L02_nadi.mp3` | NADI | `[whispering] [excited] Siap, Kapten! Dua mi kuah aman!` | `Siap, Kapten! Dua mi kuah aman!` |
| `L03_bima.mp3` | BIMA | `[whispering] [panicked] Sssst! Pelan dikit, jangan teriak!` | `Sssst! Pelan dikit, jangan teriak!` |
| `L04_nadi.mp3` | NADI | `[whispering] [nervous] Ups... pintu kulkasnya bunyi, Kak.` | `Ups... pintu kulkasnya bunyi, Kak.` |
| `L05_bima.mp3` | BIMA | `[whispering] [serious] Diam. Jangan bergerak. Cek situasi...` | `Diam. Jangan bergerak. Cek situasi...` |
| `L06_nadi.mp3` | NADI | `[whispering] [relieved] Aman! Aku buka bungkusnya sekarang ya.` | `Aman! Aku buka bungkusnya sekarang ya.` |
| `L07_bima.mp3` | BIMA | `[whispering] [panicked] Woi! Itu mah kedengeran sampai rumah sebelah!` | `Woi! Itu mah kedengeran sampai rumah sebelah!` |
| `L08_nadi.mp3` | NADI | `[whispering] [defensive] Ya maaf, plastiknya bandel banget.` | `Ya maaf, plastiknya bandel banget.` |
| `L09_bima.mp3` | BIMA | `[whispering] [proud] Oke... air udah panas. Kita berhasil, Dek.` | `Oke... air udah panas. Kita berhasil, Dek.` |
| `L10_nadi.mp3` | NADI | `[whispering] [confident] Pake tutup panci ini ya? Aman, Kak!` | `Pake tutup panci ini ya? Aman, Kak!` |
| `L11_bima.mp3` | BIMA | `[panicked] [urgent] Eh— jangan di pinggir— AWAS!` | `Eh— jangan di pinggir— AWAS!` |
| `L12_nadi.mp3` | NADI | `[whispering] [defeated] Mati kita...` | `Mati kita...` |
| `L13_ibu.mp3` | IBU | `[calm] [deadpan] Jam dua pagi... masak apa?` | `Jam dua pagi... masak apa?` |
| `L14_bima.mp3` | BIMA | `[nervous] [stuttering] E-eh... anu, Bu... cuma ngecek kompor kok...` | `E-eh... anu, Bu... cuma ngecek kompor kok...` |
| `L15_nadi.mp3` | NADI | `[nervous] [panicked] Iya, Bu... bukan mi kuah kok... eh...` | `Iya, Bu... bukan mi kuah kok... eh...` |
| `L16_ibu.mp3` | IBU | `[stern] [calm] Kalian tuh ya... masak mi jam segini...` | `Kalian tuh ya... masak mi jam segini...` |
| `L17_ibu.mp3` | IBU | `[warm] [amused] ...kok nggak pakai telur? Tambahin satu, punya Ibu juga.` | `...kok nggak pakai telur? Tambahin satu, punya Ibu juga.` |
| `L18_bima.mp3` | BIMA | `[whispering] [smug] Misi... di-upgrade.` | `Misi... di-upgrade.` |

---

## 5. Bonus: Prompt SFX ElevenLabs (Opsional)

Kalau mau sekalian generate SFX realistis di **ElevenLabs Sound Effects** (jika tidak, saya tetap buatkan foley sintesis saat mixing):

- **Kulkas ngik (`sfx_fridge_creak.mp3`, ~1.2 s)**: `Old refrigerator door opening slowly with a subtle tense metallic rubber creak in a quiet night kitchen, dry close recording`
- **Sobek bungkus mi (`sfx_wrapper_rip.mp3`, ~1.0 s)**: `Loud sudden crinkling and tearing of a plastic instant noodle wrapper in a dead silent kitchen, crisp sharp high frequencies`
- **Tutup panci jatuh (`sfx_lid_crash.mp3`, ~2.5 s)**: `Heavy aluminum pot lid slipping and crashing loudly onto ceramic kitchen tile floor, echoing metallic clatter with two diminishing wobbles, dramatic comedic silence after`
- **Saklar lampu (`sfx_light_switch.mp3`, ~0.5 s)**: `Sharp loud plastic wall light switch click flipping on in a quiet indoor room, dry crisp transient`
- **Kompor gas (`sfx_stove_ignite.mp3`, ~1.2 s)**: `Gas stove igniter clicking twice followed by a soft blue flame whoosh lighting up`

---

## Cara Kirim Balik

Taruh semua file di folder proyek:
`/data/user/0/ai.antialp/files/home/projects/misi-senyap/audio/lines/`

(atau beri tahu path foldernya di `/sdcard/...`, lalu saya salin dan langsung kunci timing animasi, ekspresi, *speaker tag*, dan *pop-in caption*-nya!).
