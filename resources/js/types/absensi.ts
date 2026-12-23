import type { ModaTransportasi } from './pengajar';

export type StatusKehadiranPengajar = 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';

export type StatusGps = 'Dalam Radius' | 'Di Luar Radius' | 'Menunggu GPS' | 'Izin Ditolak';

export type StatusInsentif = 'Berinsentif' | 'Non-Insentif';

export interface KoordinatGps {
    latitude: number;
    longitude: number;
    akurasiMeter?: number;
    labelAlamat?: string;
}

export interface DokumentasiFotoAbsensi {
    fotoMasuk: string | null;
    waktuFotoMasuk: string | null;
    fotoPulang: string | null;
    waktuFotoPulang: string | null;
    fotoKegiatanBelajar: string | null;
    fotoLokasiSekolah: string | null;
}

export interface CatatanAbsensiPengajar {
    id: string;
    pengajarId: string;
    kodePegawai: string;
    namaPengajar: string;
    sekolahId: string;
    namaSekolah: string;
    sekolahKeduaId?: string | null;
    namaSekolahKedua?: string | null;
    kelas: string;
    tanggal: string; // YYYY-MM-DD
    jamMasuk: string | null; // contoh: "08.15"
    jamPulang: string | null; // contoh: "11.30"
    statusKehadiran: StatusKehadiranPengajar;
    statusGps: StatusGps;
    jarakKantorMeter: number;
    statusInsentif: StatusInsentif;
    nominalInsentif: number;
    modaTransportasi: ModaTransportasi;
    koordinat: KoordinatGps;
    jumlahMuridDinilai: number;
    dokumentasi: DokumentasiFotoAbsensi;
}

export interface SesiAktifPengajar {
    sudahCheckIn: boolean;
    sudahDokumentasi: boolean;
    sudahSimpanPenilaian: boolean;
    sudahCheckOut: boolean;
    sekolahUtamaId: string;
    sekolahKeduaId: string | null;
    modaTransportasi: ModaTransportasi;
    jamMasuk: string | null;
    jamPulang: string | null;
    statusGps: StatusGps;
    statusInsentif: StatusInsentif;
    jarakKantorMeter: number | null;
    koordinatTerkini: KoordinatGps | null;
    dokumentasi: DokumentasiFotoAbsensi;
}
