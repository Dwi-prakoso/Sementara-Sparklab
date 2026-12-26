import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import {
    formatLabelDurasi,
    formatNominalFee,
    hitungDurasiJam,
    hitungRincianFeeKonsisten,
} from '@/lib/formatFee';
import type {
    JenisKegiatanAbsensi,
    StatusPerhitunganFee,
} from '@/types/absensi';

export interface ItemRekapFinance {
    id: string;
    kodePegawai: string;
    namaPengajar: string;
    statusAktifPengajar: 'Aktif' | 'Nonaktif';
    tanggal: string;
    jenisKegiatan: JenisKegiatanAbsensi;
    namaSekolah: string;
    jamMasuk: string | null;
    jamPulang: string | null;
    durasiJam: number;
    labelDurasi: string;
    feeMengajar: number;
    feeDurasi: number;
    feeTransport: number;
    totalFee: number | null;
    statusPerhitungan: StatusPerhitunganFee;
    statusGps: string;
    jarakKantorMeter: number;
}

export function useFinanceAdmin() {
    const { daftarAbsensi, daftarPengajar, konfigurasiMap } = useStoreSparklab();

    const cariPengajar = ref('');
    const tanggalMulai = ref('');
    const tanggalSelesai = ref('');
    const filterStatus = ref<'semua' | StatusPerhitunganFee>('semua');

    const daftarRekapFinance = computed<ItemRekapFinance[]>(() =>
        daftarAbsensi.value.map((absen) => {
            const pengajar = daftarPengajar.value.find(
                (p) => p.id === absen.pengajarId,
            );
            const jenisKegiatan: JenisKegiatanAbsensi =
                absen.jenisKegiatan ?? 'school_visit';
            const sudahPulang = Boolean(absen.jamPulang);
            const durasiJam = hitungDurasiJam(absen.jamMasuk, absen.jamPulang);
            const labelDurasi = formatLabelDurasi(absen.jamMasuk, absen.jamPulang);

            const statusPerhitungan: StatusPerhitunganFee =
                absen.statusPerhitunganFee ??
                (!sudahPulang
                    ? 'pending'
                    : absen.nominalInsentif === null
                      ? 'missing'
                      : 'calculated');

            const statusAktifPengajar: 'Aktif' | 'Nonaktif' =
                pengajar?.statusAktif === 'Nonaktif' ? 'Nonaktif' : 'Aktif';

            if (statusPerhitungan === 'pending' || statusPerhitungan === 'missing') {
                return {
                    id: absen.id,
                    kodePegawai: absen.kodePegawai,
                    namaPengajar: absen.namaPengajar,
                    statusAktifPengajar,
                    tanggal: absen.tanggal,
                    jenisKegiatan,
                    namaSekolah: absen.namaSekolah,
                    jamMasuk: absen.jamMasuk,
                    jamPulang: absen.jamPulang,
                    durasiJam,
                    labelDurasi,
                    feeMengajar: 0,
                    feeDurasi: 0,
                    feeTransport: 0,
                    totalFee: null,
                    statusPerhitungan,
                    statusGps: absen.statusGps,
                    jarakKantorMeter: absen.jarakKantorMeter,
                };
            }

            // Sinkron 100% dengan Dashboard & Monitoring: Non-Insentif = Rp 0, office_only -> mengajar Rp 0
            const rincian =
                absen.rincianFee ??
                hitungRincianFeeKonsisten({
                    jenisKegiatan,
                    statusInsentif: absen.statusInsentif,
                    durasiJam,
                    nominalTotal: absen.nominalInsentif,
                });

            return {
                id: absen.id,
                kodePegawai: absen.kodePegawai,
                namaPengajar: absen.namaPengajar,
                statusAktifPengajar,
                tanggal: absen.tanggal,
                jenisKegiatan,
                namaSekolah: absen.namaSekolah,
                jamMasuk: absen.jamMasuk,
                jamPulang: absen.jamPulang,
                durasiJam,
                labelDurasi,
                feeMengajar: rincian?.mengajar ?? 0,
                feeDurasi: rincian?.durasi ?? 0,
                feeTransport: rincian?.transport ?? 0,
                totalFee: absen.nominalInsentif,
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
            'Status Pengajar',
            'Tanggal',
            'Jenis Kegiatan',
            'Sekolah / Lokasi',
            'Durasi',
            'Fee Mengajar (Rp)',
            'Fee Durasi (Rp)',
            'Fee Transport (Rp)',
            'Total Fee',
            'Status Perhitungan',
        ];
        const baris = list.map((item) => [
            item.kodePegawai,
            `"${item.namaPengajar.replace(/"/g, '""')}"`,
            item.statusAktifPengajar,
            item.tanggal,
            item.jenisKegiatan,
            `"${item.namaSekolah.replace(/"/g, '""')}"`,
            `"${item.labelDurasi}"`,
            String(item.feeMengajar),
            String(item.feeDurasi),
            String(item.feeTransport),
            `"${formatNominalFee(item.totalFee, item.statusPerhitungan)}"`,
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
        konfigurasiMap,
        cariPengajar,
        tanggalMulai,
        tanggalSelesai,
        filterStatus,
        rekapTerfilter,
        ringkasanFinance,
        resetFilter,
        unduhRekapFinanceCsv,
    };
}
