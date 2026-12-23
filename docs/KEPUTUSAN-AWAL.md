# Daftar keputusan awal

Acuan tunggal catatan ini adalah CONTRACT_Sparklab.pdf, bukan angka dari draft terdahulu. Ini daftar penyelarasan operasional, bukan perubahan isi kontrak.

| ID | Yang tertulis dalam kontrak | Keputusan yang diperlukan | Kapan diperlukan |
| --- | --- | --- | --- |
| K01 | Pasal 3: 8–10 minggu sejak tanggal mulai; Lampiran 2: 01 Januari 2027 tanpa label mulai/launch | Tetapkan apakah 1 Januari adalah kickoff atau target launch; tulis tanggal mulai dan target serah terima secara terpisah | Sebelum menetapkan jadwal |
| K02 | Lampiran 1: pengembangan Rp9.500.000; Rp1.500.000/bulan saat produk launch; penagihan 28 Oktober 2026–28 Mei 2027 | Sepakati pemicu cicilan, tanggal tiap pembayaran dan cicilan akhir. Contoh aritmetika saja: 6 × Rp1.500.000 + Rp500.000 = Rp9.500.000; ini belum jadwal yang disetujui | Sebelum invoice final |
| K03 | Rp400.000/bulan, gratis 2 bulan pertama; langganan Januari 2027–Desember 2029 | Tentukan dua bulan gratis dihitung sejak kapan, mulai layanan dan mulai bayar. Jangan otomatis menganggap gratis Januari–Februari sebelum dikonfirmasi | Sebelum kickoff/penagihan |
| K04 | Total angka Rp11.850.000, tetapi terbilang masih “sembilan juta lima ratus ribu rupiah” | Selaraskan terbilang menjadi sebelas juta delapan ratus lima puluh ribu rupiah. Pisahkan total pengembangan + hosting dari biaya maintenance berkala | Saat finalisasi dokumen |
| K05 | Pasal 9: 10 pengguna/hari dan 2 foto/pengguna/hari; Lampiran 2: 15–20 pengguna aktif/hari dan hingga 4 foto | Tentukan satu kapasitas operasional yang berlaku. Sampai diselaraskan, jangan memilih sepihak atau menandai fitur sudah diterima | Sebelum mendesain upload/storage |
| K06 | Lampiran 2: “retensi backup: per 1 hari; cakupan foto: 40” | Pisahkan frekuensi harian dari lama cadangan disimpan. Jelaskan arti 40, cakupan file, jadwal, dan uji restore. Bila 20 pengguna × 4 foto, potensi 80 foto/hari; 40 belum menjelaskan cakupannya | Sebelum pembelian paket/operasional |
| K07 | Jam/zona waktu “08:00”, radius 5 m; rumus insentif kosong | Tentukan zona waktu, jam masuk/keluar, titik sekolah, kondisi lokasi tidak akurat, koreksi admin, rumus/tarif/pembulatan. Uji radius 5 m di lokasi nyata; ubah hanya lewat persetujuan | Sebelum modul absensi/insentif |
| K08 | Pasal 2 meminta rincian siswa dan review; Lampiran 2 tidak merincinya | Pastikan apakah fitur termasuk, data dan alurnya, kriteria rating/skala, hak akses dan hasil penerimaan. Ide lama bukan otomatis spesifikasi final | Sebelum modul siswa/review |
| K09 | Pasal 11 merujuk pilihan lisensi pada Lampiran 1; pilihan tersebut tidak tercantum di lampiran yang diterima | Sepakati hak pakai, jangka lisensi, penyerahan kode, akses repo dan hak modifikasi. Bedakan repo internal tim dari penyerahan kode ke klien | Sebelum produksi/penyerahan kode |
| K10 | Kontak klien, PIC data/insiden dan akses darurat belum lengkap; jam dan target respons belum ditetapkan | Isi PIC, kanal darurat, jam dukungan, kategori gangguan dan target respons; respons tidak sama dengan waktu selesai | Sebelum produksi |
| K11 | Hosting/domain Rp2.350.000/2 tahun, akun atas nama Mahmud; kapasitas 10 GB | Verifikasi paket mendukung stack dan backup harian; sepakati pembelian, tanggal aktivasi, perpanjangan dan pengalihan akses saat berakhir | Sebelum pembelian/deployment |
| K12 | Tanggal/tempat tanda tangan dan rujukan nomor lampiran belum lengkap pada salinan yang diterima | Pastikan versi final dan bukti persetujuan Para Pihak; lengkapi nomor AGR-1026-001-S pada lampiran dan status penandatanganan | Sebelum menjadikan dokumen dasar pelaksanaan |

Catatan sumber: K01/K08 halaman 2 dan 10; K02–K04/K09 halaman 7 dan 9; K05–K07/K10–K11 halaman 5–6 dan 10; K12 halaman 1, 8–10.

## Keputusan yang perlu ditulis dari kebutuhan sebelumnya

Jika masih diinginkan, konfirmasikan secara eksplisit: sekolah pertama wajib/kedua opsional; nama dari akun; materi ajar dan transportasi; foto live yang terkunci; foto mengajar dan absen sekolah; status luar radius/non-payable; lima kriteria rating; PWA dan perangkat yang didukung. Jangan menganggap seluruh rincian itu otomatis tercakup hanya karena pernah dibahas.

## Format pencatatan

Gunakan docs/templates/KEPUTUSAN.md. Isikan keputusan teknis yang disetujui dalam spesifikasi; simpan bukti komersial/kontrak asli di folder terbatas di luar repo.

## Catatan teknis GPS

Browser memberikan nilai accuracy dalam meter sebagai estimasi ketelitian lokasi. Karena itu, uji penerapan radius 5 m dengan perangkat dan lokasi yang akan dipakai; tidak tepat menjanjikan setiap pembacaan selalu tepat dalam radius tersebut. Tentukan alur saat izin lokasi ditolak atau accuracy buruk bersama klien.

Sumber: https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/accuracy (diakses 5 November 2026).

