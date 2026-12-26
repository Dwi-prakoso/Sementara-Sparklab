import type { ModaTransportasi } from './pengajar';

export type StatusKehadiranPengajar = 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';

export type StatusGps = 'Dalam Radius' | 'Di Luar Radius' | 'Menunggu GPS' | 'Izin Ditolak';

export type StatusInsentif = 'Berinsentif' | 'Non-Insentif';

export type JenisKegiatanAbsensi = 'school_visit' | 'office_only';

export type StatusPerhitunganFee = 'calculated' | 'pending' | 'missing';

export interface RincianKomponenFee {
    mengajar: number;
    durasi: number;
    transport: number;
}

export interface RiwayatKoreksiAbsensi {
    id: string;
    namaAdmin: string;
    waktuKoreksi: string;
    alasan: string;
    jamMasukSebelum: string | null;
    jamPulangSebelum: string | null;
    jamMasukSesudah: string;
    jamPulangSesudah: string;
    feeSebelum: number | null;
    feeSesudah: number | null;
}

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
    fotoKedaluwarsa?: boolean;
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
    jenisKegiatan?: JenisKegiatanAbsensi;
    statusKehadiran: StatusKehadiranPengajar;
    statusGps: StatusGps;
    jarakKantorMeter: number;
    statusInsentif: StatusInsentif;
    nominalInsentif: number | null;
    statusPerhitunganFee?: StatusPerhitunganFee;
    rincianFee?: RincianKomponenFee | null;
    modaTransportasi: ModaTransportasi;
    koordinat: KoordinatGps;
    jumlahMuridDinilai: number;
    dokumentasi: DokumentasiFotoAbsensi;
    riwayatKoreksi?: RiwayatKoreksiAbsensi[];
}

export interface SesiAktifPengajar {
    sudahCheckIn: boolean;
    sudahDokumentasi: boolean;
    sudahSimpanPenilaian: boolean;
    sudahCheckOut: boolean;
    jenisKegiatan: JenisKegiatanAbsensi;
    uuidCheckIn: string | null;
    uuidCheckOut: string | null;
    adaAbsensiKemarinTertunda: boolean;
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
