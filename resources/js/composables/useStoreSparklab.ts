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
import type { CatatanAbsensiPengajar, SesiAktifPengajar } from '@/types/absensi';
import type { RiwayatInsentif, TrenKehadiranBulanan } from '@/types/insentif';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';
import type { Murid } from '@/types/murid';
import type { Pengajar, Sekolah } from '@/types/pengajar';
import type { PenilaianMurid } from '@/types/penilaian';

const konfigurasiMap = ref<KonfigurasiMap>({ ...konfigurasiMapAwal });
const daftarSekolah = ref<Sekolah[]>(daftarSekolahAwal.map((s) => ({ ...s })));
const daftarPengajar = ref<Pengajar[]>(daftarPengajarAwal.map((p) => ({ ...p })));
const daftarMurid = ref<Murid[]>(daftarMuridAwal.map((m) => ({ ...m })));
const daftarAbsensi = ref<CatatanAbsensiPengajar[]>(
    daftarAbsensiAwal.map((a) => ({
        ...a,
        koordinat: { ...a.koordinat },
        dokumentasi: { ...a.dokumentasi },
    })),
);
const daftarPenilaian = ref<PenilaianMurid[]>(
    daftarPenilaianAwal.map((p) => ({
        ...p,
        skor: { ...p.skor },
    })),
);
const daftarRiwayat = ref<RiwayatInsentif[]>(
    daftarRiwayatInsentifAwal.map((r) => ({ ...r })),
);
const trenKehadiran = ref<TrenKehadiranBulanan[]>(trenKehadiranAwal);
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

    return {
        konfigurasiMap,
        daftarSekolah,
        daftarPengajar,
        daftarMurid,
        daftarAbsensi,
        daftarPenilaian,
        daftarRiwayat,
        trenKehadiran,
        ringkasanDashboard,
        sesiPengajar,
        fotoProfilPengajar,
        simpanKonfigurasiMap,
        simpanFotoProfilPengajar,
    };
}
