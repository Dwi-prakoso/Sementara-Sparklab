# Alur kerja pengembangan SparkLab

## Peran kamu

Mahmud menjadi penghubung utama dengan SparkLab, mengelola lingkup dan jadwal, memeriksa progres, serta memutuskan kesiapan rilis. Coding dapat dibagi, tetapi komitmen kepada klien harus dikoordinasikan melalui satu jalur. Indra Setiawan disebut sebagai Owner SparkLab dalam kontrak; tetapkan siapa yang memberi persetujuan teknis sehari-hari.

## 1. Pra-kickoff: sepakati dasar pekerjaan

Acuan: Pasal 2–5, Pasal 11, Lampiran 1–2.

- Lengkapi keputusan dalam KEPUTUSAN-AWAL.md: tanggal mulai, pembayaran, rumus insentif, kapasitas foto, modul siswa/review, lisensi, dan dukungan.
- Rekam setiap keputusan: pertanyaan, jawaban, penanggung jawab, tanggal, bukti persetujuan, dan dokumen yang diperbarui.
- Sepakati daftar fitur dan contoh hasil yang benar. Untuk insentif, minta contoh perhitungan manual dari SparkLab.
- Jadikan rincian tersebut spesifikasi versi 1. Perubahan sesudahnya masuk proses perubahan lingkup.
- Minta data sekolah/lokasi, logo, contoh format laporan, dan akun yang diperlukan melalui media yang sesuai.
- Tentukan syarat mulai yang benar-benar terpenuhi, termasuk pembayaran awal apabila memang disepakati.
- Repo, board, rancangan, dan data sintetis bisa disiapkan selama klarifikasi. Jangan menetapkan tanggal produksi atau rumus bisnis yang belum disepakati.

Hasil tahap ini: spesifikasi, keputusan komersial, PIC klien, dan tanggal mulai yang disetujui. Kontrak menyebut estimasi 8–10 minggu sejak tanggal mulai yang disepakati; jangan menghitung otomatis sejak tanggal chat atau tanda tangan.

## 2. Bagi peran internal

| Peran | Pekerjaan utama | Hasil yang dipegang |
| --- | --- | --- |
| Mahmud / project lead | Hubungan klien, scope, prioritas, review rilis, administrasi | Spesifikasi, progres mingguan, keputusan, BAST |
| Frontend/UI | Alur layar karyawan dan admin, validasi tampilan, responsivitas | Antarmuka yang terhubung ke backend |
| Backend/database | Login, hak akses, API, absensi, insentif, skema dan migrasi | Logika bisnis dan penyimpanan |
| QA/operasional | Uji perangkat, skenario gagal, backup/restore, staging | Bukti uji dan catatan rilis |

Jumlah orang belum diketahui; ini pembagian fungsi, bukan penetapan anggota. Jika hanya tiga orang, QA bisa bergilir dan Mahmud memegang koordinasi operasional. Setiap perubahan tetap diperiksa orang selain pembuatnya. Sebelum bekerja, isi KESEPAKATAN-TIM.md agar pembagian pendapatan, akses, dan tanggung jawab maintenance jelas.

## 3. Susun rencana 10 minggu

Rencana ini menyisakan ruang pengujian. Percepatan menjadi 8 minggu harus tetap memuat seluruh uji dan serah terima.

| Minggu sejak kickoff | Fokus | Keluaran dan syarat lanjut |
| --- | --- | --- |
| 1 | Kebutuhan, rumus, desain alur, uji GPS awal, repo dan board | Spesifikasi versi 1, data contoh, desain dasar disetujui |
| 2 | Skema database, login, role, struktur aplikasi, staging awal | Akses karyawan/admin terpisah; rancangan data siap |
| 3–4 | Absensi check-in/out, waktu, GPS, foto dan riwayat | Skenario hadir serta gagal unggah/lokasi diuji |
| 5–6 | Admin, filter, rekap dan perhitungan insentif | Hasil sesuai contoh manual; modul siswa/review hanya sesuai rincian yang disetujui |
| 7 | Integrasi, perangkat nyata, batas upload, akses data | Alur lengkap lulus pengujian internal |
| 8 | Simulasi backup/restore, stabilisasi dan paket UAT | Versi uji, akun uji, petunjuk dan daftar fungsi diterima klien |
| 9–10 | UAT 7 hari kerja, perbaikan, uji ulang, deployment dan BAST | Bukti penerimaan tertulis, panduan, akses dan hasil uji restore |

UAT adalah pemeriksaan oleh SparkLab, bukan hanya uji oleh developer. Perhitungkan akhir pekan, hari libur, waktu perbaikan, dan ketersediaan klien. Penundaan persetujuan atau perubahan lingkup dibahas dampaknya secara tertulis.

## 4. Siklus tugas sehari-hari

1. Ambil issue yang berstatus Ready; baca kriteria penerimaannya.
2. Tetapkan PIC, reviewer, perkiraan selesai dan dependensi.
3. Buat branch dari main terbaru, misalnya feat/check-in.
4. Implementasikan tugas, lalu periksa skenario normal dan gagal yang relevan.
5. Push branch, buka pull request (PR), sertakan issue, bukti uji, dan dampak database.
6. Reviewer memeriksa kode dan perilaku. Pembuat memperbaiki catatan.
7. Setelah disetujui, merge. Uji hasil integrasi di staging.
8. Jika lulus, issue berstatus Done dan siap masuk kandidat rilis. Jika gagal, kembalikan ke In Progress.
9. Mahmud menentukan versi yang dirilis ke produksi setelah syarat rilis terpenuhi.

Staging = versi uji dengan database terpisah; produksi = aplikasi nyata yang dipakai SparkLab. Jangan sambungkan staging ke database produksi.

Contoh: issue “check-in hanya tercatat sekali” memiliki satu PIC, aturan pencegahan duplikasi, bukti uji klik berulang, PR yang ditinjau, lalu pemeriksaan ulang di staging.

## 5. Ritme koordinasi

Usulan internal:
- Setiap hari kerja: pembaruan singkat “selesai / berikutnya / hambatan” pada issue atau chat tim.
- Awal minggu: pilih pekerjaan yang siap, batasi pekerjaan aktif per orang.
- Akhir minggu: review bersama dan demo alur yang sudah berjalan.
- Sedikitnya sekali seminggu: Mahmud menyampaikan progres kepada SparkLab sesuai Pasal 3 ayat 3, memakai template progres.
- Keputusan klien yang disampaikan lewat chat dirangkum, dimintakan konfirmasi, lalu dicatat. GitHub menyimpan ringkasan teknis tanpa data pribadi.

Board yang disarankan: Backlog, Ready, In Progress, Review, Testing, Done. Tambahkan label blocked bila menunggu keputusan. Ready artinya dependensi dan kriteria sudah cukup jelas untuk dikerjakan.

## 6. Kendalikan perubahan

Acuan: Pasal 6–7.
- Bug = hasil menyimpang dari spesifikasi yang sudah disetujui. Catat, perbaiki, uji ulang; bukan otomatis pekerjaan berbayar tambahan.
- Perubahan = fitur/alur/kapasitas baru. Tulis dampak biaya dan waktu, minta persetujuan tertulis, lalu masukkan backlog.
- Perubahan biaya, masa kontrak, atau hak kode mengikuti adendum sesuai kontrak.
- Jangan hanya mengandalkan permintaan lisan untuk penambahan besar.
- PR yang sudah merge adalah keputusan teknis; bukan pengganti persetujuan perubahan lingkup oleh klien.

## 7. Serah terima dan masa layanan

Acuan: Pasal 6, 8–12.
- Jalankan checklist UAT dan serah terima.
- Kumpulkan penerimaan tertulis atau BAST; diamnya klien bukan persetujuan otomatis.
- Serahkan akses admin, dokumentasi, hasil uji insentif dan pemulihan backup.
- Kode sumber mengikuti pilihan hak yang harus dilengkapi; jangan mengasumsikan penyerahan repo.
- Mulai periode penagihan dan maintenance pada tanggal yang telah dikonfirmasi.
- Kelola laporan bug melalui issue yang disamarkan; insiden data segera dieskalasi lewat kanal khusus, bukan ditaruh di issue terbuka.
- Sediakan ekspor data bila kerja sama berakhir sesuai Pasal 12, tanpa menjadikan perselisihan tagihan alasan menahan data.

