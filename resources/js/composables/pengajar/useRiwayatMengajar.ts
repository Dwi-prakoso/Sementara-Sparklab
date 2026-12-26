import { computed, ref } from 'vue';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

export type FilterPilRiwayat = 'semua' | 'Berinsentif' | 'Non-Insentif';

export function useRiwayatMengajar() {
    const { daftarRiwayat, konfigurasiMap, sesiPengajar } = useStoreSparklab();

    const sekarang = new Date();
    const bulanSekarangIso = `${sekarang.getFullYear()}-${String(sekarang.getMonth() + 1).padStart(2, '0')}`;
    const labelBulanIni = new Intl.DateTimeFormat('id-ID', {
        month: 'short',
        year: 'numeric',
    }).format(sekarang);

    const modePeriode = ref<'bulan' | 'rentang'>('bulan');
    const filterBulan = ref(bulanSekarangIso);
    const tanggalMulai = ref('');
    const tanggalSelesai = ref('');
    const pilAktif = ref<FilterPilRiwayat>('semua');
    const tanggalKalenderTerpilih = ref<string | null>(null);
    const tampilKalender = ref(true);

    const riwayatTerfilter = computed(() =>
        daftarRiwayat.value.filter((item) => {
            // Kunci bulan berjalan HANYA saat mode "Bulan Ini" aktif (tidak memblokir Rentang Tanggal lintas bulan)
            const pakaiKunciBulan =
                modePeriode.value === 'bulan' &&
                !tanggalMulai.value &&
                !tanggalSelesai.value &&
                !tanggalKalenderTerpilih.value;

            if (
                pakaiKunciBulan &&
                filterBulan.value &&
                !item.tanggal.startsWith(filterBulan.value)
            ) {
                return false;
            }
            if (tanggalMulai.value && item.tanggal < tanggalMulai.value) {
                return false;
            }
            if (tanggalSelesai.value && item.tanggal > tanggalSelesai.value) {
                return false;
            }
            if (
                tanggalKalenderTerpilih.value &&
                item.tanggal !== tanggalKalenderTerpilih.value
            ) {
                return false;
            }
            if (pilAktif.value !== 'semua' && item.statusInsentif !== pilAktif.value) {
                return false;
            }
            return true;
        }),
    );

    const ringkasanStatistik = computed(() => {
        const list = riwayatTerfilter.value;
        const totalInsentif = list.reduce((acc, item) => acc + (item.nominal ?? 0), 0);
        const jumlahBerinsentif = list.filter(
            (i) => i.statusInsentif === 'Berinsentif',
        ).length;
        const jumlahNonInsentif = list.filter(
            (i) => i.statusInsentif === 'Non-Insentif',
        ).length;

        // Estimasi pending dinamis mengikuti filter aktif & status sesi hari ini
        const estimasiPending =
            pilAktif.value === 'Non-Insentif' || list.length === 0
                ? 0
                : sesiPengajar.value.statusInsentif === 'Berinsentif' &&
                    !sesiPengajar.value.sudahCheckOut
                  ? konfigurasiMap.value.nominalInsentifStandar
                  : 0;

        // Persentase presensi aktual (sesi hadir tuntas dengan jam masuk & pulang terhadap sesi terfilter)
        const jumlahSesiTuntas = list.filter(
            (i) => Boolean(i.jamMasuk && i.jamPulang),
        ).length;
        const persenPresensi =
            list.length === 0
                ? 0
                : Math.round((jumlahSesiTuntas / list.length) * 1000) / 10;

        return {
            totalSesi: list.length,
            totalInsentif,
            estimasiPending,
            persenPresensi,
            jumlahBerinsentif,
            jumlahNonInsentif,
        };
    });

    function pilihTanggalKalender(iso: string): void {
        tanggalKalenderTerpilih.value =
            tanggalKalenderTerpilih.value === iso ? null : iso;
    }

    function resetFilterTanggal(): void {
        tanggalMulai.value = '';
        tanggalSelesai.value = '';
        tanggalKalenderTerpilih.value = null;
        pilAktif.value = 'semua';
    }

    return {
        daftarRiwayat,
        modePeriode,
        filterBulan,
        labelBulanIni,
        tanggalMulai,
        tanggalSelesai,
        pilAktif,
        tanggalKalenderTerpilih,
        tampilKalender,
        riwayatTerfilter,
        ringkasanStatistik,
        pilihTanggalKalender,
        resetFilterTanggal,
    };
}
