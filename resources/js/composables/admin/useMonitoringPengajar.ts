import { computed, reactive, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import { formatNominalFee } from '@/lib/formatFee';
import type { CatatanAbsensiPengajar } from '@/types/absensi';
import type { Pengajar, StatusAktifPengajar } from '@/types/pengajar';

export type FilterGpsAdmin = 'semua' | 'Dalam Radius' | 'Di Luar Radius';
export type FilterInsentifAdmin = 'semua' | 'Berinsentif' | 'Non-Insentif';
export type UrutanNominalAdmin = 'terbaru' | 'tertinggi' | 'terendah';

export function useMonitoringPengajar() {
    const {
        daftarAbsensi,
        daftarPengajar,
        daftarSekolah,
        konfigurasiMap,
        catatKoreksiJamAbsensi,
    } = useStoreSparklab();
    const { penggunaAktif } = useNavigasiSparklab();

    const tabHalaman = ref<'monitoring' | 'kelola'>('monitoring');

    // Filter Monitoring Absensi
    const cariLokal = ref('');
    const filterGps = ref<FilterGpsAdmin>('semua');
    const filterInsentif = ref<FilterInsentifAdmin>('semua');
    const urutanNominal = ref<UrutanNominalAdmin>('terbaru');

    const modalLokasiTerbuka = ref(false);
    const absensiFokusPeta = ref<CatatanAbsensiPengajar | null>(null);

    // Modal Koreksi Jam Absensi
    const modalKoreksiTerbuka = ref(false);
    const absensiDikoreksi = ref<CatatanAbsensiPengajar | null>(null);
    const formKoreksi = reactive({
        jamMasuk: '08:00',
        jamPulang: '11:30',
        alasan: '',
    });

    // Kelola Pengajar (CRUD + Reset Password + Aktif/Nonaktif)
    const cariPegawai = ref('');
    const filterStatusPegawai = ref<'semua' | 'Aktif' | 'Nonaktif'>('semua');
    const modalPegawaiTerbuka = ref(false);
    const modeEditPegawaiId = ref<string | null>(null);
    const formPegawai = reactive({
        kodePegawai: '',
        nama: '',
        email: '',
        telepon: '',
        jabatan: 'Pengajar Robotika',
        statusAktif: 'Aktif' as StatusAktifPengajar,
        passwordOpsional: '',
    });

    const modalResetSandiTerbuka = ref(false);
    const pegawaiResetSandi = ref<Pengajar | null>(null);
    const formResetSandi = reactive({
        password: '',
        passwordConfirmation: '',
    });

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
            return [...hasil].sort(
                (a, b) => (b.nominalInsentif ?? -1) - (a.nominalInsentif ?? -1),
            );
        }
        if (urutanNominal.value === 'terendah') {
            return [...hasil].sort(
                (a, b) => (a.nominalInsentif ?? -1) - (b.nominalInsentif ?? -1),
            );
        }
        return hasil;
    });

    const pegawaiTerfilter = computed(() => {
        const q = cariPegawai.value.trim().toLowerCase();
        return daftarPengajar.value.filter((p) => {
            const cocokTeks =
                !q ||
                p.nama.toLowerCase().includes(q) ||
                p.email.toLowerCase().includes(q) ||
                p.kodePegawai.toLowerCase().includes(q);
            const cocokStatus =
                filterStatusPegawai.value === 'semua' ||
                (filterStatusPegawai.value === 'Aktif'
                    ? p.statusAktif !== 'Nonaktif'
                    : p.statusAktif === 'Nonaktif');
            return cocokTeks && cocokStatus;
        });
    });

    function bukaModalLokasi(absensi: CatatanAbsensiPengajar): void {
        absensiFokusPeta.value = absensi;
        modalLokasiTerbuka.value = true;
    }

    function tutupModalLokasi(): void {
        modalLokasiTerbuka.value = false;
    }

    function bukaModalKoreksi(absensi: CatatanAbsensiPengajar): void {
        absensiDikoreksi.value = absensi;
        formKoreksi.jamMasuk = (absensi.jamMasuk ?? '08.00').replace('.', ':');
        formKoreksi.jamPulang = (absensi.jamPulang ?? '11.30').replace('.', ':');
        formKoreksi.alasan = '';
        modalKoreksiTerbuka.value = true;
    }

    function simpanKoreksiJam(): void {
        if (!absensiDikoreksi.value) return;
        if (!formKoreksi.alasan.trim()) {
            toast.warning('Alasan koreksi wajib diisi.');
            return;
        }
        if (!formKoreksi.jamMasuk || !formKoreksi.jamPulang) {
            toast.warning('Jam masuk dan jam pulang wajib diisi.');
            return;
        }
        if (formKoreksi.jamPulang < formKoreksi.jamMasuk) {
            toast.error('Jam pulang tidak boleh lebih awal dari jam masuk.');
            return;
        }

        // Validasi tidak boleh waktu masa depan jika tanggal absensi = hari ini
        const sekarang = new Date();
        const isoHariIni = `${sekarang.getFullYear()}-${String(sekarang.getMonth() + 1).padStart(2, '0')}-${String(sekarang.getDate()).padStart(2, '0')}`;
        const jamSekarang = `${String(sekarang.getHours()).padStart(2, '0')}:${String(sekarang.getMinutes()).padStart(2, '0')}`;
        if (
            absensiDikoreksi.value.tanggal === isoHariIni &&
            formKoreksi.jamPulang > jamSekarang
        ) {
            toast.error('Jam pulang koreksi tidak boleh melebihi waktu saat ini.');
            return;
        }

        const sukses = catatKoreksiJamAbsensi({
            absensiId: absensiDikoreksi.value.id,
            jamMasukBaru: formKoreksi.jamMasuk,
            jamPulangBaru: formKoreksi.jamPulang,
            alasan: formKoreksi.alasan,
            namaAdmin: penggunaAktif.value.nama || 'Admin SparkLab',
        });

        if (sukses) {
            modalKoreksiTerbuka.value = false;
            toast.success(
                `Koreksi jam ${absensiDikoreksi.value.namaPengajar} tersimpan & tercatat di Audit Log.`,
            );
        }
    }

    function bukaModalTambahPegawai(): void {
        modeEditPegawaiId.value = null;
        const nomorBerikut = String(daftarPengajar.value.length + 1).padStart(3, '0');
        formPegawai.kodePegawai = `EMP-${nomorBerikut}`;
        formPegawai.nama = '';
        formPegawai.email = '';
        formPegawai.telepon = '';
        formPegawai.jabatan = 'Pengajar Robotika';
        formPegawai.statusAktif = 'Aktif';
        formPegawai.passwordOpsional = '';
        modalPegawaiTerbuka.value = true;
    }

    function bukaModalEditPegawai(pengajar: Pengajar): void {
        modeEditPegawaiId.value = pengajar.id;
        formPegawai.kodePegawai = pengajar.kodePegawai;
        formPegawai.nama = pengajar.nama;
        formPegawai.email = pengajar.email;
        formPegawai.telepon = pengajar.telepon;
        formPegawai.jabatan = pengajar.jabatan;
        formPegawai.statusAktif = pengajar.statusAktif;
        formPegawai.passwordOpsional = '';
        modalPegawaiTerbuka.value = true;
    }

    function simpanPegawai(): void {
        if (!formPegawai.nama.trim() || !formPegawai.email.trim()) {
            toast.warning('Nama dan email Gmail pengajar wajib diisi.');
            return;
        }
        if (
            !modeEditPegawaiId.value &&
            formPegawai.passwordOpsional.trim().length > 0 &&
            formPegawai.passwordOpsional.trim().length < 12
        ) {
            toast.error('Password opsional minimal 12 karakter (atau kosongkan untuk Google OAuth).');
            return;
        }

        if (modeEditPegawaiId.value) {
            const target = daftarPengajar.value.find(
                (p) => p.id === modeEditPegawaiId.value,
            );
            if (target) {
                target.kodePegawai = formPegawai.kodePegawai.trim() || target.kodePegawai;
                target.nama = formPegawai.nama.trim();
                target.email = formPegawai.email.trim();
                target.telepon = formPegawai.telepon.trim();
                target.jabatan = formPegawai.jabatan.trim();
                target.statusAktif = formPegawai.statusAktif;
                target.avatarInisial = target.nama
                    .split(' ')
                    .map((s) => s[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                toast.success(`Data pengajar ${target.nama} berhasil diperbarui.`);
            }
        } else {
            const namaBersih = formPegawai.nama.trim();
            daftarPengajar.value.unshift({
                id: `pgj-${Date.now()}`,
                kodePegawai: formPegawai.kodePegawai.trim() || `EMP-${daftarPengajar.value.length + 1}`,
                nama: namaBersih,
                email: formPegawai.email.trim(),
                telepon: formPegawai.telepon.trim() || '-',
                jabatan: formPegawai.jabatan.trim() || 'Pengajar',
                avatarInisial: namaBersih
                    .split(' ')
                    .map((s) => s[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase(),
                statusAktif: formPegawai.statusAktif,
                presensiBulanIni: 0,
                targetHariBulanIni: 22,
                sekolahUtamaId: daftarSekolah.value[0]?.id ?? 'sek-1',
                ratingRataRata: 5.0,
            });
            toast.success(`Pengajar baru "${namaBersih}" berhasil ditambahkan.`);
        }

        modalPegawaiTerbuka.value = false;
    }

    function toggleStatusAktifPengajar(pengajar: Pengajar): void {
        pengajar.statusAktif =
            pengajar.statusAktif === 'Nonaktif' ? 'Aktif' : 'Nonaktif';
        toast.info(
            `Akun ${pengajar.nama} kini berstatus ${pengajar.statusAktif}.`,
        );
    }

    function bukaModalResetSandi(pengajar: Pengajar): void {
        pegawaiResetSandi.value = pengajar;
        formResetSandi.password = '';
        formResetSandi.passwordConfirmation = '';
        modalResetSandiTerbuka.value = true;
    }

    function simpanResetSandi(): void {
        if (!pegawaiResetSandi.value) return;
        if (formResetSandi.password.length < 12) {
            toast.error('Password baru minimal harus 12 karakter.');
            return;
        }
        if (formResetSandi.password !== formResetSandi.passwordConfirmation) {
            toast.error('Konfirmasi password tidak cocok.');
            return;
        }
        modalResetSandiTerbuka.value = false;
        toast.success(
            `Password untuk ${pegawaiResetSandi.value.nama} berhasil direset (mock standalone).`,
        );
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
            'Jenis Kegiatan',
            'Sekolah',
            'Kelas',
            'Jam Masuk',
            'Jam Pulang',
            'Status GPS',
            'Jarak Kantor (m)',
            'Status Insentif',
            'Nominal Insentif',
            'Murid Dinilai',
        ];
        const baris = list.map((item) => [
            item.kodePegawai,
            `"${item.namaPengajar.replace(/"/g, '""')}"`,
            item.tanggal,
            item.jenisKegiatan ?? 'school_visit',
            `"${item.namaSekolah.replace(/"/g, '""')}"`,
            `"${item.kelas.replace(/"/g, '""')}"`,
            item.jamMasuk ?? '-',
            item.jamPulang ?? '-',
            item.statusGps,
            String(item.jarakKantorMeter),
            item.statusInsentif,
            `"${formatNominalFee(item.nominalInsentif, item.statusPerhitunganFee)}"`,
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
        daftarPengajar,
        tabHalaman,
        cariLokal,
        filterGps,
        filterInsentif,
        urutanNominal,
        daftarAbsensiTerfilter,
        modalLokasiTerbuka,
        absensiFokusPeta,
        modalKoreksiTerbuka,
        absensiDikoreksi,
        formKoreksi,
        cariPegawai,
        filterStatusPegawai,
        pegawaiTerfilter,
        modalPegawaiTerbuka,
        modeEditPegawaiId,
        formPegawai,
        modalResetSandiTerbuka,
        pegawaiResetSandi,
        formResetSandi,
        bukaModalLokasi,
        tutupModalLokasi,
        bukaModalKoreksi,
        simpanKoreksiJam,
        bukaModalTambahPegawai,
        bukaModalEditPegawai,
        simpanPegawai,
        toggleStatusAktifPengajar,
        bukaModalResetSandi,
        simpanResetSandi,
        resetFilter,
        unduhBackupCsv,
    };
}
