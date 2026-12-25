# PRD: Modul Echo CV Mastery
> Modul latihan ekokardiografi transtorakal (TTE) dewasa di CV Mastery untuk PPDS kardiologi, agar mampu mengenali view, menilai temuan, dan menyimpulkan hasil.

Status: Draf · Diperbarui: 2026-12-25

Sudah dirilis: simulator probe (F3, sebagian) sebagai `echo.html`. F4 (Inggris dengan tombol Indonesia) berlaku untuk halaman simulator. F1 (panduan baca, tab Guide, isi di `echo-guides.js`) sudah dibuat, belum ditinjau kardiolog; nilai stenosis mitral bersumber ACC/AHA 2020, bukan ASE/EACVI/ESC. F2 baru percobaan 4 kasus (`echo-cases.html`), belum ditinjau kardiolog. F5 (kuis view, 34 klip, termasuk IVC) dan F6 (daftar ulang) sudah dibuat, label view mengikuti sumber dan belum ditinjau kardiolog.

## 1. Masalah dan pengguna
**Pengguna:** PPDS kardiologi yang belajar lewat CV Mastery, di HP atau laptop.

**Masalah:** teori sudah dibaca, tetapi latihan mengenali view, menilai fungsi dan katup dari gambar bergerak, lalu menyusun kesimpulan masih kurang. Drill echo yang ada (`data/drills-echo.json`) melatih pengenalan pada item tersendiri; belum ada latihan kasus utuh dan orientasi probe.

## 2. Tujuan
Setelah berlatih, PPDS mampu:
1. Mengenali 7 kelompok view: PLAX, PSAX, A4C, A2C, A3C, subkostal, suprasternal.
2. Menilai dimensi ruang, fungsi LV dan RV, fungsi diastolik, dan derajat penyakit katup (termasuk Doppler).
3. Menyimpulkan satu kasus dari beberapa klip dan angka, lalu membandingkannya dengan bacaan model.

## 3. Non-tujuan (versi ini)
- TEE, stress echo, strain/speckle tracking, 3D echo, echo pediatrik dan kongenital kompleks.
- Mengukur sendiri dengan caliper pada video (angka disediakan bersama kasus).
- Unggah video pasien ke modul ini.
- Akun, server, nilai terpusat, sertifikat.
- Patologi pada simulator probe (hanya jantung normal).
- Urutan belajar yang dikunci.

## 4. Metrik keberhasilan
Nilai awal usulan, belum dikonfirmasi (lihat bagian 8).
- Isi versi pertama: 7 panduan view, 20 kasus, simulator dengan 7 target view.
- 100% klip mencantumkan sumber dan lisensi; 0 klip memuat identitas pasien.
- Uji coba pada minimal 3 PPDS: skor pengenalan view pada percobaan kedua naik minimal 20 poin persen dibanding percobaan pertama.
- Simulator berjalan minimal 20 frame per detik di HP kelas menengah.

## 5. Fitur

### F1. Panduan baca per view (P0)
Sebagai PPDS, saya ingin tahu apa yang dilihat dan diukur pada tiap view agar punya urutan baca yang tetap.
- [ ] Ada panduan untuk ketujuh kelompok view.
- [ ] Tiap panduan memuat: posisi probe, struktur yang terlihat (berlabel pada gambar), cara mengukur, nilai normal, derajat keparahan yang relevan, dan jebakan yang sering terjadi.
- [ ] Setiap nilai normal dan batas derajat mencantumkan pedoman sumbernya (ASE, EACVI, atau ESC) beserta tahunnya.
- [ ] Gambar yang bukan rekaman asli berlabel "Illustration".

### F2. Latihan kasus dengan video asli (P0)
Sebagai PPDS, saya ingin membaca kasus dari klip bergerak agar terlatih menyimpulkan.
- [ ] Tersedia 20 kasus, mencakup normal, disfungsi LV, disfungsi RV, penyakit katup aorta, penyakit katup mitral, kardiomiopati, dan efusi/tamponade (minimal 1 per kelompok).
- [ ] Tiap kasus memakai video rekaman asli berlisensi bebas; klip berputar ulang dan bisa dijeda serta digeser per frame.
- [ ] Pertanyaan berurutan: view, temuan (dengan angka pengukuran yang diberikan), lalu kesimpulan.
- [ ] Setelah menjawab, tampil kunci, alasan, bacaan model, dan sumber.
- [ ] Angka yang tidak berasal dari sumber video ditandai sebagai angka latihan.

### F3. Simulator probe 3D (P0)
Sebagai PPDS, saya ingin menggerakkan probe pada model jantung agar paham hubungan posisi probe dengan gambar.
- [ ] Probe bisa digeser, dirotasi, dan dimiringkan, dengan sentuhan maupun mouse.
- [ ] Gambar sektor berubah mengikuti gerakan dan jantung model berdenyut.
- [ ] Tampil berdampingan dengan model 3D yang menunjukkan bidang potong.
- [ ] Mode "Find this view": ada 7 target; posisi dinyatakan tepat bila jendelanya benar, selisih rotasi paling besar 15°, dan selisih kemiringan paling besar 10°.
- [ ] Tombol petunjuk menampilkan arah koreksi (geser, rotasi, atau tilt).
- [ ] Gambar simulator berlabel "Simulated image".

### F4. Terjemahan Inggris–Indonesia (P0)
Sebagai PPDS, saya ingin melihat terjemahan agar penjelasan yang sulit bisa dipahami.
- [ ] Bahasa bawaan Inggris; satu tombol mengganti ke Indonesia dan sebaliknya, pada posisi halaman yang sama.
- [ ] Panduan, soal, pilihan jawaban, pembahasan, dan teks antarmuka tersedia dalam kedua bahasa.
- [ ] Istilah teknis baku (misalnya nama view, TAPSE, E/e′) tetap dalam bahasa Inggris.
- [ ] Pilihan bahasa tersimpan dan berlaku saat modul dibuka lagi.
- [ ] Terjemahan sudah tersedia di berkas modul; tidak memanggil layanan terjemahan luar.

### F5. Kuis kenali view (P1)
Sebagai PPDS, saya ingin latihan singkat mengenali view dari klip pendek.
- [ ] Tersedia 30 klip rekaman asli, minimal 3 per view yang punya klip berlisensi bebas.
- [ ] Skor per view tampil di akhir sesi.

### F6. Riwayat latihan (P2)
Sebagai PPDS, saya ingin mengulang yang pernah salah.
- [ ] Kasus dan view yang salah masuk daftar ulang, tersimpan di peramban.
- [ ] Riwayat bisa dihapus.

## 6. Alur utama
Urutan ini saran; semua bagian bisa langsung dibuka.
1. Saya membuka CV Mastery, lalu modul Echo.
2. Saya memilih view dan membaca panduannya.
3. Saya mencari view itu di simulator sampai dinyatakan tepat.
4. Saya mengerjakan kasus: menonton klip, mengenali view, menilai temuan, memilih kesimpulan.
5. Saya membaca pembahasan dan membandingkannya dengan bacaan model.
6. Kasus yang salah masuk daftar ulang.

## 7. Batasan teknis
- Halaman terpisah `echo.html`, dibuka dari kartu di beranda CV Mastery; kode sumber di `tools/echo/`. Kode sumber aplikasi utama tidak ada di repo, sehingga kartu beranda harus ditambal pada hasil build dan bisa hilang saat ekspor berikutnya.
- Tanpa server dan tanpa biaya; dihosting di GitHub Pages (repo publik).
- Mendukung HP (lebar mulai 360 px) dan laptop.
- Panduan dan simulator tersedia offline setelah kunjungan pertama; video tersedia offline setelah pernah diputar.
- Video hanya berlisensi CC0, CC BY, atau CC BY-SA, dengan atribusi tampil di halaman. Dataset yang melarang penyebaran ulang tidak dipakai.
- Tidak boleh ada identitas pasien pada video atau metadata.
- Seluruh isi diberi label belum ditinjau dokter sampai seorang kardiolog memeriksanya.
- Bukan alat untuk keputusan klinis.

## 8. Pertanyaan terbuka
1. **Video: cukup untuk target, ada celah** (cek 2026-12-24). Wikimedia Commons: minimal 1.122 video/GIF dari kategori echo (belum semua kategori dibuka), termasuk 706 dari CardioNetworks ECHOpedia (CC BY-SA 3.0). Artikel Europe PMC CC BY/CC0: 119 klip TTE dari 54 artikel pada sampel terbatas. Celah:
   - Klip normal sedikit (9 di ECHOpedia menurut judul/deskripsi); File bernama `PLAXnormal`, `A2Cnormal`, `A3Cnormal`, dan `SuprasternalNormal` ada di Commons (CC BY-SA 3.0).
   - Klip ECHOpedia umumnya tanpa angka pengukuran dan riwayat klinis.
   - Doppler spektral (PW, CW, TDI) belum dicek. Bila tidak ada, diputuskan apakah dibuat sebagai ilustrasi berlabel.
   - Frame ECHOpedia memuat tanggal rekam di pojok kiri atas; dipotong sebelum dipakai. Klip hasil potongan tetap CC BY-SA.
   - Label diagnosis sumber belum diverifikasi kardiolog.
2. **Model jantung 3D.** Prototipe prosedural (`tools/echo/prototype/`, 2026-12-24) menunjukkan 7 view bisa dibentuk dari satu model tanpa pustaka luar. Gambarnya masih lebih rapi daripada echo asli, dan anatomi PLAX, PSAX katup aorta (RVOT belum ada), serta A3C belum benar. Keputusan yang ditunggu: apakah mutu ini cukup untuk latihan orientasi. Kecepatan di HP belum diukur.
3. **Peninjau klinis.** Siapa kardiolog yang memeriksa isi, anatomi model, dan terjemahan?
4. **Metrik bagian 4.** Apakah angkanya disetujui?
5. **Drill echo lama.** Tetap terpisah, atau ditautkan dari modul baru?
