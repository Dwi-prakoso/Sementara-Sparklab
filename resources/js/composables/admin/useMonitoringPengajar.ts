import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import type { CatatanAbsensiPengajar } from '@/types/absensi';

export type FilterGpsAdmin = 'semua' | 'Dalam Radius' | 'Di Luar Radius';
export type FilterInsentifAdmin = 'semua' | 'Berinsentif' | 'Non-Insentif';
export type UrutanNominalAdmin = 'terbaru' | 'tertinggi' | 'terendah';

export function useMonitoringPengajar() {
    const { daftarAbsensi, konfigurasiMap } = useStoreSparklab();

    const cariLokal = ref('');
    const filterGps = ref<FilterGpsAdmin>('semua');
    const filterInsentif = ref<FilterInsentifAdmin>('semua');
    const urutanNominal = ref<UrutanNominalAdmin>('terbaru');

    const modalLokasiTerbuka = ref(false);
    const absensiFokusPeta = ref<CatatanAbsensiPengajar | null>(null);

    const daftarAbsensiTerfilter = computed(() => {
        const qLokal = cariLokal.value.trim().toLowerCase();

        const hasil = daftarAbsensi.value.filter((item) => {
            const cocokKataKunci =
                !qLokal ||
                item.namaPengajar.toLowerCase().includes(qLokal) ||
                item.kodePegawai.toLowerCase().includes(qLokal) ||
                item.namaSekolah.toLowerCase().includes(qLokal) ||
                item.kelas.toLowerCase().includes(qLokal);

            const cocokGps =
                filterGps.value === 'semua' || item.statusGps === filterGps.value;
            const cocokInsentif =
                filterInsentif.value === 'semua' ||
                item.statusInsentif === filterInsentif.value;

            return cocokKataKunci && cocokGps && cocokInsentif;
        });

        if (urutanNominal.value === 'tertinggi') {
            return [...hasil].sort((a, b) => b.nominalInsentif - a.nominalInsentif);
        }
        if (urutanNominal.value === 'terendah') {
            return [...hasil].sort((a, b) => a.nominalInsentif - b.nominalInsentif);
        }
        return hasil;
    });

    function bukaModalLokasi(absensi: CatatanAbsensiPengajar): void {
        absensiFokusPeta.value = absensi;
        modalLokasiTerbuka.value = true;
    }

    function tutupModalLokasi(): void {
        modalLokasiTerbuka.value = false;
    }

    function resetFilter(): void {
        cariLokal.value = '';
        filterGps.value = 'semua';
        filterInsentif.value = 'semua';
        urutanNominal.value = 'terbaru';
    }

    function unduhBackupCsv(): void {
        const list = daftarAbsensiTerfilter.value;
        if (list.length === 0) {
            toast.warning('Tidak ada data presensi pada filter aktif untuk diekspor.');
            return;
        }

        const header = [
            'Kode Pegawai',
            'Nama Pengajar',
            'Tanggal',
            'Sekolah',
            'Kelas',
            'Jam Masuk',
            'Jam Pulang',
            'Status GPS',
            'Jarak Kantor (m)',
            'Status Insentif',
            'Nominal Insentif (Rp)',
            'Murid Dinilai',
        ];
        const baris = list.map((item) => [
            item.kodePegawai,
            `"${item.namaPengajar.replace(/"/g, '""')}"`,
            item.tanggal,
            `"${item.namaSekolah.replace(/"/g, '""')}"`,
            `"${item.kelas.replace(/"/g, '""')}"`,
            item.jamMasuk ?? '-',
            item.jamPulang ?? '-',
            item.statusGps,
            String(item.jarakKantorMeter),
            item.statusInsentif,
            String(item.nominalInsentif),
            String(item.jumlahMuridDinilai),
        ]);

        const kontenCsv = [header.join(','), ...baris.map((b) => b.join(','))].join(
            '\n',
        );
        const sekarang = new Date();
        const tanggalFile = `${sekarang.getFullYear()}-${String(sekarang.getMonth() + 1).padStart(2, '0')}-${String(sekarang.getDate()).padStart(2, '0')}`;
        const blob = new Blob([kontenCsv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const tautan = document.createElement('a');
        tautan.href = url;
        tautan.download = `backup-absensi-pengajar-sparklab-${tanggalFile}.csv`;
        tautan.click();
        URL.revokeObjectURL(url);
        toast.success(`Backup CSV (${list.length} data absensi) berhasil diunduh.`);
    }

    return {
        konfigurasiMap,
        daftarAbsensi,
        cariLokal,
        filterGps,
        filterInsentif,
        urutanNominal,
        daftarAbsensiTerfilter,
        modalLokasiTerbuka,
        absensiFokusPeta,
        bukaModalLokasi,
        tutupModalLokasi,
        resetFilter,
        unduhBackupCsv,
    };
}
