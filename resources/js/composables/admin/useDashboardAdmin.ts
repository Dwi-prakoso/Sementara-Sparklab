import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';

export type ModeWidgetDashboard = 'normal' | 'peta' | 'tren' | 'karyawan';

export function useDashboardAdmin() {
    const {
        konfigurasiMap,
        daftarPengajar,
        daftarAbsensi,
        trenKehadiran,
        ringkasanDashboard,
        simpanKonfigurasiMap,
    } = useStoreSparklab();
    const { navigasiKe } = useNavigasiSparklab();

    const modeAktif = ref<ModeWidgetDashboard>('normal');
    const modalKonfigurasiTerbuka = ref(false);

    const jumlahPresensiValid = computed(
        () =>
            daftarAbsensi.value.filter((a) => a.statusGps === 'Dalam Radius')
                .length,
    );

    const totalInsentifHariIni = computed(() =>
        daftarAbsensi.value.reduce((acc, a) => acc + a.nominalInsentif, 0),
    );

    const ringkasanKonsisten = computed(() => {
        const totalPengajar = daftarPengajar.value.length;
        const hadir = Math.min(totalPengajar, daftarAbsensi.value.length);
        const sisa = Math.max(0, totalPengajar - hadir);
        return {
            ...ringkasanDashboard.value,
            totalPengajar,
            hadir,
            izin: sisa > 0 ? 1 : 0,
            sakit: sisa > 1 ? 1 : 0,
            alpha: Math.max(0, sisa - 2),
        };
    });

    const aktivitasTerbaru = computed(() => daftarAbsensi.value.slice(0, 4));

    function toggleMode(target: ModeWidgetDashboard): void {
        modeAktif.value = modeAktif.value === target ? 'normal' : target;
    }

    function bukaKonfigurasiMap(): void {
        modalKonfigurasiTerbuka.value = true;
    }

    function tutupKonfigurasiMap(): void {
        modalKonfigurasiTerbuka.value = false;
    }

    function perbaruiKonfigurasiMap(dataBaru: KonfigurasiMap): void {
        simpanKonfigurasiMap(dataBaru);

        // Sinkronisasi reaktif status radius & nominal insentif pada daftar absensi hari ini
        for (const item of daftarAbsensi.value) {
            const dalamRadius = item.jarakKantorMeter <= dataBaru.radiusInsentifMeter;
            item.statusGps = dalamRadius ? 'Dalam Radius' : 'Di Luar Radius';
            item.statusInsentif = dalamRadius ? 'Berinsentif' : 'Non-Insentif';
            item.nominalInsentif = dalamRadius ? dataBaru.nominalInsentifStandar : 0;
        }

        modalKonfigurasiTerbuka.value = false;
        toast.success(
            `Konfigurasi diperbarui: radius ${dataBaru.radiusInsentifMeter} m & insentif Rp ${dataBaru.nominalInsentifStandar.toLocaleString('id-ID')}.`,
        );
    }

    function bukaMonitoringPengajar(): void {
        navigasiKe('/admin/pengajar');
    }

    return {
        konfigurasiMap,
        daftarPengajar,
        daftarAbsensi,
        trenKehadiran,
        ringkasanDashboard: ringkasanKonsisten,
        modeAktif,
        modalKonfigurasiTerbuka,
        jumlahPresensiValid,
        totalInsentifHariIni,
        aktivitasTerbaru,
        toggleMode,
        bukaKonfigurasiMap,
        tutupKonfigurasiMap,
        perbaruiKonfigurasiMap,
        bukaMonitoringPengajar,
    };
}
