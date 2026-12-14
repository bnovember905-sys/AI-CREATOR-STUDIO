# Desain Video Drama — mrz

## Koreksi format (2026-12-13)

Video contoh (`contoh-tetap.mp4`, TikTok @herwanto_herman, "Cara Edit
Video Pakai Muse, Gratis") adalah **panduan/metode produksi**, bukan
format hasil. Metode yang diambil: pasang Remotion sekali, siapkan
narasi, tulis desain, catat aturan tetap, contoh tetap, kumpulkan jadi
skill. **Hasil akhirnya adalah video drama.** Jangan membuat video
tutorial/langkah (label LANGKAH, strip langkah, checklist pemasangan,
kartu panduan) kecuali user eksplisit meminta tutorial.
`out/video-pertama.mp4` hanya arsip bukti pipeline.

## Format produksi

- Kanvas 1080x1920 (9:16), 30fps, keluaran H.264 + AAC (mp4).
- Area aman: margin samping ±64px; subtitle di bawah-tengah dengan ruang
  ±220px dari bawah agar tidak tertutup UI platform. Judul episode hanya
  di awal (2–4 detik), boleh disertai placeholder akun `@mrz` kecil.
- Durasi tipikal episode pendek: 25–90 detik; drama latihan 20–35 detik.

## Struktur cerita

1. **Hook konflik 0–3 detik**: kalimat/kejadian paling menegangkan atau
   mengharukan lebih dulu, bukan perkenalan panjang.
2. **Perkenalan tokoh/situasi**: siapa, di mana, apa masalahnya.
3. **Konflik naik**: dialog memperdalam masalah, emosi bertambah.
4. **Titik balik / twist**: fakta baru yang mengubah makna adegan awal.
5. **Emosi puncak**: reaksi tokoh, jeda, musik/SFX menipis.
6. **Cliffhanger "Bersambung..."** atau penutup yang tuntas.
7. **CTA komentar singkat**, mis. "Mau part 2? Tulis di komentar."

Cerita orisinal atau dari user. Satu episode satu konflik utama.

## Visual adegan

- Latar suasana per lokasi dari vektor/gradien + properti: rumah malam,
  hujan di jendela, warung, kantor, jalan, dsb. Latar harus hidup:
  hujan bergerak, lampu berayun/berkedip halus, uap makanan, daun,
  partikel debu/cahaya.
- Palet mengikuti suasana (malam hangat kekuningan, hujan biru-abu,
  pagi terang). Biru cerah `#1E88C7`-ish dan navy `#0B2A4A` dari contoh
  hanya aksen UI (kotak subtitle, judul awal, teks "Bersambung..."),
  bukan latar grid tutorial.
- Tokoh ilustrasi sederhana dan **konsisten** antar adegan/episode:
  bentuk, warna pakaian, ciri (rambut, kacamata, dsb.) sesuai
  `tokoh.md`. Ekspresi berubah mengikuti emosi: senyum, cemas, kaget,
  sedih/menahan tangis, lega. Tokoh selalu bergerak halus (bernapas,
  mengangguk, menoleh, tangan bergerak) — tidak ada tokoh beku.
- Kamera: zoom-in/out atau pan pelan tiap adegan; close-up untuk emosi
  puncak. Transisi antar adegan fade/whoosh, tidak potongan kasar.
- Properti ikut bercerita (piring kosong, HP bergetar, surat, payung)
  dan bergerak/berbunyi saat dipakai.

## Dialog, narator, subtitle

- Dialog tokoh dan narator dibedakan: narator untuk membuka adegan,
  lompat waktu, dan menutup; dialog untuk konflik dan emosi.
- Suara berbeda per tokoh bila TTS memungkinkan; catat suara tiap tokoh
  di `tokoh.md` supaya konsisten antar episode. Bila tidak memungkinkan,
  narator + dialog bersubtitle nama pembicara, dan catat keterbatasannya.
- Subtitle: kotak membulat bawah-tengah, nama pembicara ditampilkan
  (mis. "Ayah: ..."), frasa pendek, maksimal 2 baris, bold ±46–52px,
  kontras tinggi, muncul fade+naik mengikuti ucapan. Bukan karaoke.

## Gerakan dan efek suara

- Semua elemen bergerak; setiap gerakan/aksi ada efek suaranya, natural:
  pintu, notif/getar HP, langkah kaki, piring/sendok, hujan, guntur
  pelan, detak jantung saat tegang, whoosh transisi, pop halus untuk
  teks judul/"Bersambung...".
- Volume SFX di bawah suara; musik latar hanya sintesis lokal atau
  bebas lisensi yang jelas, sangat pelan, menipis di emosi puncak.
- SFX lokal ada di `remotion/public/sfx/`; buat bunyi baru dengan
  sintesis lokal (ffmpeg/python) dengan cara yang sama.

## Narasi / suara

- Bawaan: TTS Bahasa Indonesia dibuatkan Muse langsung (skill
  `/opt/muse/skills/spoken-audio/SKILL.md`), user tidak perlu
  ElevenLabs/API key. Jangan meminta kredensial apa pun.
- Opsi: rekaman suara kiriman user (termasuk hasil ElevenLabs sendiri);
  subtitle dan timing adegan disesuaikan ke rekaman itu.

## Bible tokoh

Tokoh tetap dicatat di `tokoh.md`: nama, sifat, penampilan (warna
pakaian, ciri), suara TTS, dan hubungan antar tokoh. Tokoh baru
ditambahkan ke sana sebelum episode berikutnya dibuat, supaya konsisten.

## Yang dilarang untuk drama

- Label LANGKAH, strip langkah, checklist/progress tutorial, kartu
  panduan, struktur naskah tutorial.
- Watermark TikTok, identitas/avatar kreator asli (@herwanto_herman)
  sebagai milik user; placeholder akun `@mrz` sampai user memberi akun
  aslinya.
- Musik, cerita, dialog, atau aset berhak cipta orang lain.
- Klaim "gratis tanpa syarat"; Remotion punya ketentuan lisensi sendiri
  untuk penggunaan komersial/perusahaan besar yang perlu dicek user
  bila relevan.

## Racikan prompt adegan (terbuka, bukan rahasia/DM)

Inspirasi dari video kedua kiriman user (@konongxyz, potret realistis
rintik hujan dari prompt teks): yang diambil adalah disiplin racikan
prompt + auto-check-nya, bukan CTA umpan DM atau prompt disensor.
Racikan kita terbuka di file ini. Klaim "1 prompt" video itu tidak
terverifikasi dan potret satu shot belum menjawab drama multi-adegan,
jadi racikan ini diadaptasi per adegan drama.

Dua mode visual (pilihan user 2026-12-13: "Tokoh realistis seperti
video itu"):
1. **Tokoh realistis AI** (BAWAAN): klip/gambar per adegan digenerate
   dari racikan prompt di bawah, lalu dirakit + subtitle + SFX di
   Remotion. Tokoh realistis lahir dari tokoh cerita user (nama, umur,
   ciri di `tokoh.md`) supaya wajah konsisten antar adegan — jangan
   generate tokoh realistis acak sebelum cerita/tokohnya ada.
2. **Ilustrasi konsisten** (cadangan saja): tokoh vektor dari `tokoh.md`,
   dipakai bila user minta atau mode realistis gagal konsisten.
   `out/drama-latihan.mp4` memakai mode ini hanya sebagai bukti alur
   cerita/subtitle/SFX; visual final drama user adalah realistis.

Struktur racikan prompt tiap adegan (isi semua, jangan dikosongkan):
- Tokoh konsisten: rujuk `tokoh.md` (nama, usia, ciri wajah, rambut,
  pakaian tetap) — kata-kata yang sama persis di setiap adegan/episode.
- Ekspresi/emosi adegan ini: mis. menahan tangis, kaget, lega; tatapan
  ke lawan main/kamera.
- Detail kulit natural: pori terlihat, tekstur kulit nyata, tidak
  plastik, tidak terlalu mulus/filter kecantikan berlebihan.
- Cahaya: sumber dan arah (lampu meja hangat, cahaya jendela hujan),
  bayangan lembut, kontras sinematik.
- Kamera/framing 9:16: tentukan dari fungsi adegan (lihat "Bahasa
  kamera" di bawah), posisi tokoh, ruang aman bawah untuk subtitle,
  gerakan kamera pelan (dolly-in/pan halus).
- Gerakan natural pelan: berkedip wajar, napas, gerakan kepala/tangan
  kecil; hindari gerakan besar yang merusak wajah.
- Latar/suasana: lokasi, properti kunci, cuaca (mis. rintik hujan di
  kaca), kedalaman latar.
- Larangan (negative prompt): kaku, plastik, wajah berubah dari tokoh,
  mata/tangan aneh, jari berlebih, teks/watermark, logo.

Auto-check sebelum hasil dipakai (wajib, periksa frame hasil generate):
wajah konsisten dengan tokoh, mata dan tangan wajar, kulit natural tidak
plastik, gerakan natural tidak patah, framing 9:16 dan ruang subtitle
aman, kepala/kaki tidak terpotong pada full shot, proporsi tubuh wajar
tidak memendek. Gagal salah satu: generate ulang dengan racikan
diperbaiki, jangan dipaksakan masuk episode.

## Bahasa kamera (bahan referensi user, 2026-12-13)

Dari 4 video kiriman user (`panduan-referensi.md`, salinan di
`referensi/`): @yeppushop "5 tripod angles", @gavinvisual
"4 ANGLE FOTOGRAFI", @reresart_ "Tips Vidio kelihatan tinggi",
@giri.ai 9 camera angle AI-generated di gunung golden hour.
Keempatnya video tips kamera; yang diambil bahasa framing-nya untuk
drama, bukan format tipsnya, wajahnya, atau watermark-nya.

Peta framing per fungsi adegan (tulis pilihan ini di prompt):
- **Full body** (perkenalan tokoh/tempat, tokoh masuk ruangan):
  kepala–kaki utuh, ruang napas di atas kepala dan bawah kaki, tokoh
  di tengah/simetris, latar bersih satu titik fokus.
- **Half body up** (dialog, emosi): pinggang ke atas, kamera sejajar
  wajah, gestur tangan terlihat.
- **Detail** (aksi/bukti: tangan, properti, leher-ke-bawah tanpa
  wajah): kamera rendah sejajar lutut/properti, sisipan close-up di
  tengah shot lebar.
- **Close-up wajah** (emosi puncak/twist).

Full shot terlihat tinggi/proporsional (resep @reresart_ + @yeppushop):
kamera sejajar pusar/perut — bukan sejajar mata — jarak cukup jauh
(±3 langkah) agar badan utuh masuk frame, komposisi simetris tokoh di
tengah, latar bersih/polos bila cocok dengan cerita, garis pakaian
vertikal (celana/rok lurus, atasan kontras latar), pose tegak. Di
prompt tulis eksplisit: "full body shot, camera at navel height,
subject centered symmetrically, whole body head-to-feet in frame,
space above head and below feet, tall proportionate figure".

Angle sebagai bahasa emosi (adaptasi @gavinvisual, pilih per adegan):
- Eye level: dialog setara, jujur, netral.
- High angle (kamera di atas tokoh): tertekan, kalah, diawasi, sedih.
- Low angle (kamera di bawah tokoh): berkuasa, mengancam, bangkit,
  terlihat tinggi/gagah.
- Frog eye (kamera sejajar lantai): terjatuh, momen dramatis,
  menatap ke atas.
Jangan monoton eye level; perubahan angle menandai perubahan kuasa/
emosi. Tulis angle + tinggi kamera eksplisit di tiap prompt adegan.

Lainnya dari referensi: gestur tangan spesifik yang menegaskan dialog
(menunjuk, menghitung, tangan di pinggang, memegang properti) dan
gerakan kecil hidup (melangkah, berputar) — jangan "berdiri diam";
teks hook/judul episode besar di tengah terbaca tanpa suara hanya
2–4 detik di awal lalu hilang; perlihatkan reaksi/akibat di layar,
bukan narasi menjelaskan semuanya; pakaian tokoh konsisten sepanjang
episode sebagai identitas visual (catat di `tokoh.md`).

Perpustakaan gerakan kamera (dari @giri.ai; satu adegan satu gerakan
utama, dipilih dari emosi/fungsi adegan — jangan semua angle dalam
satu klip, dan jangan tampilkan label "CAMERA ANGLE" di drama final):
- **Foreground framing** (daun/benda blur di depan, tokoh di tengah):
  adegan mengintip, rahasia, diawasi.
- **Parallax walk** (tokoh berjalan, latar bergeser berlapis):
  perjalanan, keputusan, berangkat.
- **Shoulder tracking** (kamera di belakang bahu, tokoh menoleh):
  mengikuti tokoh, pengungkapan, masuk ke tempat baru.
- **Low angle landscape** (kamera rendah, langit luas): tokoh
  berkuasa/heroik, sekaligus terlihat tinggi.
- **Wide orbit shot** (kamera mengorbit perlahan mengelilingi tokoh):
  emosi puncak, kebebasan, kesadaran baru.
- **Leading lines** (jalan/garis mengarah ke tokoh/tujuan): tujuan,
  harapan, perjalanan menuju sesuatu.
- **Reveal shot** (ruang/lanskap kosong dulu, tokoh masuk frame):
  kemunculan tokoh, twist, kejutan.
- **High angle landscape** (kamera tinggi, tokoh kecil): terpojok,
  kalah, kecil di hadapan keadaan.
- **Drone pull back** (kamera mundur menjauh, tokoh mengecil):
  penutup episode, cliffhanger, perpisahan.

Konsistensi lintas adegan (pelajaran utama video @giri.ai): deskripsi
tokoh + pakaian + lokasi + cahaya ditulis sama persis di prompt tiap
adegan (cahaya sinematik terencana, mis. golden hour, dijaga sama
dalam satu rangkaian adegan), dan label AI-generated ditampilkan
terbuka bila diposting. Auto-check ditambah: ejaan teks/logo di
pakaian dan properti (di video referensi ejaan logo hoodie berubah
antar adegan — cacat yang harus ditolak), sepatu, dan bentuk latar
tidak berubah. Hindari teks/logo di pakaian tokoh drama bila tidak
perlu, karena paling rawan berubah.

Eyeline continuity (koreksi user 2026-12-13, PANSA Scene 01:
"Kenapa tidak menatap ke hp tripod"): tokoh wajib menatap objek/lawan
bicara yang benar sesuai aksi. Merekam promosi ke HP tripod berarti
tatapan/dialog ke lensa HP itu (komposisi kamera utama di
belakang/samping tripod, HP terlihat foreground, tatapan tokoh jelas
ke arah HP), bukan lurus ke kamera utama. Penonton merasa ditatap
hanya bila kamera utama adalah POV HP tersebut. Tulis arah tatapan
eksplisit di prompt dan periksa eyeline di auto-check frame.

Aturan tokoh realistis: harus tokoh fiktif; jangan meniru wajah orang
nyata atau identitas kreator mana pun. Beri label AI bila diposting
sesuai aturan platform, dan jangan mengklaim hasil syuting kamera.

Tanpa tulisan overlay (keputusan final user 2026-12-13, "Tanpa
tulisan untuk semua scene"): semua scene drama user tanpa judul
episode, subtitle nama pembicara, teks CTA/"Bersambung...", dan label
AI-generated yang dibakar; suara dialog tetap, gambar bersih.
Tulisan dalam adegan sesuai master sheet tetap ada (papan nama,
neon Live Music, logo mangkok). Bagian subtitle/judul di atas
nonaktif untuk hasil user sampai ia mengubahnya. Label AI saat
posting lewat fitur platform.

Kesetiaan lokasi master (koreksi user 2026-12-13, "Lokasi nya tidak
sesuai master lokasi"): lokasi hasil wajib sama dengan master lokasi
— bangunan, atap metal gelap, papan nama gable utuh, halaman paving
luas simetris, taman/lengkung bunga kiri, live music + payung krem
kanan. Auto-check membandingkan frame vs master; berubah = gagal.

Alur satu-satu (2026-12-13): satu scene dulu sampai disetujui user;
frame still dulu dicek terhadap master baik-baik, baru video.

Interior Warung Seblak Salsa (keputusan user 2026-12-14, referensi
Japandi @bihels.interior): beige/putih/kayu alami terang, tile
putih mengilap, meja kursi kayu-rattan, pendant krem berderet,
dinding panel krem line-art mangkok seblak, counter marmer putih +
panel kayu vertikal, rak gelas kayu, tanaman pot kecil, cahaya
siang + hangat. Layout tetap kiri kasir (POS, laci uang, QR stand,
papan KASIR, logo Warung Seblak Salsa), kanan prasmanan (etalase
kaca, nampan topping seblak berwarna, capit/sendok, mangkok hitam
logo Seblak Salsa normal satu porsi, papan PRASMANAN), tokoh full
body persis tengah lorong, kamera sejajar pusar, simetris. Interior
melengkapi master eksterior; branding kreator referensi tidak
ditiru, tanpa overlay.
