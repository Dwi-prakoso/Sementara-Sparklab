import type {
    JenisKegiatanAbsensi,
    RincianKomponenFee,
    StatusInsentif,
    StatusPerhitunganFee,
} from './absensi';

export interface RiwayatInsentif {
    id: string;
    pengajarId: string;
    tanggal: string; // YYYY-MM-DD
    tanggalTampil: string; // DD / MM / YYYY
    sekolahId: string;
    namaSekolah: string;
    kelas: string;
    jenisKegiatan?: JenisKegiatanAbsensi;
    statusInsentif: StatusInsentif;
    nominal: number | null;
    statusPerhitunganFee?: StatusPerhitunganFee;
    rincianFee?: RincianKomponenFee | null;
    jamMasuk: string;
    jamPulang: string;
    catatanSingkat: string;
    fotoKedaluwarsa?: boolean;
}

export interface TrenKehadiranBulanan {
    bulan: string; // Jan..Dec
    indeksBulan: number; // 0..11
    jumlahHadir: number;
    detailHarian: {
        hari: number;
        jumlahHadir: number;
    }[];
}

export interface TrenKehadiranMuridBulanan {
    bulan: string;
    indeksBulan: number;
    jumlahHadir: number;
    totalMurid: number;
    persenHadir: number;
}
