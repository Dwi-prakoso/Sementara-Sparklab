import type { StatusKehadiranMurid } from './murid';

export interface SkorKriteriaMurid {
    pemahamanMateri: number; // 1 - 3
    kemandirian: number; // 1 - 3
    sikap: number; // 1 - 3
}

export interface PenilaianMurid {
    id: string;
    muridId: string;
    namaMurid: string;
    nis: string;
    nomorAbsen: string;
    sekolahId: string;
    namaSekolah: string;
    kelas: string;
    tanggal: string; // YYYY-MM-DD
    pengajarId: string;
    statusKehadiran: StatusKehadiranMurid;
    kehadiranPersen: number;
    skor: SkorKriteriaMurid;
    catatan: string;
    sudahDinilai: boolean;
}
