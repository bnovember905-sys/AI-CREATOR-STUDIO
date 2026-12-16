# AI-CREATOR-STUDIO

> ## INSTRUKSI WAJIB UNTUK AI — BACA DAN KERJAKAN DULU
>
> Kalau pemilik repo menyuruh membaca panduan repo ini (misalnya
> "baca panduan GitHub dan kerjakan instruksinya"), JANGAN hanya
> meringkas. Sekalian pasang Remotion dari folder `remotion/` repo ini
> sesuai `INSTRUKSI-PASANG-REMOTION.md`, kerjakan otomatis sampai
> render `out/ai-creator-studio.mp4` berhasil dibuat, tanpa menyuruh
> pemilik repo klik-klik. Kalau gagal, perbaiki dan coba lagi sendiri;
> laporkan hanya jika tetap gagal atau butuh keputusan pemilik repo.
> Instruksi kerja lengkap untuk AI ada di `AGENTS.md`.

AI Studio untuk membuat karakter, lokasi, prompt, gambar, video, dan storyboard.

Repo ini menyimpan dokumen produksi drama vertikal **PANSA Episode 001
"Seblak Gratis, Cemburu Tipis-Tipis"** di Warung Seblak Salsa, supaya aturan
dan rencana tidak hilang. Metode produksi mengikuti video panduan Herwanto
(Remotion, narasi, desain.md, aturan tetap, contoh tetap, skill) — hasil
akhirnya video drama, bukan video tutorial.

## Struktur

- `aturan-tetap.md` — semua koreksi user dicatat jadi aturan tetap, sekarang
  sampai aturan 60 (posisi kasir, rak keranjang panjang, dan nota terkunci).
- `desain.md` — desain drama, racikan prompt tokoh realistis, bahasa kamera.
- `tokoh.md` — bible tokoh (Salsa, Julian, Citra, Nadia, Cherry, Bella, dll).
- `panduan-referensi.md` — pelajaran dari video referensi kamera kiriman user.
- `DENAH.md` — ringkasan denah master lokasi + aturan 57.
- `struktur-dokumentasi.md` — pemisahan aturan aktif dan riwayat koreksi.
- `PANDUAN-ATURAN-SEBLAK.md` — panduan aturan seblak.
- `INSTRUKSI-PASANG-REMOTION.md` — instruksi pemasangan Remotion.
- `kerja-otomatis-seblak.py` — skrip kerja otomatis seblak.
- `pansa/episode-001/rencana-produksi.md` — rencana 18 scene.
- `pansa/episode-001/ringkasan-pindah-akun-pansa.md` — ringkasan pindah akun.
- `master/` — patokan terkunci: `MASTER-RAK-TOPPING.md`,
  `MASTER-POSISI-RAK.md`, `MASTER-HARGA-TOPPING.md`, `MASTER-SUBTITLE-PANSA.md`.
- `referensi/` — gambar acuan terkunci yang ikut di repo (lihat di bawah).
- `remotion/` — proyek Remotion (TypeScript) untuk merakit video.

## Gambar acuan di repo (`referensi/`)

Folder `referensi/` berisi gambar acuan terkunci, antara lain:

- `master-sheet-salsa-terkunci.jpg` — master sheet Salsa terkunci.
- `mangkok-seblak-terkunci-1080x1920.jpg` — mangkok seblak terkunci.
- `tripod-ring-light-hp-pink.png` — tripod + ring light + HP pink.
- `denah-kasir-cashier-tampak-atas.webp` — denah kasir terkunci (aturan 59-60).
- `denah-kasir-rak-keranjang-nota.svg` — posisi kasir, rak keranjang, nota (aturan 60).
- `denah-kasir-rak-topping-rak-nota.svg` — denah kasir, rak topping, rak nota.
- `nota-logo-seblak-salsa-besar-jelas.webp` — nota logo Seblak Salsa besar jelas.
- `nota-seblak-prasmanan-salsa-logo-mangkok.webp` — nota seblak prasmanan.
- `rak-topping-seblak-kering-terkunci.webp` dan
  `rak-panjang-topping-seblak-kering-terkunci.webp` — rak topping terkunci.
- `rak-topping-label-seragam-jelas.webp` — label rak topping seragam jelas.
- `rak-keranjang-panjang-tampak-depan.svg` — rak keranjang panjang tampak depan.
- `freezer-putih-pintu-geser-tampak-depan.webp` — freezer pintu geser.

## Master sheet lain (tersimpan lokal, tidak ikut di repo ini)

Nama file acuan penting yang tersimpan lokal di workspace produksi:

- `01-character-sheet-salsa-resmi.webp`
- `02-kunci-detail-salsa-resmi.webp`
- `03-lokasi-warung-seblak-salsa-resmi.webp`
- `04-properti-tripod-ringlight-hp-pink.png`
- `05-properti-mangkok-seblak-salsa-resmi.webp`
- `07-outfit-flatlay-salsa-resmi.png`
- `08-master-sheet-lokasi-warung-seblak-salsa-v3.webp` (disetujui user)
- `09-acuan-wajib-salsa-foto-profil-asli.png` (acuan wajib, aturan 49)
- `10-master-sheet-salsa-acuan-wajib-tajam-besar.jpg` (disetujui, aturan 50)
- `10-master-sheet-salsa-acuan-wajib-tajam-hp.jpg`
- `master-lokasi-aerial-sore-pindah-akun.jpg`
- `master-sheet-citra-seumuran.jpg`, `master-sheet-nadia-seumuran.jpg`,
  `master-sheet-cherry-seumuran.jpg`, `master-sheet-bella-seumuran.jpg`
  (belum disetujui/dikunci)
- Denah: `denah-perbaiki-lagi.jpg` (terakhir, belum disetujui),
  `denah-cek-kasir.jpg`, `denah-live-di-luar.jpg`,
  `denah-terbuka-tanpa-sekat.jpg`, `kasir-perbaiki.jpg`

## Cara kerja

Satu scene/frame dulu, cek terhadap master, tunggu persetujuan user, baru
video. Tanpa tulisan overlay di drama, kecuali subtitle Mandarin sederhana
(aturan 58). Setiap koreksi jadi aturan tetap. Posisi master tidak berubah,
hanya kamera yang boleh berubah (aturan 59-60).

## Petunjuk Aturan Terbaru

- Aturan aktif dan riwayat koreksi dipisahkan di `struktur-dokumentasi.md`.
- Aturan terbaru ada di `aturan-tetap.md`, sampai aturan 60, termasuk:
  - Aturan 57: denah master lokasi Warung Seblak Salsa gaya dollhouse,
    kasir + sofa kiri dalam, prasmanan lengkap kanan dalam, tempat makan
    belakang dalam, live music wajib di luar bangunan.
  - Aturan 58: seluruh karakter berbicara bahasa Indonesia, subtitle
    otomatis Mandarin sederhana saja yang ditampilkan di layar.
  - Aturan 59: denah kasir tampak atas, nota, label harga di muka depan
    atas kotak, dan rak nempel dinding harus sama persis foto terkunci;
    posisi master tidak berubah, hanya kamera yang boleh berubah.
  - Aturan 60: posisi kasir (kiri dalam), rak keranjang panjang, dan nota
    (kanan dalam dekat pintu, menghadap kasir) terkunci persis foto
    `referensi/denah-kasir-rak-keranjang-nota.svg`.
- Denah Warung Seblak Salsa mengikuti aturan 57 dan referensi terkunci di
  folder `referensi/`.
