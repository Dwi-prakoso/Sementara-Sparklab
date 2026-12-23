import type { CatatanAbsensiPengajar } from '@/types/absensi';
import type { RiwayatInsentif, TrenKehadiranBulanan } from '@/types/insentif';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';
import type { Murid } from '@/types/murid';
import type { Pengajar, Sekolah } from '@/types/pengajar';
import type { PenilaianMurid } from '@/types/penilaian';

/**
 * Helper membuat ilustrasi foto dokumentasi SVG lokal (data URI) agar tidak bergantung URL eksternal.
 */
function escapeXml(teks: string): string {
    return teks
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buatPlaceholderFoto(
    judul: string,
    subjudul: string,
    warnaMulai: string,
    warnaAkhir: string,
): string {
    const judulAman = escapeXml(judul);
    const subjudulAman = escapeXml(subjudul);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${warnaMulai}"/>
      <stop offset="100%" stop-color="${warnaAkhir}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" fill="url(#g)"/>
  <circle cx="520" cy="80" r="72" fill="#ffffff" fill-opacity="0.12"/>
  <circle cx="110" cy="290" r="95" fill="#ffffff" fill-opacity="0.09"/>
  <rect x="28" y="256" width="584" height="76" rx="14" fill="#041d32" fill-opacity="0.52"/>
  <text x="48" y="288" fill="#ffffff" font-family="Inter,system-ui,sans-serif" font-size="22" font-weight="700">${judulAman}</text>
  <text x="48" y="315" fill="#dbeafe" font-family="Inter,system-ui,sans-serif" font-size="14">${subjudulAman}</text>
</svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const konfigurasiMapAwal: KonfigurasiMap = {
    namaKantor: 'Kantor Pusat SparkLab Cibubur',
    alamatKantor: 'Jl. Alternatif Cibubur No. 88, Kota Bekasi',
    latitudeKantor: -6.3736,
    longitudeKantor: 106.9125,
    radiusInsentifMeter: 250,
    nominalInsentifStandar: 175000,
};

export const daftarSekolahAwal: Sekolah[] = [
    {
        id: 'sek-1',
        nama: 'SD Labschool Cibubur',
        alamat: 'Jl. Raya Hankam Kampus Labschool, Cibubur',
        kelasTersedia: ['Kelas A', 'Kelas B'],
        materiAjar: 'Coding Scratch & AI Robotics',
        modulAktif: 'Modul 4: Conditional Logic & Motor Sensors',
        koordinat: {
            latitude: -6.3742,
            longitude: 106.9132,
        },
    },
    {
        id: 'sek-2',
        nama: 'SMP Harapan Bangsa',
        alamat: 'Jl. Transyogi KM 4, Cibubur',
        kelasTersedia: ['Kelas 7A', 'Kelas 8B'],
        materiAjar: 'IoT Micro:bit & Smart Sensor',
        modulAktif: 'Modul 6: Ultrasonic Distance & LED Matrix',
        koordinat: {
            latitude: -6.3824,
            longitude: 106.9248,
        },
    },
    {
        id: 'sek-3',
        nama: 'SMP Setiabudi',
        alamat: 'Jl. Setiabudi Tengah No. 14, Jakarta Selatan',
        kelasTersedia: ['Kelas 7B', 'Kelas 9A'],
        materiAjar: 'Python Dasar & Game Logic',
        modulAktif: 'Modul 3: Looping & Collision Detection',
        koordinat: {
            latitude: -6.2151,
            longitude: 106.8272,
        },
    },
];

export const daftarPengajarAwal: Pengajar[] = [
    {
        id: 'pgj-1',
        kodePegawai: 'EMP-001',
        nama: 'Muhammad Mahmood',
        email: 'muhammad.mahmood@sparklab.id',
        telepon: '0812-8840-1101',
        jabatan: 'Pengajar Senior Robotika',
        avatarInisial: 'MM',
        statusAktif: 'Aktif',
        presensiBulanIni: 18,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-1',
        ratingRataRata: 4.6,
    },
    {
        id: 'pgj-2',
        kodePegawai: 'EMP-002',
        nama: 'Andi Pratama',
        email: 'andi.pratama@sparklab.id',
        telepon: '0813-7721-2202',
        jabatan: 'Pengajar Coding & IoT',
        avatarInisial: 'AP',
        statusAktif: 'Aktif',
        presensiBulanIni: 17,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-2',
        ratingRataRata: 4.3,
    },
    {
        id: 'pgj-3',
        kodePegawai: 'EMP-003',
        nama: 'Siti Rahma',
        email: 'siti.rahma@sparklab.id',
        telepon: '0815-6632-3303',
        jabatan: 'Pengajar STEM & Scratch',
        avatarInisial: 'SR',
        statusAktif: 'Aktif',
        presensiBulanIni: 19,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-1',
        ratingRataRata: 4.8,
    },
    {
        id: 'pgj-4',
        kodePegawai: 'EMP-004',
        nama: 'Dimas Saputra',
        email: 'dimas.saputra@sparklab.id',
        telepon: '0812-5543-4404',
        jabatan: 'Pengajar Python & AI',
        avatarInisial: 'DS',
        statusAktif: 'Aktif',
        presensiBulanIni: 16,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-3',
        ratingRataRata: 4.1,
    },
    {
        id: 'pgj-5',
        kodePegawai: 'EMP-005',
        nama: 'Budi Santoso',
        email: 'budi.santoso@sparklab.id',
        telepon: '0817-4454-5505',
        jabatan: 'Pengajar Elektronika',
        avatarInisial: 'BS',
        statusAktif: 'Aktif',
        presensiBulanIni: 20,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-2',
        ratingRataRata: 4.5,
    },
    {
        id: 'pgj-6',
        kodePegawai: 'EMP-006',
        nama: 'Rina Wulandari',
        email: 'rina.wulandari@sparklab.id',
        telepon: '0818-3365-6606',
        jabatan: 'Pengajar Robotika Dasar',
        avatarInisial: 'RW',
        statusAktif: 'Aktif',
        presensiBulanIni: 15,
        targetHariBulanIni: 20,
        sekolahUtamaId: 'sek-1',
        ratingRataRata: 4.4,
    },
];

export const daftarMuridAwal: Murid[] = [
    // SD Labschool Cibubur (6 murid)
    {
        id: 'mrd-1',
        nis: '202608012',
        nomorAbsen: '01',
        nama: 'Ahmad Rizky Pratama',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        kehadiranPersen: 100,
    },
    {
        id: 'mrd-2',
        nis: '202608013',
        nomorAbsen: '02',
        nama: 'Nayla Putri Azzahra',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        kehadiranPersen: 95,
    },
    {
        id: 'mrd-3',
        nis: '202608014',
        nomorAbsen: '03',
        nama: 'Farel Mahendra',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        kehadiranPersen: 90,
    },
    {
        id: 'mrd-4',
        nis: '202608015',
        nomorAbsen: '04',
        nama: 'Keisha Maharani',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas B',
        kehadiranPersen: 100,
    },
    {
        id: 'mrd-5',
        nis: '202608016',
        nomorAbsen: '05',
        nama: 'Raffa Alfarizi',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas B',
        kehadiranPersen: 85,
    },
    // SMP Harapan Bangsa (4 murid)
    {
        id: 'mrd-6',
        nis: '202609021',
        nomorAbsen: '01',
        nama: 'Aulia Ramadhani',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 7A',
        kehadiranPersen: 100,
    },
    {
        id: 'mrd-7',
        nis: '202609022',
        nomorAbsen: '02',
        nama: 'Bagas Prakoso',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 7A',
        kehadiranPersen: 92,
    },
    {
        id: 'mrd-8',
        nis: '202609023',
        nomorAbsen: '03',
        nama: 'Citra Kirana Dewi',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 8B',
        kehadiranPersen: 100,
    },
    {
        id: 'mrd-9',
        nis: '202609024',
        nomorAbsen: '04',
        nama: 'Daffa Nugroho',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 8B',
        kehadiranPersen: 88,
    },
    // SMP Setiabudi (3 murid)
    {
        id: 'mrd-10',
        nis: '202610031',
        nomorAbsen: '01',
        nama: 'Gita Savitri',
        sekolahId: 'sek-3',
        namaSekolah: 'SMP Setiabudi',
        kelas: 'Kelas 7B',
        kehadiranPersen: 100,
    },
    {
        id: 'mrd-11',
        nis: '202610032',
        nomorAbsen: '02',
        nama: 'Hafiz Ramadhan',
        sekolahId: 'sek-3',
        namaSekolah: 'SMP Setiabudi',
        kelas: 'Kelas 7B',
        kehadiranPersen: 95,
    },
    {
        id: 'mrd-12',
        nis: '202610033',
        nomorAbsen: '03',
        nama: 'Indira Kusuma',
        sekolahId: 'sek-3',
        namaSekolah: 'SMP Setiabudi',
        kelas: 'Kelas 9A',
        kehadiranPersen: 90,
    },
];

export const daftarAbsensiAwal: CatatanAbsensiPengajar[] = [
    {
        id: 'abs-1',
        pengajarId: 'pgj-1',
        kodePegawai: 'EMP-001',
        namaPengajar: 'Muhammad Mahmood',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        tanggal: '2026-12-16',
        jamMasuk: '07.48',
        jamPulang: '11.15',
        statusKehadiran: 'Hadir',
        statusGps: 'Dalam Radius',
        jarakKantorMeter: 112,
        statusInsentif: 'Berinsentif',
        nominalInsentif: 175000,
        modaTransportasi: 'Motor',
        koordinat: {
            latitude: -6.3742,
            longitude: 106.9132,
            akurasiMeter: 12,
            labelAlamat: 'SD Labschool Cibubur, Bekasi',
        },
        jumlahMuridDinilai: 5,
        dokumentasi: {
            fotoMasuk: buatPlaceholderFoto(
                'Check-in Live · EMP-001',
                '07.48 WIB • Dalam Radius Kantor (112 m)',
                '#075eff',
                '#1b2559',
            ),
            waktuFotoMasuk: '07.48',
            fotoPulang: buatPlaceholderFoto(
                'Check-out Live · EMP-001',
                '11.15 WIB • Sesi Mengajar Selesai',
                '#0048cb',
                '#006236',
            ),
            waktuFotoPulang: '11.15',
            fotoKegiatanBelajar: buatPlaceholderFoto(
                'Kegiatan Belajar · Kelas A',
                'Coding Scratch & AI Robotics',
                '#4318ff',
                '#075eff',
            ),
            fotoLokasiSekolah: buatPlaceholderFoto(
                'Lokasi Sekolah',
                'SD Labschool Cibubur',
                '#0f766e',
                '#1b2559',
            ),
        },
    },
    {
        id: 'abs-2',
        pengajarId: 'pgj-2',
        kodePegawai: 'EMP-002',
        namaPengajar: 'Andi Pratama',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 7A',
        tanggal: '2026-12-16',
        jamMasuk: '08.05',
        jamPulang: '11.40',
        statusKehadiran: 'Hadir',
        statusGps: 'Di Luar Radius',
        jarakKantorMeter: 1680,
        statusInsentif: 'Non-Insentif',
        nominalInsentif: 0,
        modaTransportasi: 'Publik',
        koordinat: {
            latitude: -6.3824,
            longitude: 106.9248,
            akurasiMeter: 18,
            labelAlamat: 'SMP Harapan Bangsa, Transyogi KM 4',
        },
        jumlahMuridDinilai: 4,
        dokumentasi: {
            fotoMasuk: buatPlaceholderFoto(
                'Check-in Live · EMP-002',
                '08.05 WIB • Langsung ke Sekolah (1.68 km)',
                '#de8a14',
                '#7c2d12',
            ),
            waktuFotoMasuk: '08.05',
            fotoPulang: buatPlaceholderFoto(
                'Check-out Live · EMP-002',
                '11.40 WIB • Sesi Mengajar Selesai',
                '#1e3a8a',
                '#0f172a',
            ),
            waktuFotoPulang: '11.40',
            fotoKegiatanBelajar: buatPlaceholderFoto(
                'Kegiatan Belajar · Kelas 7A',
                'IoT Micro:bit & Smart Sensor',
                '#0369a1',
                '#1e293b',
            ),
            fotoLokasiSekolah: buatPlaceholderFoto(
                'Lokasi Sekolah',
                'SMP Harapan Bangsa',
                '#15803d',
                '#14532d',
            ),
        },
    },
    {
        id: 'abs-3',
        pengajarId: 'pgj-3',
        kodePegawai: 'EMP-003',
        namaPengajar: 'Siti Rahma',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas B',
        tanggal: '2026-12-16',
        jamMasuk: '07.52',
        jamPulang: '11.20',
        statusKehadiran: 'Hadir',
        statusGps: 'Dalam Radius',
        jarakKantorMeter: 88,
        statusInsentif: 'Berinsentif',
        nominalInsentif: 175000,
        modaTransportasi: 'Motor',
        koordinat: {
            latitude: -6.3739,
            longitude: 106.9129,
            akurasiMeter: 10,
            labelAlamat: 'Kantor SparkLab & SD Labschool',
        },
        jumlahMuridDinilai: 5,
        dokumentasi: {
            fotoMasuk: buatPlaceholderFoto(
                'Check-in Live · EMP-003',
                '07.52 WIB • Dalam Radius Kantor (88 m)',
                '#075eff',
                '#006236',
            ),
            waktuFotoMasuk: '07.52',
            fotoPulang: buatPlaceholderFoto(
                'Check-out Live · EMP-003',
                '11.20 WIB • Sesi Mengajar Selesai',
                '#0048cb',
                '#1b2559',
            ),
            waktuFotoPulang: '11.20',
            fotoKegiatanBelajar: buatPlaceholderFoto(
                'Kegiatan Belajar · Kelas B',
                'STEM & Scratch Lab',
                '#4f46e5',
                '#1e1b4b',
            ),
            fotoLokasiSekolah: buatPlaceholderFoto(
                'Lokasi Sekolah',
                'SD Labschool Cibubur',
                '#047857',
                '#064e3b',
            ),
        },
    },
    {
        id: 'abs-4',
        pengajarId: 'pgj-4',
        kodePegawai: 'EMP-004',
        namaPengajar: 'Dimas Saputra',
        sekolahId: 'sek-3',
        namaSekolah: 'SMP Setiabudi',
        kelas: 'Kelas 7B',
        tanggal: '2026-12-16',
        jamMasuk: '08.30',
        jamPulang: '12.00',
        statusKehadiran: 'Hadir',
        statusGps: 'Di Luar Radius',
        jarakKantorMeter: 19400,
        statusInsentif: 'Non-Insentif',
        nominalInsentif: 0,
        modaTransportasi: 'Mobil',
        koordinat: {
            latitude: -6.2151,
            longitude: 106.8272,
            akurasiMeter: 20,
            labelAlamat: 'SMP Setiabudi, Jakarta Selatan',
        },
        jumlahMuridDinilai: 3,
        dokumentasi: {
            fotoMasuk: buatPlaceholderFoto(
                'Check-in Live · EMP-004',
                '08.30 WIB • Langsung ke Sekolah',
                '#b91c1c',
                '#7f1d1d',
            ),
            waktuFotoMasuk: '08.30',
            fotoPulang: buatPlaceholderFoto(
                'Check-out Live · EMP-004',
                '12.00 WIB • Sesi Mengajar Selesai',
                '#1d4ed8',
                '#1e3a8a',
            ),
            waktuFotoPulang: '12.00',
            fotoKegiatanBelajar: buatPlaceholderFoto(
                'Kegiatan Belajar · Kelas 7B',
                'Python Dasar & Game Logic',
                '#2563eb',
                '#1e3a8a',
            ),
            fotoLokasiSekolah: buatPlaceholderFoto(
                'Lokasi Sekolah',
                'SMP Setiabudi Jakarta',
                '#0f766e',
                '#134e4a',
            ),
        },
    },
    {
        id: 'abs-5',
        pengajarId: 'pgj-5',
        kodePegawai: 'EMP-005',
        namaPengajar: 'Budi Santoso',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 8B',
        tanggal: '2026-12-16',
        jamMasuk: '07.40',
        jamPulang: '11.10',
        statusKehadiran: 'Hadir',
        statusGps: 'Dalam Radius',
        jarakKantorMeter: 165,
        statusInsentif: 'Berinsentif',
        nominalInsentif: 175000,
        modaTransportasi: 'Motor',
        koordinat: {
            latitude: -6.3749,
            longitude: 106.9138,
            akurasiMeter: 14,
            labelAlamat: 'Kantor SparkLab → SMP Harapan Bangsa',
        },
        jumlahMuridDinilai: 4,
        dokumentasi: {
            fotoMasuk: buatPlaceholderFoto(
                'Check-in Live · EMP-005',
                '07.40 WIB • Dalam Radius Kantor (165 m)',
                '#075eff',
                '#1d4ed8',
            ),
            waktuFotoMasuk: '07.40',
            fotoPulang: buatPlaceholderFoto(
                'Check-out Live · EMP-005',
                '11.10 WIB • Sesi Mengajar Selesai',
                '#059669',
                '#065f46',
            ),
            waktuFotoPulang: '11.10',
            fotoKegiatanBelajar: buatPlaceholderFoto(
                'Kegiatan Belajar · Kelas 8B',
                'IoT Micro:bit & Smart Sensor',
                '#6d28d9',
                '#3b0764',
            ),
            fotoLokasiSekolah: buatPlaceholderFoto(
                'Lokasi Sekolah',
                'SMP Harapan Bangsa',
                '#0284c7',
                '#0c4a6e',
            ),
        },
    },
];

export const daftarPenilaianAwal: PenilaianMurid[] = daftarMuridAwal.map(
    (murid, indeks) => {
        const skorDasar = indeks % 3 === 0 ? 3 : indeks % 3 === 1 ? 2 : 3;
        return {
            id: `pnl-${murid.id}`,
            muridId: murid.id,
            namaMurid: murid.nama,
            nis: murid.nis,
            nomorAbsen: murid.nomorAbsen,
            sekolahId: murid.sekolahId,
            namaSekolah: murid.namaSekolah,
            kelas: murid.kelas,
            tanggal: '2026-12-16',
            pengajarId:
                murid.sekolahId === 'sek-1'
                    ? 'pgj-1'
                    : murid.sekolahId === 'sek-2'
                      ? 'pgj-2'
                      : 'pgj-4',
            statusKehadiran: indeks === 4 ? 'Izin' : 'Hadir',
            kehadiranPersen: murid.kehadiranPersen,
            skor: {
                pemahamanMateri: skorDasar,
                kemandirian: indeks % 2 === 0 ? 3 : 2,
                sikap: 3,
            },
            catatan:
                indeks === 4
                    ? 'Izin kegiatan keluarga, materi dikirim via modul digital.'
                    : indeks % 2 === 0
                      ? 'Sangat aktif & eksploratif saat merangkai sensor.'
                      : 'Perkembangan belajar terpantau baik dan kooperatif.',
            sudahDinilai: indeks < 4, // sebagian sudah dinilai, sebagian belum agar progress bar terlihat dinamis
        };
    },
);

export const daftarRiwayatInsentifAwal: RiwayatInsentif[] = [
    {
        id: 'rwy-1',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-15',
        tanggalTampil: '15 / 12 / 2026',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        statusInsentif: 'Berinsentif',
        nominal: 175000,
        jamMasuk: '07.45',
        jamPulang: '11.15',
        catatanSingkat: 'Check-in dalam radius kantor (95 m)',
    },
    {
        id: 'rwy-2',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-12',
        tanggalTampil: '12 / 12 / 2026',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 7A',
        statusInsentif: 'Berinsentif',
        nominal: 175000,
        jamMasuk: '07.50',
        jamPulang: '11.30',
        catatanSingkat: 'Check-in dalam radius kantor (140 m)',
    },
    {
        id: 'rwy-3',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-10',
        tanggalTampil: '10 / 12 / 2026',
        sekolahId: 'sek-3',
        namaSekolah: 'SMP Setiabudi',
        kelas: 'Kelas 7B',
        statusInsentif: 'Non-Insentif',
        nominal: 0,
        jamMasuk: '08.25',
        jamPulang: '11.55',
        catatanSingkat: 'Langsung ke lokasi sekolah (di luar radius kantor)',
    },
    {
        id: 'rwy-4',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-08',
        tanggalTampil: '08 / 12 / 2026',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas B',
        statusInsentif: 'Berinsentif',
        nominal: 175000,
        jamMasuk: '07.42',
        jamPulang: '11.10',
        catatanSingkat: 'Check-in dalam radius kantor (110 m)',
    },
    {
        id: 'rwy-5',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-04',
        tanggalTampil: '04 / 12 / 2026',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        kelas: 'Kelas 8B',
        statusInsentif: 'Non-Insentif',
        nominal: 0,
        jamMasuk: '08.12',
        jamPulang: '11.45',
        catatanSingkat: 'Langsung ke lokasi sekolah (di luar radius kantor)',
    },
    {
        id: 'rwy-6',
        pengajarId: 'pgj-1',
        tanggal: '2026-12-02',
        tanggalTampil: '02 / 12 / 2026',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        kelas: 'Kelas A',
        statusInsentif: 'Berinsentif',
        nominal: 175000,
        jamMasuk: '07.49',
        jamPulang: '11.20',
        catatanSingkat: 'Check-in dalam radius kantor (120 m)',
    },
];

const namaBulanSingkat = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
];

const jumlahPerBulanContoh = [14, 21, 17, 19, 16, 24, 15, 22, 12, 20, 15, 23];

export const trenKehadiranAwal: TrenKehadiranBulanan[] = namaBulanSingkat.map(
    (bulan, indeks) => ({
        bulan,
        indeksBulan: indeks,
        jumlahHadir: jumlahPerBulanContoh[indeks] ?? 18,
        detailHarian: Array.from({ length: 14 }, (_, hariIdx) => ({
            hari: hariIdx + 1,
            jumlahHadir: Math.max(
                8,
                Math.min(
                    28,
                    (jumlahPerBulanContoh[indeks] ?? 18) +
                        ((hariIdx * 3 + indeks) % 7) -
                        3,
                ),
            ),
        })),
    }),
);

export const ringkasanAbsensiDashboardAwal = {
    totalPengajar: 28,
    hadir: 24,
    izin: 2,
    sakit: 1,
    alpha: 1,
    rataRataRating: 4.3,
};
