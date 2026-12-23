# Operasional, rilis dan maintenance

## Lingkungan
- Lokal: pekerjaan developer, data sintetis.
- Staging: uji integrasi/UAT, database serta kredensial terpisah.
- Produksi: aplikasi nyata, akses minimum yang dibutuhkan.
- Branch main bukan database produksi dan bukan perintah auto-deploy.
- Mahmud disebut sebagai pemegang akun hosting/domain dan PIC restore pada kontrak; tentukan pengganti serta akses darurat.

## Rilis
1. Pilih commit/tag kandidat yang lulus review dan staging.
2. Catat versi, migrasi, konfigurasi dan dampak ke pengguna.
3. Pastikan backup layak dan prosedur rollback sudah ditinjau.
4. Jadwalkan gangguan terencana dan beri tahu klien bila memengaruhi akses.
5. Deploy versi yang sama dengan yang diuji; verifikasi login, check-in/out, rekap dan akses foto.
6. Catat hasil. Jika gagal, jalankan rollback sesuai prosedur yang cocok dengan migrasi dan data; jangan menimpa data baru tanpa evaluasi.
7. Catat versi aktif, waktu dan PIC rilis.

Otomasi build/lint/test/deployment ditambahkan setelah stack tersedia. Jangan memasang workflow dengan password server tertulis di kode; gunakan penyimpanan secrets yang sesuai.

## Backup dan penyimpanan
- Kontrak meminta backup harian database dan konfigurasi/data sistem. Verifikasi kemampuan paket Hostinger sebelum membeli.
- Tetapkan lama simpan dan cakupan file secara terpisah dari frekuensi harian.
- Catat keberhasilan/kegagalan job, PIC yang memeriksa dan tindakan saat gagal.
- Uji restore sebelum BAST ke lingkungan terpisah; simpan bukti waktunya dan data yang dapat dipulihkan.
- Usulan ritme internal: periksa backup setiap hari, kapasitas setiap minggu, dan uji restore berkala dengan interval yang disepakati. Ini usulan jadwal, bukan SLA baru.
- Pantau kapasitas 10 GB. Jangan menyimpulkan kapasitas cukup hanya dari jumlah pengguna; ukuran foto, retensi, DB dan backup turut dihitung.
- Foto aktif 6 bulan; pengarsipan/penghapusan mengikuti kebijakan tertulis admin tanpa menghapus catatan utama.
- GitHub menyimpan kode, migrasi dan dokumentasi; tidak menggantikan backup database/foto.

## Laporan dan maintenance
- Catat gangguan, waktu, fungsi terdampak, perangkat dan bukti yang sudah disamarkan.
- Prioritaskan kebocoran/akses tidak sah dan fungsi utama yang tidak berjalan.
- Eskalasikan insiden data segera ke PIC khusus sesuai kontrak; jangan menunggu rapat mingguan.
- Perbaiki bug sesuai lingkup awal, uji ulang, lalu rilis perbaikan terkontrol.
- Periksa dependencies, autentikasi, database, upload, storage dan backup.
- Beri laporan perubahan/masalah kepada klien.
- Tagihan mengikuti tanggal dan ketentuan yang sudah dikonfirmasi; jangan otomatis menggunakan tanggal draft.

## Pengakhiran atau anggota keluar
- Pasal 12 meminta ekspor data/foto yang masih dalam retensi dan akses milik klien paling lama 14 hari kalender sejak berakhirnya kerja sama.
- Rencanakan format ekspor, media transfer aman dan konfirmasi penerimaan.
- Hapus salinan sesuai jadwal tertulis dan ketentuan kontrak.
- Cabut akses rekan yang keluar dan rotasi akses bersama yang pernah diketahuinya.
- Penyerahan repo/kode mengikuti hak yang disepakati, terpisah dari hak atas data klien.

