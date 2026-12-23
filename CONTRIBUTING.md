# Cara berkontribusi

## Sebelum coding
- Ambil issue berstatus Ready dengan PIC dan reviewer jelas.
- Baca spesifikasi dan kriteria penerimaan. Jika masih bertanda menunggu keputusan, jangan mengarang perilaku bisnis.
- Gunakan main terbaru dan branch singkat: feat/check-in, fix/rekap-insentif, docs/panduan-admin.

## Pull request
- Satu PR untuk satu tujuan yang dapat ditinjau.
- Jelaskan perilaku baru, issue terkait, cara menguji dan hasilnya.
- Tulis perubahan migrasi, konfigurasi, dependencies, serta cara rollback bila relevan.
- Untuk tampilan, lampirkan gambar dengan data sintetis.
- Reviewer harus orang lain. Pengembang menyelesaikan catatan sebelum merge.
- Periksa gabungan perubahan di staging; merge bukan izin otomatis deployment produksi.

## Selesai berarti
- Kriteria penerimaan issue terpenuhi.
- Skenario normal dan gagal yang relevan sudah diuji.
- Hak akses backend diverifikasi bila menyentuh data pengguna.
- Tidak ada kredensial, data pribadi, backup atau lampiran kontrak di diff.
- Dokumentasi terkait diperbarui.
- Reviewer menyetujui dan uji staging lolos.
- Perubahan fitur baru sudah memiliki persetujuan lingkup yang diperlukan.

## Data dan dependensi
Gunakan fixtures sintetis. Paket/framework boleh dipilih setelah ditetapkan bersama tim dan cocok dengan hosting. Commit lockfile dependency setelah stack dipilih. Simpan nilai konfigurasi contoh tanpa password di .env.example; nilai sebenarnya tetap di luar Git.

.gitignore hanya mencegah file yang belum dilacak. Jika rahasia pernah ter-commit, hentikan penyebaran, cabut/rotasi rahasianya, dan koordinasikan pembersihan riwayat. Menghapus file pada commit berikutnya saja tidak mencabut rahasia yang terpapar.

