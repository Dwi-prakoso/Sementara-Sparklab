# Backlog awal

Usulan untuk dibuat sebagai GitHub Issues. Belum ada issue yang dibuat di GitHub. P0 = menghambat pelaksanaan, P1 = lingkup inti, P2 = penyempurnaan setelah inti terpenuhi. Durasi setiap task diestimasi PIC setelah stack dan kapasitas tim diketahui.

| Kode | P | Pekerjaan / PIC fungsi | Dependensi | Kriteria penerimaan minimum |
| --- | --- | --- | --- | --- |
| B01 | P0 | Selaraskan kontrak dan kickoff / Lead | - | K01–K12 mempunyai keputusan/PIC/tenggat; tanggal dan ruang lingkup disetujui |
| B02 | P0 | Repo private, akses tim, board / Lead | - | Tim dapat clone; issue/PR template terbaca; aturan review disepakati |
| B03 | P0 | Spesifikasi absensi dan insentif / Lead + Backend | B01 | Contoh hadir, terlambat, luar radius dan koreksi menghasilkan keluaran yang disetujui |
| B04 | P1 | Desain alur dan layar / UI | B01 | Alur karyawan/admin dan versi desain mendapat persetujuan |
| B05 | P0 | Pilih stack dan verifikasi hosting / Backend + Ops | B03 | Runtime, DB, HTTPS, storage, job harian dan metode backup terverifikasi; keputusan dicatat |
| B06 | P1 | Skema data dan migrasi / Backend | B03,B05 | Entitas, relasi, validasi, aturan duplikasi dan migrasi dapat diuji dengan data sintetis |
| B07 | P1 | Login dan hak akses / Backend + UI | B06 | Karyawan/admin hanya dapat melakukan tindakan dan mengakses data yang berhak |
| B08 | P0 | Uji lapangan GPS / QA + Backend | B03 | Catat accuracy dan hasil pada perangkat nyata; aturan lokasi bermasalah disetujui sebelum implementasi final |
| B09 | P1 | Check-in dan waktu / Backend + UI | B07,B08 | Tercatat sekali, data wajib tervalidasi, timestamp konsisten, gagal izin ditangani jelas |
| B10 | P1 | Foto dan upload / Backend + UI | B01,B09 | Jumlah/jenis foto sesuai keputusan; ukuran/jenis file valid; kompresi dan akses berotorisasi berjalan |
| B11 | P1 | Check-out dan riwayat / Backend + UI | B09,B10 | Hubungan check-in/out benar; status dan riwayat sesuai; aturan koreksi dipatuhi |
| B12 | P1 | Manajemen karyawan dan monitoring admin / Backend + UI | B07,B11 | Pengelolaan akun dan tampilan absensi sesuai role, termasuk akun nonaktif |
| B13 | P1 | Mesin insentif dan rekap / Backend | B03,B11 | Hasil sama dengan contoh perhitungan klien; tarif/pembulatan/periode sesuai |
| B14 | P1 | Filter dan pencarian / UI + Backend | B12,B13 | Filter tanggal/karyawan yang disepakati menghasilkan data dan total yang konsisten |
| B15 | P1 | Siswa/review, bila rincian disetujui / UI + Backend | B01,B07 | Terblokir hingga rincian K08 disepakati; akses dan kriteria penilaian sesuai spesifikasi |
| B16 | P1 | Retensi foto dan kapasitas / Backend + Ops | B10 | Kebijakan 6 bulan bekerja pada data uji, tidak menghapus catatan absensi/review/insentif |
| B17 | P0 | Backup harian dan uji restore / Ops | B05,B06 | Cadangan berhasil dan dapat dipulihkan; cakupan, retensi dan penanggung jawab terdokumentasi |
| B18 | P1 | Uji integrasi dan perangkat / QA | B11–B17 yang masuk scope | Android/iOS/desktop yang disepakati dan skenario gagal diuji; tidak ada bug kritis terbuka |
| B19 | P1 | Paket UAT dan panduan / Lead + QA | B18 | Akses, daftar fungsi, petunjuk, hasil uji dan waktu mulai UAT diterima SparkLab |
| B20 | P1 | UAT, perbaikan dan uji ulang / Tim + klien | B19 | Umpan balik 7 hari kerja dikelola; bug diperbaiki atau minor dicatat dengan tenggat |
| B21 | P0 | Rilis, rollback dan BAST / Lead + Ops | B17,B20,K09,K10 | Versi rilis jelas, akses diserahkan aman, restore terbukti, penerimaan tertulis tersedia |
| B22 | P1 | Mulai maintenance / Lead + Ops | B21,K03 | Jadwal dukungan, monitoring, laporan dan tanggal tagihan sesuai kesepakatan |

Jangan membuat B15 menjadi pekerjaan tanpa batas: pecah menjadi beberapa issue hanya setelah fitur siswa/review yang termasuk ditetapkan. Tambahan permintaan harus dibedakan dari bug spesifikasi.

