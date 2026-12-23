import { computed, reactive, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

export type StatusPerhitunganFee = 'calculated' | 'pending' | 'missing';

export interface ItemRekapFinance {
    id: string;
    kodePegawai: string;
    namaPengajar: string;
    statusAktifPengajar: 'Aktif' | 'Nonaktif';
    tanggal: string;
    jenisKegiatan: 'school_visit' | 'office_only';
    namaSekolah: string;
    jamMasuk: string | null;
    jamPulang: string | null;
    durasiJam: number;
    feeMengajar: number;
    feeDurasi: number;
    feeTransport: number;
    totalFee: number | null;
    statusPerhitungan: StatusPerhitunganFee;
    statusGps: string;
    jarakKantorMeter: number;
}

function hitungDurasiJam(jamMasuk: string | null, jamPulang: string | null): number {
    if (!jamMasuk || !jamPulang) return 0;
    const [h1, m1] = jamMasuk.replace(':', '.').split('.').map(Number);
    const [h2, m2] = jamPulang.replace(':', '.').split('.').map(Number);
    if ([h1, m1, h2, m2].some((v) => Number.isNaN(v))) return 0;
    const menit = Math.max(0, h2 * 60 + m2 - (h1 * 60 + m1));
    return Math.round((menit / 60) * 10) / 10;
}

export function useFinanceAdmin() {
    const {
        daftarAbsensi,
        daftarPengajar,
        konfigurasiMap,
        simpanKonfigurasiMap,
    } = useStoreSparklab();

    const cariPengajar = ref('');
    const tanggalMulai = ref('');
    const tanggalSelesai = ref('');
    const filterStatus = ref<'semua' | StatusPerhitunganFee>('semua');

    // Parameter tarif keuangan (terpusat di halaman Finance)
    const tarifPerJam = ref(10000);
    const tarifPerSekolah = ref(50000);
    const formParameter = reactive({
        radiusInsentifMeter: konfigurasiMap.value.radiusInsentifMeter,
        nominalInsentifStandar: konfigurasiMap.value.nominalInsentifStandar,
        tarifPerJam: tarifPerJam.value,
        tarifPerSekolah: tarifPerSekolah.value,
    });

    const daftarRekapFinance = computed<ItemRekapFinance[]>(() =>
        daftarAbsensi.value.map((absen) => {
            const pengajar = daftarPengajar.value.find(
                (p) => p.id === absen.pengajarId,
            );
            const sudahPulang = Boolean(absen.jamPulang);
            const durasiJam = hitungDurasiJam(absen.jamMasuk, absen.jamPulang);
            const jenisKegiatan: 'school_visit' | 'office_only' =
                absen.namaSekolah && absen.namaSekolah !== '-'
                    ? 'school_visit'
                    : 'office_only';

            if (!sudahPulang) {
                return {
                    id: absen.id,
                    kodePegawai: absen.kodePegawai,
                    namaPengajar: absen.namaPengajar,
                    statusAktifPengajar:
                        pengajar?.statusAktif === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
                    tanggal: absen.tanggal,
                    jenisKegiatan,
                    namaSekolah: absen.namaSekolah,
                    jamMasuk: absen.jamMasuk,
                    jamPulang: absen.jamPulang,
                    durasiJam: 0,
                    feeMengajar: 0,
                    feeDurasi: 0,
                    feeTransport: 0,
                    totalFee: null,
                    statusPerhitungan: 'pending',
                    statusGps: absen.statusGps,
                    jarakKantorMeter: absen.jarakKantorMeter,
                };
            }

            const feeMengajar =
                jenisKegiatan === 'school_visit' ? tarifPerSekolah.value : 0;
            const feeDurasi = Math.round(durasiJam * tarifPerJam.value);
            const feeTransport =
                absen.statusInsentif === 'Berinsentif'
                    ? Math.max(
                          0,
                          konfigurasiMap.value.nominalInsentifStandar -
                              feeMengajar -
                              feeDurasi,
                      )
                    : 0;

            return {
                id: absen.id,
                kodePegawai: absen.kodePegawai,
                namaPengajar: absen.namaPengajar,
                statusAktifPengajar:
                    pengajar?.statusAktif === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
                tanggal: absen.tanggal,
                jenisKegiatan,
                namaSekolah: absen.namaSekolah,
                jamMasuk: absen.jamMasuk,
                jamPulang: absen.jamPulang,
                durasiJam,
                feeMengajar,
                feeDurasi,
                feeTransport,
                totalFee: feeMengajar + feeDurasi + feeTransport,
                statusPerhitungan: 'calculated',
                statusGps: absen.statusGps,
                jarakKantorMeter: absen.jarakKantorMeter,
            };
        }),
    );

    const rekapTerfilter = computed(() => {
        const q = cariPengajar.value.trim().toLowerCase();
        return daftarRekapFinance.value.filter((item) => {
            const cocokTeks =
                !q ||
                item.namaPengajar.toLowerCase().includes(q) ||
                item.kodePegawai.toLowerCase().includes(q) ||
                item.namaSekolah.toLowerCase().includes(q);
            const cocokMulai =
                !tanggalMulai.value || item.tanggal >= tanggalMulai.value;
            const cocokSelesai =
                !tanggalSelesai.value || item.tanggal <= tanggalSelesai.value;
            const cocokStatus =
                filterStatus.value === 'semua' ||
                item.statusPerhitungan === filterStatus.value;
            return cocokTeks && cocokMulai && cocokSelesai && cocokStatus;
        });
    });

    const ringkasanFinance = computed(() => {
        const list = rekapTerfilter.value;
        const calculated = list.filter((i) => i.statusPerhitungan === 'calculated');
        const pending = list.filter((i) => i.statusPerhitungan === 'pending');
        const missing = list.filter((i) => i.statusPerhitungan === 'missing');

        const totalFee = calculated.reduce((acc, i) => acc + (i.totalFee ?? 0), 0);
        const totalMengajar = calculated.reduce((acc, i) => acc + i.feeMengajar, 0);
        const totalDurasiFee = calculated.reduce((acc, i) => acc + i.feeDurasi, 0);
        const totalTransport = calculated.reduce((acc, i) => acc + i.feeTransport, 0);
        const totalJam =
            Math.round(calculated.reduce((acc, i) => acc + i.durasiJam, 0) * 10) / 10;

        return {
            totalSesi: list.length,
            jumlahCalculated: calculated.length,
            jumlahPending: pending.length,
            jumlahMissing: missing.length,
            totalFee,
            totalMengajar,
            totalDurasiFee,
            totalTransport,
            totalJam,
        };
    });

    function simpanParameterFinance(): void {
        tarifPerJam.value = Math.max(0, Number(formParameter.tarifPerJam) || 0);
        tarifPerSekolah.value = Math.max(
            0,
            Number(formParameter.tarifPerSekolah) || 0,
        );

        const radiusBaru = Math.max(5, Number(formParameter.radiusInsentifMeter) || 5);
        const nominalBaru = Math.max(
            0,
            Number(formParameter.nominalInsentifStandar) || 0,
        );

        simpanKonfigurasiMap({
            ...konfigurasiMap.value,
            radiusInsentifMeter: radiusBaru,
            nominalInsentifStandar: nominalBaru,
        });

        for (const item of daftarAbsensi.value) {
            const dalamRadius = item.jarakKantorMeter <= radiusBaru;
            item.statusGps = dalamRadius ? 'Dalam Radius' : 'Di Luar Radius';
            item.statusInsentif = dalamRadius ? 'Berinsentif' : 'Non-Insentif';
            item.nominalInsentif = dalamRadius ? nominalBaru : 0;
        }

        toast.success(
            `Parameter finance diperbarui (Insentif standar Rp ${nominalBaru.toLocaleString('id-ID')}, radius ${radiusBaru} m).`,
        );
    }

    function resetFilter(): void {
        cariPengajar.value = '';
        tanggalMulai.value = '';
        tanggalSelesai.value = '';
        filterStatus.value = 'semua';
    }

    function unduhRekapFinanceCsv(): void {
        const list = rekapTerfilter.value;
        if (list.length === 0) {
            toast.warning('Tidak ada data finance pada filter aktif untuk diekspor.');
            return;
        }

        const header = [
            'Kode Pegawai',
            'Nama Pengajar',
            'Tanggal',
            'Jenis Kegiatan',
            'Sekolah',
            'Durasi (Jam)',
            'Fee Mengajar (Rp)',
            'Fee Durasi (Rp)',
            'Fee Transport (Rp)',
            'Total Fee (Rp)',
            'Status Perhitungan',
        ];
        const baris = list.map((item) => [
            item.kodePegawai,
            `"${item.namaPengajar.replace(/"/g, '""')}"`,
            item.tanggal,
            item.jenisKegiatan,
            `"${item.namaSekolah.replace(/"/g, '""')}"`,
            String(item.durasiJam),
            String(item.feeMengajar),
            String(item.feeDurasi),
            String(item.feeTransport),
            item.totalFee === null ? 'Menunggu Check-out' : String(item.totalFee),
            item.statusPerhitungan,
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
        tautan.download = `rekap-finance-insentif-sparklab-${tanggalFile}.csv`;
        tautan.click();
        URL.revokeObjectURL(url);
        toast.success(`Rekap Finance CSV (${list.length} baris) berhasil diunduh.`);
    }

    return {
        cariPengajar,
        tanggalMulai,
        tanggalSelesai,
        filterStatus,
        formParameter,
        rekapTerfilter,
        ringkasanFinance,
        simpanParameterFinance,
        resetFilter,
        unduhRekapFinanceCsv,
    };
}
