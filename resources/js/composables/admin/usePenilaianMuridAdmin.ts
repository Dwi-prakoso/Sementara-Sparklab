import { computed, ref, watch } from 'vue';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

export function usePenilaianMuridAdmin() {
    const { daftarPenilaian, daftarSekolah } = useStoreSparklab();

    const cariMurid = ref('');
    const filterSekolahId = ref('semua');
    const filterKelas = ref('semua');
    const filterTanggal = ref('semua');

    // Cascading filter: daftar kelas otomatis menyesuaikan sekolah yang sedang dipilih
    const daftarKelasTersedia = computed(() => {
        const sumber =
            filterSekolahId.value === 'semua'
                ? daftarPenilaian.value
                : daftarPenilaian.value.filter(
                      (p) => p.sekolahId === filterSekolahId.value,
                  );
        const kelasUnik = new Set(sumber.map((p) => p.kelas));
        return Array.from(kelasUnik).sort();
    });

    // Reset filter kelas jika tidak tersedia di sekolah baru yang dipilih
    watch(filterSekolahId, () => {
        if (
            filterKelas.value !== 'semua' &&
            !daftarKelasTersedia.value.includes(filterKelas.value)
        ) {
            filterKelas.value = 'semua';
        }
    });

    const daftarTanggalTersedia = computed(() => {
        const tanggalUnik = new Set(daftarPenilaian.value.map((p) => p.tanggal));
        return Array.from(tanggalUnik).sort().reverse();
    });

    const daftarPenilaianTerfilter = computed(() => {
        const qLokal = cariMurid.value.trim().toLowerCase();

        return daftarPenilaian.value.filter((item) => {
            const cocokTeks =
                !qLokal ||
                item.namaMurid.toLowerCase().includes(qLokal) ||
                item.namaSekolah.toLowerCase().includes(qLokal) ||
                item.kelas.toLowerCase().includes(qLokal);

            const cocokSekolah =
                filterSekolahId.value === 'semua' ||
                item.sekolahId === filterSekolahId.value;
            const cocokKelas =
                filterKelas.value === 'semua' || item.kelas === filterKelas.value;
            const cocokTanggal =
                filterTanggal.value === 'semua' ||
                item.tanggal === filterTanggal.value;

            return cocokTeks && cocokSekolah && cocokKelas && cocokTanggal;
        });
    });

    function resetFilter(): void {
        cariMurid.value = '';
        filterSekolahId.value = 'semua';
        filterKelas.value = 'semua';
        filterTanggal.value = 'semua';
    }

    return {
        daftarSekolah,
        cariMurid,
        filterSekolahId,
        filterKelas,
        filterTanggal,
        daftarKelasTersedia,
        daftarTanggalTersedia,
        daftarPenilaianTerfilter,
        resetFilter,
    };
}
