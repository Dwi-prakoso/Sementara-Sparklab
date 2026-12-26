import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { formatJamSekarang, useStoreSparklab } from '@/composables/useStoreSparklab';
import {
    buatUuidUnik,
    hitungDurasiJam,
    hitungRincianFeeKonsisten,
} from '@/lib/formatFee';
import { evaluasiRadiusKantor } from '@/lib/hitungRadius';
import type { StatusKehadiranMurid } from '@/types/murid';
import type { SkorKriteriaMurid } from '@/types/penilaian';

export type FilterTabMurid = 'semua' | 'belum' | 'hadir' | 'izinSakit';

export function usePenilaianMurid() {
    const {
        daftarSekolah,
        daftarPenilaian,
        daftarAbsensi,
        daftarRiwayat,
        konfigurasiMap,
        sesiPengajar,
    } = useStoreSparklab();
    const { navigasiKe, penggunaAktif } = useNavigasiSparklab();

    const cariNama = ref('');
    const tabAktif = ref<FilterTabMurid>('semua');
    const modalCheckoutTerbuka = ref(false);
    const sedangCekGpsCheckout = ref(false);
    const sedangSubmitCheckout = ref(false);

    const daftarSekolahTerpilihIds = computed(() => {
        const ids = [sesiPengajar.value.sekolahUtamaId];
        if (sesiPengajar.value.sekolahKeduaId) {
            ids.push(sesiPengajar.value.sekolahKeduaId);
        }
        return ids;
    });

    const labelSekolahAktif = computed(() => {
        if (sesiPengajar.value.jenisKegiatan === 'office_only') {
            return 'Kantor Pusat SparkLab (Office Only)';
        }
        const namaList = daftarSekolah.value
            .filter((s) => daftarSekolahTerpilihIds.value.includes(s.id))
            .map((s) => s.nama);
        return namaList.join(' + ') || 'SD Labschool Cibubur';
    });

    const muridSesuaiSekolah = computed(() =>
        daftarPenilaian.value.filter((p) =>
            daftarSekolahTerpilihIds.value.includes(p.sekolahId),
        ),
    );

    const ringkasanKehadiran = computed(() => {
        const list = muridSesuaiSekolah.value;
        return {
            total: list.length,
            dinilai: list.filter((m) => m.sudahDinilai).length,
            hadir: list.filter((m) => m.statusKehadiran === 'Hadir').length,
            izin: list.filter((m) => m.statusKehadiran === 'Izin').length,
            sakit: list.filter((m) => m.statusKehadiran === 'Sakit').length,
            alpha: list.filter((m) => m.statusKehadiran === 'Alpha').length,
        };
    });

    const muridTerfilter = computed(() => {
        const q = cariNama.value.trim().toLowerCase();
        return muridSesuaiSekolah.value.filter((m) => {
            const cocokNama =
                !q ||
                m.namaMurid.toLowerCase().includes(q) ||
                m.nis.includes(q);
            if (!cocokNama) return false;

            if (tabAktif.value === 'belum') return !m.sudahDinilai;
            if (tabAktif.value === 'hadir') return m.statusKehadiran === 'Hadir';
            if (tabAktif.value === 'izinSakit')
                return m.statusKehadiran === 'Izin' || m.statusKehadiran === 'Sakit';
            return true;
        });
    });

    function ubahStatusMurid(muridId: string, status: StatusKehadiranMurid): void {
        const target = daftarPenilaian.value.find((p) => p.muridId === muridId);
        if (!target) return;
        target.statusKehadiran = status;
        target.sudahDinilai = true;
    }

    function ubahSkorMurid(
        muridId: string,
        bidang: keyof SkorKriteriaMurid,
        nilai: number,
    ): void {
        const target = daftarPenilaian.value.find((p) => p.muridId === muridId);
        if (!target) return;
        target.skor[bidang] = nilai;
        target.sudahDinilai = true;
    }

    function ubahCatatanMurid(muridId: string, catatan: string): void {
        const target = daftarPenilaian.value.find((p) => p.muridId === muridId);
        if (!target) return;
        target.catatan = catatan;
        target.sudahDinilai = true;
    }

    function simpanPenilaianMurid(): void {
        for (const item of muridSesuaiSekolah.value) {
            item.sudahDinilai = true;
        }
        sesiPengajar.value.sudahSimpanPenilaian = true;

        const absensiTerkini = daftarAbsensi.value.find(
            (a) => a.pengajarId === penggunaAktif.value.pengajarId,
        );
        if (absensiTerkini) {
            absensiTerkini.jumlahMuridDinilai = muridSesuaiSekolah.value.length;
        }

        toast.success(
            `Penilaian ${muridSesuaiSekolah.value.length} murid tersimpan! Tombol Check-out telah aktif.`,
        );
    }

    function bacaUlangGpsCheckout(): Promise<void> {
        return new Promise((resolve) => {
            if (typeof navigator === 'undefined' || !navigator.geolocation) {
                resolve();
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const hasil = evaluasiRadiusKantor(
                        pos.coords.latitude,
                        pos.coords.longitude,
                        konfigurasiMap.value,
                    );
                    sesiPengajar.value.koordinatTerkini = {
                        latitude: pos.coords.latitude,
                        longitude: pos.coords.longitude,
                        akurasiMeter: Math.round(pos.coords.accuracy),
                        labelAlamat: konfigurasiMap.value.namaKantor,
                    };
                    sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
                    sesiPengajar.value.statusGps = hasil.statusGps;
                    sesiPengajar.value.statusInsentif = hasil.statusInsentif;
                    resolve();
                },
                () => {
                    resolve();
                },
                { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
            );
        });
    }

    async function bukaKameraCheckout(): Promise<void> {
        if (sedangCekGpsCheckout.value) return;

        if (sesiPengajar.value.adaAbsensiKemarinTertunda) {
            toast.warning(
                'Check-out terkunci: absensi kemarin menunggu koreksi Admin.',
            );
            return;
        }
        if (!sesiPengajar.value.sudahCheckIn) {
            toast.warning(
                'Check-out terkunci: silakan lakukan Check-in terlebih dahulu di halaman Absensi.',
            );
            return;
        }
        if (
            sesiPengajar.value.jenisKegiatan === 'school_visit' &&
            !sesiPengajar.value.sudahSimpanPenilaian
        ) {
            toast.warning(
                'Check-out terkunci: klik "Simpan Penilaian Murid" terlebih dahulu sebelum mengambil foto Check-out.',
            );
            return;
        }
        if (sesiPengajar.value.sudahCheckOut) {
            toast.info('Sesi mengajar hari ini sudah selesai Check-out.');
            return;
        }

        // WAJIB baca ulang GPS terbaru (maximumAge: 0) sebelum membuka kamera pulang
        sedangCekGpsCheckout.value = true;
        toast.info('Memvalidasi ulang koordinat GPS terbaru sebelum Check-out...');
        await bacaUlangGpsCheckout();
        sedangCekGpsCheckout.value = false;

        modalCheckoutTerbuka.value = true;
    }

    function selesaikanCheckout(dataUrlFotoPulang: string): void {
        if (sedangSubmitCheckout.value) return;
        sedangSubmitCheckout.value = true;

        try {
            // UUID baru khusus Check-out (berbeda dari uuidCheckIn)
            sesiPengajar.value.uuidCheckOut = buatUuidUnik();

            const jamPulang = formatJamSekarang();
            sesiPengajar.value.jamPulang = jamPulang;
            sesiPengajar.value.sudahCheckOut = true;
            sesiPengajar.value.dokumentasi.fotoPulang = dataUrlFotoPulang;
            sesiPengajar.value.dokumentasi.waktuFotoPulang = jamPulang;

            const durasi = hitungDurasiJam(sesiPengajar.value.jamMasuk, jamPulang);
            const nominal =
                sesiPengajar.value.statusInsentif === 'Berinsentif'
                    ? konfigurasiMap.value.nominalInsentifStandar
                    : 0;
            const rincianFee = hitungRincianFeeKonsisten({
                jenisKegiatan: sesiPengajar.value.jenisKegiatan,
                statusInsentif: sesiPengajar.value.statusInsentif,
                durasiJam: durasi,
                nominalTotal: nominal,
            });

            const absensiTerkini = daftarAbsensi.value.find(
                (a) => a.pengajarId === penggunaAktif.value.pengajarId,
            );
            if (absensiTerkini) {
                absensiTerkini.jamPulang = jamPulang;
                absensiTerkini.nominalInsentif = nominal;
                absensiTerkini.statusPerhitunganFee = 'calculated';
                absensiTerkini.rincianFee = rincianFee;
                absensiTerkini.dokumentasi = { ...sesiPengajar.value.dokumentasi };
            }

            const sekarang = new Date();
            const yyyy = sekarang.getFullYear();
            const mm = String(sekarang.getMonth() + 1).padStart(2, '0');
            const dd = String(sekarang.getDate()).padStart(2, '0');
            const tanggalIsoHariIni = `${yyyy}-${mm}-${dd}`;
            const tanggalTampilHariIni = `${dd} / ${mm} / ${yyyy}`;

            const sudahAdaHariIni = daftarRiwayat.value.some(
                (r) => r.tanggal === tanggalIsoHariIni,
            );
            if (!sudahAdaHariIni) {
                daftarRiwayat.value.unshift({
                    id: `rwy-${Date.now()}`,
                    pengajarId: penggunaAktif.value.pengajarId,
                    tanggal: tanggalIsoHariIni,
                    tanggalTampil: tanggalTampilHariIni,
                    sekolahId: sesiPengajar.value.sekolahUtamaId,
                    namaSekolah: labelSekolahAktif.value,
                    kelas:
                        sesiPengajar.value.jenisKegiatan === 'office_only'
                            ? 'Tugas Kantor'
                            : 'Sesi Hari Ini',
                    jenisKegiatan: sesiPengajar.value.jenisKegiatan,
                    statusInsentif: sesiPengajar.value.statusInsentif,
                    nominal,
                    statusPerhitunganFee: 'calculated',
                    rincianFee,
                    jamMasuk: sesiPengajar.value.jamMasuk ?? '08.00',
                    jamPulang,
                    catatanSingkat:
                        sesiPengajar.value.jenisKegiatan === 'office_only'
                            ? 'Check-out kantor berhasil via Live Camera + GPS.'
                            : `Penilaian ${muridSesuaiSekolah.value.length} murid selesai & check-out via Live Camera + GPS.`,
                });
            }

            toast.success(
                `Check-out berhasil (${jamPulang} WIB)! Riwayat mengajar telah diperbarui.`,
            );
            navigasiKe('/pengajar/riwayat');
        } finally {
            sedangSubmitCheckout.value = false;
        }
    }

    return {
        sesiPengajar,
        cariNama,
        tabAktif,
        modalCheckoutTerbuka,
        sedangCekGpsCheckout,
        sedangSubmitCheckout,
        labelSekolahAktif,
        ringkasanKehadiran,
        muridTerfilter,
        ubahStatusMurid,
        ubahSkorMurid,
        ubahCatatanMurid,
        simpanPenilaianMurid,
        bukaKameraCheckout,
        selesaikanCheckout,
    };
}
