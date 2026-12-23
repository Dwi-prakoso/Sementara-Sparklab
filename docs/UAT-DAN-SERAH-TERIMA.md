# UAT dan serah terima

Acuan: Pasal 6. SparkLab mendapat 7 hari kerja setelah akses dan petunjuk uji diterima. Lead mencatat tanggal penerimaan paket dan tanggal akhir yang memperhitungkan hari kerja/libur. Tidak ada penerimaan otomatis karena tidak dijawab.

## Siapkan paket
- URL staging, versi/tag kandidat dan akun uji.
- Daftar fitur yang masuk spesifikasi.
- Petunjuk langkah uji dan hasil yang diharapkan.
- Data sintetis; jika perlu data nyata, akses dan dasar penggunaannya harus ditetapkan.
- Form temuan: waktu, perangkat, langkah, hasil aktual, hasil harapan, tingkat dampak, bukti yang aman.
- Kontak pengembang dan PIC klien.

## Matriks uji awal

| Area | Skenario penting | Bukti |
| --- | --- | --- |
| Login/role | Kredensial salah, akun nonaktif, akses halaman/API admin oleh karyawan | Hasil berhasil/ditolak sesuai role |
| Absensi | Check-in/out normal, klik berulang, urutan salah, koneksi terputus | Catatan tidak ganda dan status jelas |
| Waktu/GPS | Zona waktu, luar radius, izin ditolak, accuracy buruk | Keluaran sesuai keputusan K07 |
| Foto | Jenis/ukuran tidak valid, kompresi, foto diakses pengguna tidak berhak | Pembatasan sesuai spesifikasi |
| Insentif | Contoh perhitungan klien, koreksi, periode, pembulatan | Rekonsiliasi angka manual dan sistem |
| Admin/rekap | Filter, total, riwayat dan pengelolaan akun | Hasil konsisten dengan database |
| Siswa/review | Hanya fitur yang disetujui; akses pengajar/admin | Sesuai spesifikasi K08 |
| Retensi | Foto uji melewati 6 bulan | Arsip/hapus sesuai kebijakan; catatan database tetap ada |
| Backup/restore | Pulihkan cadangan ke lingkungan terpisah | Data dan konfigurasi dapat dipakai kembali |
| Perangkat | Browser/perangkat dalam daftar dukungan | Alur inti selesai pada setiap target |

## Batas rilis
- Tidak ada bug kritis yang mencegah fungsi utama atau membuka akses data tanpa hak.
- Bug minor yang tersisa dicatat dan jadwalnya disetujui.
- Rumus insentif divalidasi PIC klien.
- Hosting, backup dan akses darurat terverifikasi.
- Pengaturan lisensi/kode dan dukungan sudah lengkap.
- Lead menyetujui rilis berdasarkan bukti, bukan hanya status PR.

## Daftar BAST / penerimaan tertulis
- Nomor proyek/kontrak, pihak yang menyetujui, dan tanggal.
- Versi aplikasi, URL produksi dan daftar fungsi.
- Hasil uji insentif dan pemulihan backup.
- Panduan karyawan dan admin.
- Akses admin serta akses lain yang wajib diserahkan melalui media aman.
- Daftar kekurangan minor dan tenggat.
- Tanggal mulai layanan dan maintenance sesuai kesepakatan.
- Penyerahan kode hanya bila menjadi hak yang disepakati.

Dokumen BAST asli disimpan di folder terbatas. Repo boleh menyimpan checklist dan nomor referensi tanpa tanda tangan atau data pribadi.

