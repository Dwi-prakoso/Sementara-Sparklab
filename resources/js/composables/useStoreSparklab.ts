import { ref } from 'vue';
import {
    daftarAbsensiAwal,
    daftarMuridAwal,
    daftarPengajarAwal,
    daftarPenilaianAwal,
    daftarRiwayatInsentifAwal,
    daftarSekolahAwal,
    konfigurasiMapAwal,
    ringkasanAbsensiDashboardAwal,
    trenKehadiranAwal,
} from '@/data/mock/dataSparklab';
import { hitungDurasiJam, hitungRincianFeeKonsisten } from '@/lib/formatFee';
import type {
    CatatanAbsensiPengajar,
    RiwayatKoreksiAbsensi,
    SesiAktifPengajar,
} from '@/types/absensi';
import type {
    RiwayatInsentif,
    TrenKehadiranBulanan,
    TrenKehadiranMuridBulanan,
} from '@/types/insentif';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';
import type { MasterKelas, Murid } from '@/types/murid';
import type { Pengajar, Sekolah } from '@/types/pengajar';
import type { PenilaianMurid } from '@/types/penilaian';

const konfigurasiMap = ref<KonfigurasiMap>({ ...konfigurasiMapAwal });
const daftarSekolah = ref<Sekolah[]>(daftarSekolahAwal.map((s) => ({ ...s, kelasTersedia: [...s.kelasTersedia] })));
const daftarPengajar = ref<Pengajar[]>(daftarPengajarAwal.map((p) => ({ ...p })));
const daftarMurid = ref<Murid[]>(daftarMuridAwal.map((m) => ({ ...m, aktif: m.aktif ?? true })));

const daftarKelas = ref<MasterKelas[]>(
    daftarSekolahAwal.flatMap((sek) =>
        sek.kelasTersedia.map((namaKelas, idx) => ({
            id: `kls-${sek.id}-${idx + 1}`,
            sekolahId: sek.id,
            namaSekolah: sek.nama,
            namaKelas,
            aktif: true,
        })),
    ),
);

// Lengkapi mock absensi agar mencakup variasi calculated, pending, office_only, foto kedaluwarsa & audit log
const daftarAbsensi = ref<CatatanAbsensiPengajar[]>(
    daftarAbsensiAwal.map((a, idx) => {
        const jenisKegiatan = idx === 3 ? 'office_only' : 'school_visit';
        const sudahPulang = Boolean(a.jamPulang);
        const durasi = hitungDurasiJam(a.jamMasuk, a.jamPulang);
        const statusPerhitunganFee = !sudahPulang ? 'pending' : 'calculated';
        const nominalInsentif = !sudahPulang ? null : a.nominalInsentif;
        const rincianFee = hitungRincianFeeKonsisten({
            jenisKegiatan,
            statusInsentif: a.statusInsentif,
            durasiJam: durasi,
            nominalTotal: nominalInsentif,
        });

        const riwayatKoreksi: RiwayatKoreksiAbsensi[] =
            idx === 0
                ? [
                      {
                          id: 'kor-init-1',
                          namaAdmin: 'Admin SparkLab',
                          waktuKoreksi: '16 Des 2026, 12:15 WIB',
                          alasan: 'Penyesuaian jam pulang karena kendala jaringan di sekolah.',
                          jamMasukSebelum: a.jamMasuk,
                          jamPulangSebelum: '11.00',
                          jamMasukSesudah: a.jamMasuk ?? '08.00',
                          jamPulangSesudah: a.jamPulang ?? '11.30',
                          feeSebelum: 165000,
                          feeSesudah: nominalInsentif,
                      },
                  ]
                : [];

        return {
            ...a,
            namaSekolah:
                jenisKegiatan === 'office_only'
                    ? 'Kantor Pusat SparkLab (Office Only)'
                    : a.namaSekolah,
            jenisKegiatan,
            statusPerhitunganFee,
            nominalInsentif,
            rincianFee,
            koordinat: { ...a.koordinat },
            dokumentasi: {
                ...a.dokumentasi,
                fotoKedaluwarsa: idx === 4,
            },
            riwayatKoreksi,
        };
    }),
);

const daftarPenilaian = ref<PenilaianMurid[]>(
    daftarPenilaianAwal.map((p) => ({
        ...p,
        skor: { ...p.skor },
    })),
);

const daftarRiwayat = ref<RiwayatInsentif[]>(
    daftarRiwayatInsentifAwal.map((r, idx) => {
        const durasi = hitungDurasiJam(r.jamMasuk, r.jamPulang);
        const jenisKegiatan = idx === 4 ? 'office_only' : 'school_visit';
        const rincianFee = hitungRincianFeeKonsisten({
            jenisKegiatan,
            statusInsentif: r.statusInsentif,
            durasiJam: durasi,
            nominalTotal: r.nominal,
        });
        return {
            ...r,
            jenisKegiatan,
            statusPerhitunganFee: 'calculated',
            rincianFee,
            fotoKedaluwarsa: idx >= daftarRiwayatInsentifAwal.length - 1,
        };
    }),
);

const trenKehadiran = ref<TrenKehadiranBulanan[]>(trenKehadiranAwal);

const trenKehadiranMurid = ref<TrenKehadiranMuridBulanan[]>([
    { bulan: 'Jan', indeksBulan: 0, jumlahHadir: 88, totalMurid: 100, persenHadir: 88 },
    { bulan: 'Feb', indeksBulan: 1, jumlahHadir: 92, totalMurid: 100, persenHadir: 92 },
    { bulan: 'Mar', indeksBulan: 2, jumlahHadir: 95, totalMurid: 102, persenHadir: 93 },
    { bulan: 'Apr', indeksBulan: 3, jumlahHadir: 91, totalMurid: 102, persenHadir: 89 },
    { bulan: 'Mei', indeksBulan: 4, jumlahHadir: 98, totalMurid: 104, persenHadir: 94 },
    { bulan: 'Jun', indeksBulan: 5, jumlahHadir: 104, totalMurid: 108, persenHadir: 96 },
    { bulan: 'Jul', indeksBulan: 6, jumlahHadir: 99, totalMurid: 108, persenHadir: 92 },
    { bulan: 'Agu', indeksBulan: 7, jumlahHadir: 103, totalMurid: 110, persenHadir: 94 },
    { bulan: 'Sep', indeksBulan: 8, jumlahHadir: 106, totalMurid: 112, persenHadir: 95 },
    { bulan: 'Okt', indeksBulan: 9, jumlahHadir: 108, totalMurid: 114, persenHadir: 95 },
    { bulan: 'Nov', indeksBulan: 10, jumlahHadir: 111, totalMurid: 115, persenHadir: 97 },
    { bulan: 'Des', indeksBulan: 11, jumlahHadir: 114, totalMurid: 118, persenHadir: 97 },
]);

const ringkasanDashboard = ref({ ...ringkasanAbsensiDashboardAwal });

const KUNCI_FOTO_PROFIL = 'sparklab_foto_profil_pengajar';

const fotoProfilPengajar = ref<string | null>(
    typeof window !== 'undefined'
        ? localStorage.getItem(KUNCI_FOTO_PROFIL)
        : null,
);

const sesiPengajar = ref<SesiAktifPengajar>({
    sudahCheckIn: false,
    sudahDokumentasi: false,
    sudahSimpanPenilaian: false,
    sudahCheckOut: false,
    jenisKegiatan: 'school_visit',
    uuidCheckIn: null,
    uuidCheckOut: null,
    adaAbsensiKemarinTertunda: false,
    sekolahUtamaId: 'sek-1',
    sekolahKeduaId: null,
    modaTransportasi: 'Motor',
    jamMasuk: null,
    jamPulang: null,
    statusGps: 'Menunggu GPS',
    statusInsentif: 'Berinsentif',
    jarakKantorMeter: null,
    koordinatTerkini: null,
    dokumentasi: {
        fotoMasuk: null,
        waktuFotoMasuk: null,
        fotoPulang: null,
        waktuFotoPulang: null,
        fotoKegiatanBelajar: null,
        fotoLokasiSekolah: null,
    },
});

export function formatJamSekarang(): string {
    const sekarang = new Date();
    const jam = String(sekarang.getHours()).padStart(2, '0');
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    return `${jam}.${menit}`;
}

export function useStoreSparklab() {
    function simpanKonfigurasiMap(baru: KonfigurasiMap): void {
        konfigurasiMap.value = { ...baru };
    }

    function simpanFotoProfilPengajar(dataUrl: string): void {
        fotoProfilPengajar.value = dataUrl;
        if (typeof window !== 'undefined') {
            try {
                localStorage.setItem(KUNCI_FOTO_PROFIL, dataUrl);
            } catch {
                // Abaikan jika kuota localStorage penuh
            }
        }
    }

    function catatKoreksiJamAbsensi(params: {
        absensiId: string;
        jamMasukBaru: string;
        jamPulangBaru: string;
        alasan: string;
        namaAdmin: string;
    }): boolean {
        const target = daftarAbsensi.value.find((a) => a.id === params.absensiId);
        if (!target) return false;

        const jamMasukLama = target.jamMasuk;
        const jamPulangLama = target.jamPulang;
        const feeLama = target.nominalInsentif;

        target.jamMasuk = params.jamMasukBaru.replace(':', '.');
        target.jamPulang = params.jamPulangBaru.replace(':', '.');
        target.dokumentasi.waktuFotoMasuk = target.jamMasuk;
        target.dokumentasi.waktuFotoPulang = target.jamPulang;

        // Recalculate fee otomatis sesuai kebijakan (tidak edit manual)
        const durasi = hitungDurasiJam(target.jamMasuk, target.jamPulang);
        const nominalBaru =
            target.statusInsentif === 'Berinsentif'
                ? konfigurasiMap.value.nominalInsentifStandar
                : 0;
        target.nominalInsentif = nominalBaru;
        target.statusPerhitunganFee = 'calculated';
        target.rincianFee = hitungRincianFeeKonsisten({
            jenisKegiatan: target.jenisKegiatan ?? 'school_visit',
            statusInsentif: target.statusInsentif,
            durasiJam: durasi,
            nominalTotal: nominalBaru,
        });

        const waktuSekarang = new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date());

        if (!target.riwayatKoreksi) target.riwayatKoreksi = [];
        target.riwayatKoreksi.unshift({
            id: `kor-${Date.now()}`,
            namaAdmin: params.namaAdmin,
            waktuKoreksi: `${waktuSekarang} WIB`,
            alasan: params.alasan.trim(),
            jamMasukSebelum: jamMasukLama,
            jamPulangSebelum: jamPulangLama,
            jamMasukSesudah: target.jamMasuk,
            jamPulangSesudah: target.jamPulang,
            feeSebelum: feeLama,
            feeSesudah: nominalBaru,
        });

        // Jika koreksi menutup absensi pengajar aktif, buka kunci Status Ke-4
        if (target.pengajarId === 'pgj-1' && sesiPengajar.value.adaAbsensiKemarinTertunda) {
            sesiPengajar.value.adaAbsensiKemarinTertunda = false;
        }

        return true;
    }

    return {
        konfigurasiMap,
        daftarSekolah,
        daftarKelas,
        daftarPengajar,
        daftarMurid,
        daftarAbsensi,
        daftarPenilaian,
        daftarRiwayat,
        trenKehadiran,
        trenKehadiranMurid,
        ringkasanDashboard,
        sesiPengajar,
        fotoProfilPengajar,
        simpanKonfigurasiMap,
        simpanFotoProfilPengajar,
        catatKoreksiJamAbsensi,
    };
}
