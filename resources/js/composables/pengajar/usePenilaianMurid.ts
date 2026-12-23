import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { formatJamSekarang, useStoreSparklab } from '@/composables/useStoreSparklab';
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

    const daftarSekolahTerpilihIds = computed(() => {
        const ids = [sesiPengajar.value.sekolahUtamaId];
        if (sesiPengajar.value.sekolahKeduaId) {
            ids.push(sesiPengajar.value.sekolahKeduaId);
        }
        return ids;
    });

    const labelSekolahAktif = computed(() => {
        const namaList = daftarSekolah.value
            .filter((s) => daftarSekolahTerpilihIds.value.includes(s.id))
            .map((s) => s.nama);
        return namaList.join(' + ') || 'SD Labschool Cibubur';
    });

    // Daftar murid dinamis mengikuti sekolah yang dipilih di Absensi!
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
        // Tandai seluruh murid pada sekolah terpilih sudah tersimpan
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

    function bukaKameraCheckout(): void {
        if (!sesiPengajar.value.sudahCheckIn) {
            toast.warning(
                'Check-out terkunci: silakan lakukan Check-in terlebih dahulu di halaman Absensi.',
            );
            return;
        }
        if (!sesiPengajar.value.sudahSimpanPenilaian) {
            toast.warning(
                'Check-out terkunci: klik "Simpan Penilaian Murid" terlebih dahulu sebelum mengambil foto Check-out.',
            );
            return;
        }
        if (sesiPengajar.value.sudahCheckOut) {
            toast.info('Sesi mengajar hari ini sudah selesai Check-out.');
            return;
        }
        modalCheckoutTerbuka.value = true;
    }

    function selesaikanCheckout(dataUrlFotoPulang: string): void {
        const jamPulang = formatJamSekarang();
        sesiPengajar.value.jamPulang = jamPulang;
        sesiPengajar.value.sudahCheckOut = true;
        sesiPengajar.value.dokumentasi.fotoPulang = dataUrlFotoPulang;
        sesiPengajar.value.dokumentasi.waktuFotoPulang = jamPulang;

        // Sinkronkan ke monitoring Admin
        const absensiTerkini = daftarAbsensi.value.find(
            (a) => a.pengajarId === penggunaAktif.value.pengajarId,
        );
        if (absensiTerkini) {
            absensiTerkini.jamPulang = jamPulang;
            absensiTerkini.dokumentasi = { ...sesiPengajar.value.dokumentasi };
        }

        // Tambahkan entri baru ke Riwayat Pengajar jika belum ada untuk hari ini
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
            const nominal =
                sesiPengajar.value.statusInsentif === 'Berinsentif'
                    ? konfigurasiMap.value.nominalInsentifStandar
                    : 0;
            daftarRiwayat.value.unshift({
                id: `rwy-${Date.now()}`,
                pengajarId: penggunaAktif.value.pengajarId,
                tanggal: tanggalIsoHariIni,
                tanggalTampil: tanggalTampilHariIni,
                sekolahId: sesiPengajar.value.sekolahUtamaId,
                namaSekolah: labelSekolahAktif.value,
                kelas: 'Sesi Hari Ini',
                statusInsentif: sesiPengajar.value.statusInsentif,
                nominal,
                jamMasuk: sesiPengajar.value.jamMasuk ?? '08.00',
                jamPulang,
                catatanSingkat:
                    sesiPengajar.value.statusInsentif === 'Berinsentif'
                        ? 'Check-in valid dalam radius kantor'
                        : 'Check-in langsung di lokasi sekolah (Non-Insentif)',
            });
        }

        toast.success(`Check-out berhasil pukul ${jamPulang} WIB! Sesi mengajar selesai.`);
        navigasiKe('/pengajar/riwayat');
    }

    return {
        sesiPengajar,
        cariNama,
        tabAktif,
        modalCheckoutTerbuka,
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
