import { computed, ref } from 'vue';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

export type ModeWidgetDashboard = 'normal' | 'peta' | 'tren' | 'karyawan';

export function useDashboardAdmin() {
    const {
        konfigurasiMap,
        daftarPengajar,
        daftarAbsensi,
        trenKehadiran,
        trenKehadiranMurid,
        ringkasanDashboard,
    } = useStoreSparklab();
    const { navigasiKe } = useNavigasiSparklab();

    const modeAktif = ref<ModeWidgetDashboard>('normal');

    const jumlahPresensiValid = computed(
        () =>
            daftarAbsensi.value.filter((a) => a.statusGps === 'Dalam Radius')
                .length,
    );

    const totalInsentifHariIni = computed(() =>
        daftarAbsensi.value.reduce((acc, a) => acc + (a.nominalInsentif ?? 0), 0),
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

    function bukaMonitoringPengajar(): void {
        navigasiKe('/admin/pengajar');
    }

    return {
        konfigurasiMap,
        daftarPengajar,
        daftarAbsensi,
        trenKehadiran,
        trenKehadiranMurid,
        ringkasanDashboard: ringkasanKonsisten,
        modeAktif,
        jumlahPresensiValid,
        totalInsentifHariIni,
        aktivitasTerbaru,
        toggleMode,
        bukaMonitoringPengajar,
    };
}
