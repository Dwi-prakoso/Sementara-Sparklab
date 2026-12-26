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
    aktif?: boolean;
}

export interface MasterKelas {
    id: string;
    sekolahId: string;
    namaSekolah: string;
    namaKelas: string;
    aktif: boolean;
}
