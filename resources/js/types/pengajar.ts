export type PeranPengguna = 'admin' | 'pengajar';

export type StatusAktifPengajar = 'Aktif' | 'Cuti' | 'Nonaktif';

export type ModaTransportasi = 'Motor' | 'Publik' | 'Mobil';

export interface Pengajar {
    id: string;
    kodePegawai: string; // contoh: EMP-001
    nama: string;
    email: string;
    telepon: string;
    jabatan: string;
    avatarInisial: string;
    statusAktif: StatusAktifPengajar;
    presensiBulanIni: number;
    targetHariBulanIni: number;
    sekolahUtamaId: string;
    ratingRataRata: number; // skala 1 - 5
}

export interface Sekolah {
    id: string;
    nama: string;
    alamat: string;
    kelasTersedia: string[];
    materiAjar: string;
    modulAktif: string;
    koordinat: {
        latitude: number;
        longitude: number;
    };
}
