# Aturan Tetap Video Drama — mrz

Aturan ini berlaku untuk semua video berikutnya sampai user mengubahnya.
Setiap koreksi user wajib dicatat di sini sebagai aturan tetap, bukan cuma
diperbaiki di video itu saja, supaya koreksi yang sama tidak terulang.

## Koreksi penentu format (2026-12-13)

**Hasil akhir adalah VIDEO DRAMA.** Video contoh Herwanto adalah
PANDUAN/METODE produksinya (pasang Remotion, siapkan narasi, tulis
`desain.md`, catat aturan tetap, jadikan contoh tetap, kumpulkan jadi
skill) — bukan format hasil yang ditiru. Jangan membuat video
tutorial/langkah seperti video contoh, kecuali user secara eksplisit
meminta video tutorial.

Konsekuensinya, aturan tutorial lama berikut TIDAK berlaku untuk drama
dan sudah dihapus dari aturan aktif: label "LANGKAH", strip langkah di
bawah, checklist/progress pemasangan, kartu panduan, struktur naskah
hook–janji–langkah bernomor–ringkasan. `out/video-pertama.mp4` adalah
arsip bukti pipeline, bukan format hasil.

## Aturan metode dari video contoh (tetap berlaku)

1. Semua gambar/elemen harus bergerak. Tidak ada gambar diam membosankan:
   tokoh bernapas/bergerak, properti dan latar hidup, kamera pan/zoom pelan.
2. Setiap gerakan/aksi ada efek suaranya, natural mengikuti aksi (pintu,
   notif HP, langkah, detak jantung saat tegang, whoosh transisi), volume
   di bawah suara tokoh/narator.
3. Setiap koreksi jangan cuma diperbaiki: catat jadi aturan tetap di file
   ini dan di skill `edit-video-muse`. Jangan mengoreksi hal yang sama
   dua kali.
4. Video latihan pertama untuk format baru adalah bahan latihan, bukan
   video final untuk diposting.
5. `contoh-tetap.mp4` adalah referensi METODE/gaya produksi (referensi
   pribadi, jangan dipublikasikan). Referensi format drama adalah
   `desain.md` + `tokoh.md` + drama latihan terakhir yang disetujui user.
6. Semua aturan dikumpulkan jadi satu skill (buku panduan):
   `~/workspace/custom-skills/edit-video-muse/SKILL.md`.

## Aturan drama

7. Format vertikal 1080x1920, 30fps, untuk TikTok/Reels/Shorts.
8. Struktur cerita: hook konflik 0–3 detik, perkenalan tokoh/situasi,
   konflik naik, titik balik/twist, emosi puncak, cliffhanger
   "Bersambung..." atau penutup, CTA komentar singkat (mis. minta part 2).
9. Judul episode hanya tampil di awal, singkat. Dilarang untuk drama:
   label LANGKAH, strip langkah, checklist/progress tutorial.
10. Tokoh ilustrasi konsisten antar adegan dan episode: nama, warna
    pakaian, ciri penampilan, dan suara dicatat di `tokoh.md` (bible
    tokoh). Ekspresi berubah mengikuti emosi adegan.
11. Latar adalah suasana per lokasi (rumah malam, hujan, warung, kantor)
    dari vektor/gradien + properti, bukan latar grid tutorial. Palet
    biru/navy dari contoh hanya sebagai aksen UI seperlunya (subtitle,
    judul awal).
12. Dialog dan narator dibedakan. Subtitle mencantumkan nama pembicara,
    frasa pendek, maksimal 2 baris, kotak membulat di bawah-tengah,
    berganti mengikuti ucapan. Bukan karaoke kata-per-kata.
13. Transisi antar adegan halus (fade/whoosh), kamera zoom/pan pelan di
    tiap adegan supaya tidak ada frame mati.
14. Jangan pakai watermark, avatar, atau identitas orang lain. Akun
    memakai placeholder `@mrz` sampai user memberi akun aslinya.
15. Suara bawaan dibuatkan Muse langsung (TTS Bahasa Indonesia, suara
    berbeda per tokoh bila memungkinkan). User tidak perlu
    ElevenLabs/API key; rekaman suara kiriman user dipakai bila user
    memilih opsi itu. Jangan meminta kredensial apa pun.
16. SFX dan musik hanya dari sintesis lokal atau aset bebas lisensi yang
    jelas. Jangan memakai musik/aset berhak cipta dari video contoh.
17. Cerita harus orisinal atau dari user; jangan menyalin cerita, dialog,
    atau tokoh karya orang lain.
18. Jangan mengklaim "gratis tanpa syarat". Remotion punya ketentuan
    lisensi sendiri untuk penggunaan komersial/perusahaan besar yang
    perlu dicek user bila relevan.

## Catatan koreksi user

- 2026-12-13 — User: "Bukan hasil video kaya gini. Hermanto mengajarkan
  cara membuat video langkah panduan saya mau terapkan bikin drama sesuai
  itu." Aturan baru: hasil akhir adalah drama yang dibuat dengan metode
  panduan Herwanto; video contoh adalah metodenya, bukan format hasilnya.
  Aturan tutorial (label/strip langkah, checklist, struktur langkah)
  dicabut untuk drama. (Tambahkan koreksi berikutnya di sini dengan
  tanggal dan aturan barunya, lalu perbarui juga skill `edit-video-muse`.)

## Racikan prompt adegan & mode visual (2026-12-13, video kedua user)

19. Pilihan user 2026-12-13: "Tokoh realistis seperti video itu" — mode
    visual BAWAAN drama adalah tokoh realistis AI. Ilustrasi hanya
    cadangan bila user minta atau realistis gagal konsisten. Keduanya
    dirakit + subtitle + SFX di Remotion. Tokoh realistis harus lahir
    dari tokoh cerita user (nama, umur, ciri di `tokoh.md`); jangan
    generate tokoh realistis acak sebelum ceritanya dikirim.
20. Opsi realistis memakai racikan prompt adegan terbuka di `desain.md`
    (tokoh konsisten dari `tokoh.md` + ekspresi/emosi + kulit natural
    tidak plastik + cahaya + kamera/framing 9:16 + gerakan natural
    pelan + latar/suasana + larangan: kaku, plastik, wajah berubah,
    tangan aneh). Jangan meniru prompt disensor/CTA umpan DM.
21. Auto-check wajib sebelum klip realistis dipakai: periksa frame —
    wajah konsisten, mata/tangan wajar, kulit natural, gerakan natural.
    Gagal: generate ulang, jangan dipaksakan.
22. Tokoh realistis harus fiktif; jangan meniru wajah orang nyata/
    identitas kreator. Beri label AI bila diposting sesuai aturan
    platform; jangan klaim hasil syuting kamera.

## Bahan panduan dari user (2026-12-13, 4 video referensi kamera)

User mengirim 4 video dan meminta diterapkan sebagai bahan drama:
@yeppushop "5 tripod angles for better outfit check" (38,3 dtk),
@gavinvisual "4 ANGLE FOTOGRAFI" (75,9 dtk), @reresart_ "Tips Vidio
kelihatan tinggi" (36,6 dtk), @giri.ai 9 camera angle AI-generated
(112,4 dtk). Salinan pribadi di `referensi/`, pengamatan lengkap di
`panduan-referensi.md`. Keempatnya video tips kamera — yang
diterapkan bahasa framing-nya, hasil akhir tetap drama.

23. Framing dipilih dari fungsi adegan dan ditulis eksplisit di prompt:
    full body untuk perkenalan tokoh/tempat, half body up untuk
    dialog/emosi, detail tangan/properti/leher-ke-bawah untuk
    aksi/bukti, close-up wajah untuk emosi puncak.
24. Full shot harus proporsional: kamera sejajar pusar/perut, jarak
    cukup agar kepala–kaki utuh dengan ruang napas di atas kepala dan
    bawah kaki, komposisi simetris tokoh di tengah, latar bersih satu
    titik fokus, garis pakaian vertikal, pose tegak. Auto-check
    menolak full shot yang kepala/kakinya terpotong atau tubuhnya
    terlihat memendek.
25. Angle adalah bahasa emosi, dipilih per adegan: eye level setara/
    jujur, high angle tertekan/kalah, low angle berkuasa/bangkit,
    frog eye (sejajar lantai) dramatis/terjatuh. Jangan monoton
    eye level; tulis angle + tinggi kamera di tiap prompt.
26. Gestur tangan spesifik dan gerakan kecil hidup wajib ditulis di
    prompt (menunjuk, memegang properti, melangkah, berputar); tokoh
    tidak berdiri diam membeku. Perlihatkan reaksi/akibat di layar,
    bukan narasi menjelaskan semuanya.
27. Teks hook/judul episode besar di tengah hanya 2–4 detik di awal
    (terbaca tanpa suara), lalu hilang; jangan label bernomor/tips
    sepanjang video.
28. Dari video referensi jangan ditiru: wajah/pakaian persis kreator
    (termasuk logo GIRI.AI), watermark/handle, CTA follow/save mereka,
    dialog/musik persis, format video tips dan label "CAMERA ANGLE".
    Latar polos hanya bila cocok dengan cerita; latar drama tetap
    suasana lokasi.
29. Perpustakaan gerakan kamera (@giri.ai) dipilih per emosi/fungsi
    adegan, satu adegan satu gerakan utama: foreground framing
    (rahasia/diawasi), parallax walk (perjalanan/keputusan), shoulder
    tracking (mengikuti/pengungkapan), low angle landscape
    (heroik/tinggi), wide orbit (emosi puncak/kebebasan), leading
    lines (tujuan/harapan), reveal shot (kemunculan/twist), high
    angle landscape (terpojok), drone pull back (penutup/
    cliffhanger). Jangan semua angle dalam satu klip.
30. Konsistensi lintas adegan dikunci: deskripsi tokoh + pakaian +
    lokasi + cahaya sama persis di prompt tiap adegan; cahaya
    sinematik terencana (mis. golden hour) dijaga dalam satu
    rangkaian. Auto-check juga memeriksa ejaan teks/logo di pakaian/
    properti, sepatu, dan bentuk latar — berubah berarti generate
    ulang. Hindari teks/logo di pakaian tokoh bila tidak perlu.

## Koreksi eyeline (2026-12-13, PANSA Scene 01)

31. Eyeline continuity WAJIB: tokoh menatap ke objek/lawan bicara
    yang benar sesuai aksi. Bila merekam video promosi ke HP tripod,
    tatapan dan dialog diarahkan ke lensa HP itu, bukan lurus ke
    kamera utama penonton. Bila penonton harus merasa ditatap,
    kamera utama harus jadi POV HP tersebut. Koreksi user:
    "Kenapa tidak menatap ke hp tripod" — di frame Scene 01 pertama
    Salsa menatap kamera utama padahal tripod HP pink ada di kiri
    foreground. Auto-check frame wajib memeriksa arah tatapan
    terhadap objek/lawan bicara di tiap scene.

## Koreksi tanpa tulisan overlay (2026-12-13, keputusan final user)

32. TANPA tulisan overlay di SEMUA scene drama user (keputusan final
    user: "Tanpa tulisan untuk semua scene"): tanpa judul episode,
    tanpa subtitle nama pembicara, tanpa teks CTA/"Bersambung...",
    tanpa label AI-generated yang dibakar ke video. Suara dialog
    tetap ada, gambar bersih. Tulisan DI DALAM adegan sesuai master
    sheet tetap dipertahankan (papan nama Warung Seblak Salsa, neon
    Live Music, logo mangkok Seblak Salsa). Aturan subtitle/judul
    overlay lama (aturan 9, 12, 27) NONAKTIF untuk hasil drama user
    sampai user mengubahnya; kemampuan subtitle tidak dihapus dari
    sistem. Label AI bila diposting ditambahkan lewat fitur platform,
    bukan dibakar ke video. Konsekuensi PANSA Scene 18: teks penutup
    anniversary di naskah tidak ditampilkan sebagai teks.

## Koreksi kesetiaan lokasi master (2026-12-13, PANSA Scene 01)

33. Kesetiaan lokasi master WAJIB untuk semua scene di Warung Seblak
    Salsa. Koreksi user: "Lokasi nya tidak sesuai master lokasi" —
    frame Scene 01 sebelumnya bangunan terlalu dekat/terpotong, atap
    terlihat genteng cokelat (master: atap metal gelap abu-hitam),
    papan nama gable tidak terbaca utuh, halaman menyempit, posisi
    taman/live music/payung berubah. Auto-check frame wajib
    membandingkan hasil vs master lokasi
    (`pansa/episode-001/referensi/03-lokasi-warung-seblak-salsa-resmi.webp`):
    bentuk bangunan satu lantai, atap metal gelap, papan nama
    "Warung Seblak Salsa" utuh di gable tengah, halaman paving abu
    luas simetris + jalur tengah ke pintu masuk, taman/lengkung
    bunga/bangku/jalan batu kiri, panggung live music neon pink +
    meja payung krem kanan, pohon kamboja, langit biru pagi.
    Lokasi berubah bentuk = GAGAL, generate ulang. Kamera cukup jauh
    agar lokasi terbaca sama dengan master sebelum push-in pelan.

## Alur satu-satu, frame dulu (2026-12-13)

34. Produksi satu scene dulu sampai selesai dan DISETUJUI user, baru
    lanjut scene berikutnya (user: "Satu satu dulu ya kerjakan
    scene 1"). Untuk tiap scene: buat dulu SATU frame still, cek
    baik-baik terhadap master sheet/lokasi/properti satu per satu,
    minta persetujuan user, baru generate video scene itu. Render
    video final ditahan sebelum frame disetujui.

## Cek panduan video kamera + sudut penonton (2026-12-13)

35. Setiap frame WAJIB dicek satu per satu terhadap panduan video
    kamera kiriman user (`panduan-referensi.md`), bukan hanya
    master sheet: @yeppushop full body/ruang napas/pusat perhatian/
    tripod setinggi perut, @reresart_ jarak cukup/kamera sejajar
    pusar/simetris, @gavinvisual angle sesuai emosi (promosi =
    eye level setara, bukan high angle), @giri.ai satu gerakan/
    framing utama (leading lines, foreground framing, dst).
    Audit frame menyebut penerapan tiap panduan + buktinya.
    Koreksi user: "Kan saya sudah kasi panduan juga lewat video"
    dan "Cek satu satu dari sudut, dari tatapan ke tripod hp
    penonton": untuk adegan merekam promosi, kamera penonton di
    belakang/samping tripod menghadap tokoh dari depan/3-4,
    tatapan tokoh lurus ke HP tripod segaris penonton.

## Salsa berkonten di tengah halaman (2026-12-13)

36. Adegan Salsa berkonten/promosi di Warung Seblak Salsa WAJIB
    di TENGAH halaman paving pada sumbu simetris lokasi
    (user: "Harus di tengah halaman"): Salsa — jalur paving
    tengah — pintu kaca — papan nama segaris; taman lengkung
    bunga+bangku kiri seimbang dengan live music+meja payung
    kanan; tripod ring light HP pink foreground antara penonton
    dan Salsa, tatapan Salsa ke HP. Bukan di tepi/samping dekat
    bangunan, bukan bergeser dari sumbu tengah. Berlaku frame
    Scene 01 dan sheet Salsa berkonten.

## Master sheet lokasi v3 disetujui (2026-12-13)

37. User MENYETUJUI master sheet lokasi v3
    (`pansa/episode-001/referensi/08-master-sheet-lokasi-warung-seblak-salsa-v3.webp`,
    panel crop langsung dari master lokasi asli user) sebagai acuan
    lokasi resmi Warung Seblak Salsa untuk semua scene. Sheet lokasi
    08 versi AI lama dan v2 TIDAK dipakai lagi. Auto-check lokasi
    membandingkan hasil terhadap sheet v3/master asli user.

## Tripod utuh, mangkok proporsional, posisi lokasi v8 (2026-12-13)

38. Tripod berkonten WAJIB terlihat UTUH sampai kaki (user:
    "Tripod nya tidak terlihat kaki"): ring light, HP pink, tiang,
    dan ketiga kaki tripod menyentuh paving semuanya di dalam
    frame dengan ruang paving di bawah kaki, tidak terpotong
    tepi bawah. Tripod foreground segaris sumbu tengah antara
    penonton dan Salsa, tidak menutupi wajah/badan/sneakers.
39. Mangkok Seblak Salsa WAJIB ukuran proporsional (user:
    "Mangkok kebesaran"): mangkok normal satu porsi, diameter
    kira-kira satu setengah lebar telapak tangan, dipegang satu
    tangan wajar di samping pinggang, tidak menutupi badan/rok.
    Tetap hitam logo "Seblak Salsa" mahkota emas bintang kuning
    cabai merah terbaca, isi penuh.
40. Posisi/komposisi lokasi frame v8 dinyatakan user "Posisi
    lokasi pas": pertahankan persis (Salsa tengah halaman,
    bangunan/papan nama segaris di belakang, lengkung+bangku
    kiri, live music+payung kanan, jarak kamera sama). Perbaikan
    berikutnya hanya elemen yang dikoreksi, lokasi jangan digeser.

## Frame Scene 01 v9 disetujui (2026-12-13)

41. User MENYETUJUI frame Scene 01 v9
    (`pansa/episode-001/frame-scene-01-final/frame-scene-01-v9.webp`)
    sebagai acuan visual terkunci video Scene 01: Salsa tengah
    halaman posisi lokasi pas, tatapan lurus ke HP pink tripod,
    tripod utuh sampai kaki, mangkok proporsional logo benar,
    detail master Salsa, lokasi master sheet v3, tanpa tulisan
    overlay. Video Scene 01 dibuat dari acuan ini; scene berikutnya
    menunggu persetujuan video Scene 01.

## Wajah + suara Salsa prioritas (2026-12-13, koreksi video v9)

42. User memilih "Perbaiki lagi videonya" atas Scene 01 v9;
    bagian paling mengganggu: "Visual wajah", ditambah "Suara".
    Wajah Salsa WAJIB sedekat mungkin character sheet resmi
    (01 + 02): bentuk wajah, mata, alis, hidung, bibir pink,
    makeup pink natural, kulit cerah natural tidak plastik,
    tahi lalat dekat hidung terlihat, bunga matahari + kepang,
    anting+liontin emas; stabil sepanjang klip, audit crop
    wajah awal/tengah/akhir vs character sheet. Suara Salsa:
    perempuan Indonesia natural ceria manja genit halus
    (Victorious Rosette, tercatat di tokoh.md), intonasi
    promosi hidup, tempo natural, dialog di atas SFX.
    Perbaikan gestur/lip-sync/durasi tidak boleh mengorbankan
    wajah dan suara.

## Wajah + suara v11 + video panduan (2026-12-13)

43. User memilih "Perbaiki lagi wajah/suaranya" atas Scene 01 v10
    dan bertanya "Bisakah pakai video panduan". Semua video
    panduan kiriman user WAJIB dipakai eksplisit tiap produksi:
    Herwanto sebagai metode (desain.md, aturan tetap, contoh
    tetap, skill, auto-check tiap koreksi dicatat), @konongxyz
    sebagai racikan prompt wajah realistis (detail kulit natural
    tidak plastik, cahaya terencana, gerakan pelan natural,
    auto-check wajah), dan 4 video kamera (@yeppushop full body
    ruang napas pusat perhatian, @gavinvisual eye level,
    @reresart_ simetris jarak cukup sejajar pusar, @giri.ai
    foreground framing tripod + leading lines jalur tengah).
    Jangan tiru wajah/watermark/CTA/logo/format tips kreator.
    Suara Salsa v11: Admiring Portrait (lihat tokoh.md).

## Perbaikan v12: kamera dekat + kecup jelas (2026-12-13)

44. User memilih "Perbaiki lagi" atas Scene 01 v11. Kamera
    Scene berkonten harus sedekat frame v9/v10 agar wajah dan
    logo mangkok besar terbaca, tanpa mengorbankan full body
    dan kaki tripod utuh di segmen utama; punch-in close-up
    singkat boleh untuk wink/wajah. Kecup akhir wajib jelas
    (tangan ke bibir lalu tiup ke HP tripod). Latar wajib
    kosong tanpa orang lain. Wajah sedekat character sheet
    01+02 (tahi lalat, bunga ukuran sheet, senyum natural),
    suara Admiring Portrait dipertahankan, timing frasa
    diselaraskan gestur. Video panduan user tetap dipakai
    eksplisit tiap produksi (aturan 43).

## Suara + mangkok + visual master sheet v13 (2026-12-13)

45. User: "Perbaiki suara,mangkok,visual master sheet" atas Scene 01
    v12. Suara Salsa wajib diuji dari beberapa kandidat perempuan
    Indonesia muda dan dipilih paling natural ceria manja genit halus;
    v13 memakai Thrilled Banner per frasa (lihat tokoh.md). Mangkok
    wajib persis master 05 di semua segmen: hitam, logo putih
    "Seblak Salsa", mahkota emas, bintang kuning, cabai merah,
    ukuran normal proporsional, isi penuh; logo oranye/salah ejaan
    ditolak, Salsa mengangkat mangkok menghadap HP saat promosi.
    Visual wajib audit satu-satu terhadap character sheet 01, kunci
    detail 02, outfit flatlay 07, lokasi master sheet v3, tripod 04,
    dan semua video panduan user dipakai eksplisit.

## Foto master lokasi: mangkok normal dua arah + tajam natural (2026-12-13)

46. Foto master lokasi = satu foto lokasi utuh (bukan sheet panel):
    seluruh lokasi masuk frame dari taman/lengkung kiri sampai live
    music + payung kanan, Salsa full body + tripod ring light HP pink
    utuh sampai kaki di tengah halaman. User beralih ke foto ini
    setelah video Scene 01 v13 dikirim; v13 BELUM disetujui dan
    Scene 02 tetap menunggu persetujuan video Scene 01 (aturan 34).
47. Ukuran mangkok ditolak user di DUA arah pada foto ini: kebesaran
    = "tidak sesuai", dikecilkan = "tidak normal"/"Kekecilan".
    Yang diterima hanya benar-benar normal satu porsi (kira-kira
    selebar wajah, dipegang satu tangan wajar, tidak menutupi
    badan/rok) dengan logo master 05 tetap terbaca (aturan 39/45).
48. Ketajaman wajib terlihat di preview HP user, bukan hanya file
    asli: kirim JPG ringan teroptimasi layar HP (1080x1920) untuk
    dilihat + PNG resolusi tinggi sebagai master acuan. Tajam harus
    NATURAL seperti foto kamera bagus — penajaman berlebihan/kasar
    ala HDR ditolak user ("Ga sesuai", lalu "Buatkan ulang").
    Jangan asumsikan user paham istilah format file (ia bertanya
    "File png itu apa"): jelaskan sederhana. Versi terakhir yang
    dikirim 2026-12-13: `pansa/episode-001/referensi/
    foto-salsa-vertikal-tajam-natural.jpg` (1080x1920) + `.png`
    (2160x3840), menunggu penilaian user — belum dikunci resmi.

## Foto profil Salsa = acuan wajib video (2026-12-13)

49. User menilai hasil foto profil Salsa "sempurna dibanding di
    video" dan memilih "Pakai foto ini jadi acuan wajib video".
    Foto asli kiriman user (tampak samping full body di taman:
    wajah profil, tahi lalat dekat hidung, bunga matahari kuning
    besar, kepang mahkota + samping, rambut cokelat bergelombang
    panjang, anting + liontin + jam emas, atasan pink
    off-shoulder ruffle kancing hati emas, rok plisket plaid
    pink-putih, sneakers platform putih) disimpan sebagai
    `pansa/episode-001/referensi/09-acuan-wajib-salsa-foto-profil-asli.png`
    (941x1672) dan versi foto profil yang dipilih user sebagai
    `09-acuan-wajib-salsa-foto-profil-dipilih.webp` (1600x1600),
    plus `foto-profil-salsa-fullbody-1080.jpg`. Setiap frame dan
    video Salsa berikutnya WAJIB diaudit terhadap acuan ini untuk
    wajah/penampilan/outfit/aksesori/proporsi dan standar
    ketajaman naturalnya, digabung master sheet tokoh 01+02
    (wajah depan), outfit 07, lokasi v3, tripod 04, mangkok 05 —
    foto ini tampak samping dan tanpa lokasi/mangkok/tripod,
    jadi tidak menggantikan master-master itu. Metode video:
    kunci frame still sempurna dulu dari acuan, gerakan pelan
    minimal + kamera diam/stabil, audit crop wajah dan full
    body di awal/tengah/akhir klip vs acuan; wajah/outfit/
    aksesori berubah atau kurang tajam natural = gagal,
    generate ulang, jangan diterima.

## Master sheet Salsa acuan wajib disetujui (2026-12-13)

50. User menyetujui master sheet Salsa baru ("Master sheet ini
    disetujui") setelah meminta foto close-up tajam tampak
    samping, lalu tampak depan, lalu "Buatkan master sheet" dan
    "Buat kan tajam". Sheet resmi:
    `pansa/episode-001/referensi/10-master-sheet-salsa-acuan-wajib-tajam-besar.jpg`
    (2700x4050, master besar) +
    `10-master-sheet-salsa-acuan-wajib-tajam-hp.jpg` (1440x2160,
    versi tajam untuk HP) + PNG 1800x2700, dibuat deterministik
    dari potongan langsung acuan wajib 09, close-up samping
    `foto-close-up-salsa-tajam.jpg`, close-up depan
    `foto-close-up-salsa-tampak-depan-tajam.jpg`, dan outfit
    flatlay 07 (skrip `buat-master-sheet-salsa-acuan.py`).
    Panel: Wajah Depan, Wajah Samping, Full Body Acuan Wajib,
    Bunga + Kepang, Anting + Liontin Emas, Outfit + Kancing
    Hati, Rok Plaid + Sneakers. Sheet ini acuan resmi
    wajah/penampilan/outfit/aksesori Salsa untuk frame dan
    video berikutnya, digabung master lokasi v3, tripod 04,
    mangkok 05; audit satu-satu terhadap panelnya, berubah =
    generate ulang.

## Posisi tripod sesuai panduan video (koreksi user 2026-12-13)

51. User mengoreksi v3: "Tripod salah, cek posisi tripod sesuai
    panduan video". Posisi tripod berkonten full body WAJIB
    mengikuti panduan video kiriman user: @yeppushop tripod di
    area perut untuk full body look (ruang di atas kepala dan
    bawah kaki) + @reresart_ jarak tripod 3 langkah dari subjek,
    kamera sejajar pusar, take simetris. Jadi tripod hitam ring
    light HP pink diletakkan ±3 langkah di depan Salsa pada sumbu
    tengah simetris penonton–Salsa, pusat ring/HP sejajar
    pusar/perut Salsa (bukan setinggi lutut/paha bawah dan bukan
    terlalu jauh di foreground), ketiga kaki utuh menyentuh
    paving, tanpa kabel menjuntai, tatapan Salsa ke lensa HP.
    Audit frame mengukur posisi pusat ring/HP terhadap pusar
    Salsa; meleset = gagal, generate ulang.

## Teman Salsa seumuran (koreksi user 2026-12-13)

52. User menolak 4 model teman Salsa: "Tidak suka tidak
    seumuran". Citra, Nadia, Cherry, dan Bella WAJIB semuanya
    tepat 24 tahun, seumuran Salsa (24), wajah muda segar
    setara usia Salsa pada master sheet 10 sebagai standar
    usia/kualitas (bukan wajah ditiru). Tidak boleh ada yang
    terlihat 30-an/lebih tua atau lebih muda dari yang lain;
    wajah tetap berbeda jelas satu sama lain dan dari Salsa.
    Audit berdampingan crop wajah keempatnya + Salsa sebagai
    pembanding usia; tampak tidak seumuran = gagal, generate
    ulang. Usia Cherry diubah 23 menjadi 24 di tokoh.md.

## Interior Japandi: kiri kasir, kanan prasmanan (2026-12-14)

53. Keputusan layout user 2026-12-14 dari video referensi interior
    Japandi @bihels.interior: interior Warung Seblak Salsa bergaya
    Japandi (beige/putih/kayu alami terang, tile putih mengilap,
    meja kursi kayu-rattan, pendant krem hangat, dinding panel
    krem line-art, counter marmer putih + kayu vertikal, rak kayu,
    tanaman pot kecil, cahaya siang + hangat). Layout tetap:
    KIRI kasir, KANAN prasmanan, Salsa full body persis tengah
    lorong. Kiri/kanan tertukar = gagal. Interior ini melengkapi
    master lokasi eksterior yang sudah disetujui, tidak
    menggantikannya. Logo/watermark/handle/CTA kreator referensi,
    Sweet Event, maskot astronaut, dan kaligrafi/musholla tidak
    ditiru; branding Warung Seblak Salsa. Frame still disetujui
    user dulu sebelum video kamera berputar interior dibuat.

## Gerakan harus terlihat jelas (koreksi user 2026-12-14)

54. Koreksi user 2026-12-14 atas video interior 10 detik: "Kenapa ga
    gerak". Gerakan parallax yang terlalu halus sampai terasa foto
    diam di HP user ditolak. Setiap video wajib gerakan terlihat
    jelas: amplitudo pan/dolly/parallax diperbesar nyata (pergeseran
    foreground vs background terasa, bukan beberapa piksel), kamera
    tour menyusuri ruang, pergantian shot/sudut berkala, gerakan
    tubuh tokoh terasa (sway/bob jelas), bukan beku. Uji gerak
    sebelum kirim: bandingkan frame awal vs akhir tiap shot,
    posisi counter/pendant/meja harus berubah jelas.

## Master lokasi aerial sore + indoor menyatu (perintah user 2026-12-14 malam)

55. Master lokasi Warung Seblak Salsa dari ringkasan pindah akun:
    gambar aerial sore (papan nama marmer + gerbang depan, parkir
    kiri, outdoor payung putih tengah, bangunan fasad kayu pintu
    kaca tengah, live music kanan atas, spot foto pergola kanan
    depan, lampu string senja). Kasir seperti foto referensi (meja
    putih slat vertikal, neon kuning CASHIER, dinding slat krem
    strip LED, dekor oval emas-kayu, bench L, partisi slat).
    Prasmanan seperti video topping (rak akrilik seblak kering
    label harga capit oranye, chest freezer GEA tutup kaca geser
    sekat frozen food, chiller kaca penuh label). Isi indoor /
    tempat makan seperti video Bihels Japandi (ruang memanjang
    beige/putih/kayu alami, pendant putih lonceng, meja kayu kaki
    hitam, kursi kayu, pot putih, line-art, cermin sunburst, rak
    heksagonal, tile putih mengilap), BUKAN indoor maroon.
    Semuanya menyatu satu ruangan dari pintu masuk, bukan panel
    terpisah. Video master lokasi asli bergerak (kamera/orang
    benar-benar bergerak), bukan foto jadi video/zoomp an, tanpa
    watermark/subtitle, narasi orisinal. Jangan klaim dikunci
    sebelum user menyetujui hasil.

## Tahi lalat Salsa tidak boleh cacat (koreksi user 2026-12-14)

56. Tahi lalat Salsa wajib kecil, bulat rapi, natural, persis
    posisi/ukuran foto acuan di sisi hidung: tidak besar, tidak
    dobel, tidak bergeser, tidak cacat. Cek crop zoom wajah
    awal-tengah-akhir vs foto asli sebelum kirim; cacat = tolak
    dan buat ulang, bila perlu animasi deterministik dari foto
    asli agar tahi lalat tidak berubah.

## Denah master lokasi dollhouse (koreksi user 2026-12-14 malam)

57. Denah/keyframe master lokasi Warung Seblak Salsa dibuat dulu
    supaya posisi dan arah jalan tidak membingungkan, gaya seperti
    contoh kiriman user: isometric miring dari atas seperti rumah
    boneka, dinding putih terpotong rendah, isi furnitur benar-benar
    tampak 3D, fasad depan tegak di bawah, satu lantai (bukan dua
    level/mezanin), area dalam terbuka menyatu TANPA sekat tembok
    antar area ("Kenapa tembok semua"). Dalam dan luar harus sama/
    nyambung: pas buka pintu kaca tengah, isi di dalam sama seperti
    denah. Depan persis master aerial asli (gerbang kiri, papan
    nama tengah, parkir kiri depan-tengah, outdoor payung putih
    tengah, spot foto pergola kanan depan, fasad kayu pintu kaca
    tengah bertuliskan Warung Seblak Salsa); depan berubah dari
    master = gagal ("Beda dari depan").
    - KIRI DALAM: kasir + sofa ("Casir sofa di dalam"): meja putih
      slat, neon kuning CASHIER di MUKA meja (bukan di dinding),
      dinding slat krem garis cahaya + hiasan emas, plafon kayu,
      bangku sofa.
    - KANAN DALAM: prasmanan LENGKAP tiga bagian berderet kelihatan
      ("Prasmanan tidak lengkap"): rak akrilik seblak kering 4x4
      label harga, chest freezer GEA RENDAH tutup kaca geser isi
      topping sekat label harga, chiller kaca tegak penuh
      topping/sayur label harga (bukan minuman botol, tanpa meja
      chafing/buffet pengganti).
    - BELAKANG DALAM: tempat makan seperti video kiriman user
      2026-12-14 23:21 WIB ("Indor makan tidak sama"): kursi maroon
      + krem, meja putih, lantai tile kotak cokelat-krem, dinding
      lengkung kayu bercahaya, plafon hitam bergelombang. Ini
      menggantikan tempat makan Japandi lampu lonceng KHUSUS untuk
      denah/master lokasi ini; aturan 53/55 tidak otomatis dicabut
      untuk scene lain sampai user menegaskan.
    - LUAR kanan atas: live music WAJIB di luar bangunan
      ("Kenapa livenya di dalam"), panggung atap sendiri neon Live
      Music, terpisah tembok bangunan.
    - Tanpa panah/jalur titik membingungkan, tanpa tulisan
      terbalik/salah tempat, tanpa kasir/kulkas tambahan di luar
      fasad, payung putih tetap di outdoor depan (bukan pindah ke
      tempat makan belakang).
    Status 2026-12-14 23:33 WIB: denah-perbaiki-lagi.jpg terkirim
    tetapi BELUM disetujui/dikunci; kekurangannya sekat tembok
    putih antar area masih ada, payung putih pindah ke tempat
    makan belakang (outdoor depan kosong), ada kasir tambahan di
    luar fasad kiri. Menunggu keputusan user satu-satu; jangan
    tumpuk pertanyaan persetujuan baru sebelum ia menilai.

58. (2026-12-15) Seluruh karakter berbicara menggunakan bahasa Indonesia. Sistem subtitle otomatis menerjemahkan dialog ke bahasa Mandarin sederhana. Hanya subtitle Mandarin sederhana yang ditampilkan di layar.
    Contoh subtitle Mandarin sederhana saja: 莎莎麻辣小吃店周年庆！

59. (2026-12-15) ATURAN TERKUNCI: denah kasir tampak atas harus sama persis seperti foto kasir terkunci GitHub; nota harus sama persis tampak depan nota logo Seblak Salsa besar jelas; label harga di muka depan atas kotak, jangan tambahkan label di atas; rak nempel dinding; posisi master tidak berubah, hanya kamera yang boleh berubah.

60. (2026-12-15) POSISI KASIR, RAK KERANJANG PANJANG, DAN NOTA TERKUNCI:
    Kalau user bertanya di mana posisi kasir, rak keranjang panjang, serta
    nota, jawab dan pakai posisi ini persis seperti foto
    `referensi/denah-kasir-rak-keranjang-nota.svg`:
    - Kasir terkunci di KIRI dalam, sama persis foto kasir terkunci
      `referensi/denah-kasir-cashier-tampak-atas.webp`: meja kasir bentuk L
      krem/marmer, neon kuning CASHIER di muka meja, sofa/bench krem panjang
      menempel dinding kiri, pintu masuk Warung Seblak Salsa di bawah tengah
      tidak terhalang.
    - Rak keranjang panjang serta nota di KANAN dalam dekat pintu: punggung
      rak rapat menempel dinding kanan tanpa celah, sumbu panjang rak sejajar
      dinding kanan, muka depan panjang rak menghadap lurus ke kasir di kiri.
      Bukan menghadap pintu, bukan menghadap kamera, dan bukan melintang.
    - Tampilan rak keranjang nota sama seperti foto referensi user: troli
      rangka hitam beroda tiga tingkat, permukaan atas kayu cokelat, nampan
      karton berisi tumpukan kertas nota SEBLAK PRASMANAN SALSA berlogo
      Seblak Salsa besar jelas dan tempat pulpen jaring hitam berisi pulpen
      biru, hitam, merah; keranjang panjang ungu di tingkat atas, biru di
      tengah, merah/kuning/cokelat di bawah.
    - Pada foto aturan ini kulkas/chiller, freezer, dan rak topping sedang
      dihilangkan dulu atas permintaan user; jangan menganggap ketiganya
      dihapus permanen dari master lokasi tanpa perintah user berikutnya.
    Posisi master tidak berubah, hanya kamera yang boleh berubah.

## Aturan sheet dan posisi terkunci (2026-12-17)

61. Pertahankan sheet dan posisi terkunci persis. Dilarang generate bebas yang mengubah wajah, rambut, badan, outfit, aksesoris, mangkok hitam polos, referensi tripod, tatapan, HP pink, posisi Salsa di tengah halaman depan, dan arah jalan masuk. Cek satu-satu sebelum ditunjukkan; jika ada yang berubah atau cacat, perbaiki dulu — jangan dikunci dan jangan lanjut ke video.

