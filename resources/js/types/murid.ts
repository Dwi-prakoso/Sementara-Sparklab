export type StatusKehadiranMurid = 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';

export interface Murid {
    id: string;
    nis: string;
    nomorAbsen: string;
    nama: string;
    sekolahId: string;
    namaSekolah: string;
    kelas: string;
    kehadiranPersen: number;
}
