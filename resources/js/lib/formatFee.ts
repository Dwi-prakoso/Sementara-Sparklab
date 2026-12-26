import type {
    JenisKegiatanAbsensi,
    RincianKomponenFee,
    StatusInsentif,
    StatusPerhitunganFee,
} from '@/types/absensi';

export function formatNominalFee(
    nilai: number | null | undefined,
    status?: StatusPerhitunganFee,
): string {
    if (status === 'pending') return 'Menunggu check-out';
    if (status === 'missing' || nilai === null || nilai === undefined || Number.isNaN(nilai)) {
        return 'Rincian tidak tersedia';
    }
    if (nilai === 0) return 'Rp 0';
    return `Rp ${nilai.toLocaleString('id-ID')}`;
}

export function formatNominalPadat(
    nilai: number | null | undefined,
    status?: StatusPerhitunganFee,
): string {
    if (status === 'pending') return 'Pending';
    if (status === 'missing' || nilai === null || nilai === undefined || Number.isNaN(nilai)) {
        return 'N/A';
    }
    if (nilai >= 1_000_000) {
        return `${(nilai / 1_000_000).toFixed(2).replace('.', ',')} Jt`;
    }
    if (nilai >= 1_000) {
        return `${Math.round(nilai / 1_000)} Rb`;
    }
    return `Rp ${nilai}`;
}

export function buatUuidUnik(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return `uuid-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

export function hitungDurasiMenit(
    jamMasuk: string | null,
    jamPulang: string | null,
): number {
    if (!jamMasuk || !jamPulang) return 0;
    const [h1, m1] = jamMasuk.replace(':', '.').split('.').map(Number);
    const [h2, m2] = jamPulang.replace(':', '.').split('.').map(Number);
    if ([h1, m1, h2, m2].some((v) => Number.isNaN(v))) return 0;
    return Math.max(0, h2 * 60 + m2 - (h1 * 60 + m1));
}

export function hitungDurasiJam(
    jamMasuk: string | null,
    jamPulang: string | null,
): number {
    const menit = hitungDurasiMenit(jamMasuk, jamPulang);
    return Math.round((menit / 60) * 10) / 10;
}

export function formatLabelDurasi(
    jamMasuk: string | null,
    jamPulang: string | null,
): string {
    if (!jamMasuk || !jamPulang) return 'Belum check-out';
    const menit = hitungDurasiMenit(jamMasuk, jamPulang);
    if (menit === 0) return '0 jam (sesi singkat)';
    const jam = Math.floor(menit / 60);
    const sisaMenit = menit % 60;
    if (jam === 0) return `${sisaMenit} menit`;
    if (sisaMenit === 0) return `${jam} jam`;
    return `${jam}j ${sisaMenit}m`;
}

/**
 * Hitung 3 komponen fee secara konsisten antara Dashboard, Monitoring, Finance, dan Riwayat.
 * - Non-Insentif -> semua komponen Rp 0 (sinkron lintas halaman)
 * - office_only -> feeMengajar = Rp 0 (tidak dianggap kunjungan sekolah)
 */
export function hitungRincianFeeKonsisten(params: {
    jenisKegiatan: JenisKegiatanAbsensi;
    statusInsentif: StatusInsentif;
    durasiJam: number;
    nominalTotal: number | null;
}): RincianKomponenFee | null {
    const { jenisKegiatan, statusInsentif, durasiJam, nominalTotal } = params;
    if (nominalTotal === null) return null;
    if (statusInsentif === 'Non-Insentif' || nominalTotal <= 0) {
        return { mengajar: 0, durasi: 0, transport: 0 };
    }

    const mengajar = jenisKegiatan === 'school_visit' ? Math.min(50000, nominalTotal) : 0;
    const sisaSetelahMengajar = Math.max(0, nominalTotal - mengajar);
    const durasi = Math.min(
        sisaSetelahMengajar,
        Math.max(0, Math.round(durasiJam * 10000)),
    );
    const transport = Math.max(0, nominalTotal - mengajar - durasi);

    return { mengajar, durasi, transport };
}
