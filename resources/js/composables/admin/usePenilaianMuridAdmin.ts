import { computed, reactive, ref, watch } from 'vue';
import { toast } from 'vue-sonner';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import type { MasterKelas, Murid } from '@/types/murid';

export function usePenilaianMuridAdmin() {
    const {
        daftarPenilaian,
        daftarSekolah,
        daftarMurid,
        daftarKelas,
    } = useStoreSparklab();

    const tabHalaman = ref<'penilaian' | 'murid' | 'kelas'>('penilaian');

    // Tab 1: Monitoring Penilaian
    const cariMurid = ref('');
    const filterSekolahId = ref('semua');
    const filterKelas = ref('semua');
    const filterTanggal = ref('semua');

    // Tab 2: Kelola Murid
    const cariMasterMurid = ref('');
    const filterStatusMurid = ref<'semua' | 'aktif' | 'nonaktif'>('semua');
    const modalMuridTerbuka = ref(false);
    const editMuridId = ref<string | null>(null);
    const formMurid = reactive({
        nis: '',
        nomorAbsen: '',
        nama: '',
        sekolahId: daftarSekolah.value[0]?.id ?? 'sek-1',
        kelas: 'Kelas A',
    });

    // Tab 3: Kelola Kelas
    const filterSekolahKelas = ref('semua');
    const modalKelasTerbuka = ref(false);
    const editKelasId = ref<string | null>(null);
    const formKelas = reactive({
        sekolahId: daftarSekolah.value[0]?.id ?? 'sek-1',
        namaKelas: '',
    });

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

    const masterMuridTerfilter = computed(() => {
        const q = cariMasterMurid.value.trim().toLowerCase();
        return daftarMurid.value.filter((m) => {
            const cocokTeks =
                !q ||
                m.nama.toLowerCase().includes(q) ||
                m.nis.toLowerCase().includes(q) ||
                m.namaSekolah.toLowerCase().includes(q) ||
                m.kelas.toLowerCase().includes(q);
            const aktif = m.aktif !== false;
            const cocokStatus =
                filterStatusMurid.value === 'semua' ||
                (filterStatusMurid.value === 'aktif' ? aktif : !aktif);
            return cocokTeks && cocokStatus;
        });
    });

    const masterKelasTerfilter = computed(() =>
        daftarKelas.value.filter(
            (k) =>
                filterSekolahKelas.value === 'semua' ||
                k.sekolahId === filterSekolahKelas.value,
        ),
    );

    const opsiKelasUntukFormMurid = computed(() => {
        const kelasSekolah = daftarKelas.value
            .filter((k) => k.sekolahId === formMurid.sekolahId && k.aktif)
            .map((k) => k.namaKelas);
        return kelasSekolah.length > 0 ? kelasSekolah : ['Kelas A'];
    });

    watch(
        () => formMurid.sekolahId,
        () => {
            if (!opsiKelasUntukFormMurid.value.includes(formMurid.kelas)) {
                formMurid.kelas = opsiKelasUntukFormMurid.value[0] ?? 'Kelas A';
            }
        },
    );

    function bukaModalTambahMurid(): void {
        editMuridId.value = null;
        formMurid.nis = `2026${String(daftarMurid.value.length + 101)}`;
        formMurid.nomorAbsen = String(daftarMurid.value.length + 1).padStart(2, '0');
        formMurid.nama = '';
        formMurid.sekolahId = daftarSekolah.value[0]?.id ?? 'sek-1';
        formMurid.kelas = opsiKelasUntukFormMurid.value[0] ?? 'Kelas A';
        modalMuridTerbuka.value = true;
    }

    function bukaModalEditMurid(murid: Murid): void {
        editMuridId.value = murid.id;
        formMurid.nis = murid.nis;
        formMurid.nomorAbsen = murid.nomorAbsen;
        formMurid.nama = murid.nama;
        formMurid.sekolahId = murid.sekolahId;
        formMurid.kelas = murid.kelas;
        modalMuridTerbuka.value = true;
    }

    function simpanMurid(): void {
        if (!formMurid.nama.trim() || !formMurid.nis.trim()) {
            toast.warning('Nama murid dan NIS wajib diisi.');
            return;
        }
        const sekolah = daftarSekolah.value.find((s) => s.id === formMurid.sekolahId);
        const namaSekolah = sekolah?.nama ?? 'SD Labschool Cibubur';

        if (editMuridId.value) {
            const target = daftarMurid.value.find((m) => m.id === editMuridId.value);
            if (target) {
                target.nis = formMurid.nis.trim();
                target.nomorAbsen = formMurid.nomorAbsen.trim() || target.nomorAbsen;
                target.nama = formMurid.nama.trim();
                target.sekolahId = formMurid.sekolahId;
                target.namaSekolah = namaSekolah;
                target.kelas = formMurid.kelas;
                toast.success(`Data murid ${target.nama} berhasil diperbarui.`);
            }
        } else {
            daftarMurid.value.unshift({
                id: `mrd-${Date.now()}`,
                nis: formMurid.nis.trim(),
                nomorAbsen: formMurid.nomorAbsen.trim() || '01',
                nama: formMurid.nama.trim(),
                sekolahId: formMurid.sekolahId,
                namaSekolah,
                kelas: formMurid.kelas,
                kehadiranPersen: 100,
                aktif: true,
            });
            toast.success(`Murid "${formMurid.nama.trim()}" berhasil ditambahkan.`);
        }
        modalMuridTerbuka.value = false;
    }

    function toggleStatusMurid(murid: Murid): void {
        murid.aktif = murid.aktif === false;
        toast.info(
            `Murid ${murid.nama} kini ${murid.aktif ? 'Aktif' : 'Nonaktif'} (riwayat penilaian tetap tersimpan).`,
        );
    }

    function bukaModalTambahKelas(): void {
        editKelasId.value = null;
        formKelas.sekolahId = daftarSekolah.value[0]?.id ?? 'sek-1';
        formKelas.namaKelas = '';
        modalKelasTerbuka.value = true;
    }

    function bukaModalEditKelas(kelas: MasterKelas): void {
        editKelasId.value = kelas.id;
        formKelas.sekolahId = kelas.sekolahId;
        formKelas.namaKelas = kelas.namaKelas;
        modalKelasTerbuka.value = true;
    }

    function simpanKelas(): void {
        if (!formKelas.namaKelas.trim()) {
            toast.warning('Nama kelas wajib diisi.');
            return;
        }
        const sekolah = daftarSekolah.value.find((s) => s.id === formKelas.sekolahId);
        const namaSekolah = sekolah?.nama ?? 'SD Labschool Cibubur';

        if (editKelasId.value) {
            const target = daftarKelas.value.find((k) => k.id === editKelasId.value);
            if (target) {
                target.sekolahId = formKelas.sekolahId;
                target.namaSekolah = namaSekolah;
                target.namaKelas = formKelas.namaKelas.trim();
                toast.success(`Kelas "${target.namaKelas}" berhasil diperbarui.`);
            }
        } else {
            daftarKelas.value.unshift({
                id: `kls-${Date.now()}`,
                sekolahId: formKelas.sekolahId,
                namaSekolah,
                namaKelas: formKelas.namaKelas.trim(),
                aktif: true,
            });
            toast.success(`Kelas "${formKelas.namaKelas.trim()}" berhasil ditambahkan.`);
        }
        modalKelasTerbuka.value = false;
    }

    function toggleStatusKelas(kelas: MasterKelas): void {
        kelas.aktif = !kelas.aktif;
        toast.info(`Kelas ${kelas.namaKelas} kini ${kelas.aktif ? 'Aktif' : 'Nonaktif'}.`);
    }

    function resetFilter(): void {
        cariMurid.value = '';
        filterSekolahId.value = 'semua';
        filterKelas.value = 'semua';
        filterTanggal.value = 'semua';
    }

    return {
        daftarSekolah,
        tabHalaman,
        cariMurid,
        filterSekolahId,
        filterKelas,
        filterTanggal,
        daftarKelasTersedia,
        daftarTanggalTersedia,
        daftarPenilaianTerfilter,
        cariMasterMurid,
        filterStatusMurid,
        masterMuridTerfilter,
        modalMuridTerbuka,
        editMuridId,
        formMurid,
        opsiKelasUntukFormMurid,
        filterSekolahKelas,
        masterKelasTerfilter,
        modalKelasTerbuka,
        editKelasId,
        formKelas,
        bukaModalTambahMurid,
        bukaModalEditMurid,
        simpanMurid,
        toggleStatusMurid,
        bukaModalTambahKelas,
        bukaModalEditKelas,
        simpanKelas,
        toggleStatusKelas,
        resetFilter,
    };
}
