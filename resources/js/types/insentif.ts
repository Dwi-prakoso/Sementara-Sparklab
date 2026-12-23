import type { StatusInsentif } from './absensi';

export interface RiwayatInsentif {
    id: string;
    pengajarId: string;
    tanggal: string; // YYYY-MM-DD
    tanggalTampil: string; // DD / MM / YYYY
    sekolahId: string;
    namaSekolah: string;
    kelas: string;
    statusInsentif: StatusInsentif;
    nominal: number;
    jamMasuk: string;
    jamPulang: string;
    catatanSingkat: string;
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
