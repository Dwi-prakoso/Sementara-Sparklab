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
import type { JenisKegiatanAbsensi } from '@/types/absensi';
import type { ModaTransportasi } from '@/types/pengajar';

export type TargetKameraAbsensi = 'checkin' | 'kegiatan' | 'lokasiSekolah' | 'checkoutKantor';

export function useCheckinAbsensi() {
    const {
        konfigurasiMap,
        daftarSekolah,
        daftarAbsensi,
        daftarRiwayat,
        sesiPengajar,
    } = useStoreSparklab();
    const { navigasiKe, penggunaAktif } = useNavigasiSparklab();

    const sedangCekGps = ref(false);
    const sedangSubmitCheckIn = ref(false);
    const sedangCekGpsCheckout = ref(false);
    const sedangSubmitCheckout = ref(false);
    const pesanGps = ref<string | null>(null);
    const modalKameraTerbuka = ref(false);
    const targetKamera = ref<TargetKameraAbsensi>('checkin');

    const sekolahUtamaAktif = computed(
        () =>
            daftarSekolah.value.find(
                (s) => s.id === sesiPengajar.value.sekolahUtamaId,
            ) ?? daftarSekolah.value[0],
    );

    const sekolahKeduaAktif = computed(
        () =>
            daftarSekolah.value.find(
                (s) => s.id === sesiPengajar.value.sekolahKeduaId,
            ) ?? null,
    );

    const judulModalKamera = computed(() => {
        if (targetKamera.value === 'checkin') return 'Foto Diri Check-in (Live Camera)';
        if (targetKamera.value === 'checkoutKantor') return 'Foto Diri Check-out Kantor (Live Camera)';
        if (targetKamera.value === 'kegiatan') return 'Dokumentasi Kegiatan Belajar';
        return 'Dokumentasi Lokasi Sekolah';
    });

    const facingModeKamera = computed<'user' | 'environment'>(() =>
        targetKamera.value === 'checkin' || targetKamera.value === 'checkoutKantor'
            ? 'user'
            : 'environment',
    );

    function pilihJenisKegiatan(jenis: JenisKegiatanAbsensi): void {
        sesiPengajar.value.jenisKegiatan = jenis;
    }

    function pilihSekolahUtama(id: string): void {
        sesiPengajar.value.sekolahUtamaId = id;
    }

    function pilihSekolahKedua(id: string | null): void {
        sesiPengajar.value.sekolahKeduaId = id;
    }

    function pilihModaTransportasi(moda: ModaTransportasi): void {
        sesiPengajar.value.modaTransportasi = moda;
    }

    function bacaGpsSegar(): Promise<void> {
        return new Promise((resolve) => {
            pesanGps.value = null;
            if (typeof navigator === 'undefined' || !navigator.geolocation) {
                sesiPengajar.value.statusGps = 'Di Luar Radius';
                sesiPengajar.value.statusInsentif = 'Non-Insentif';
                pesanGps.value =
                    'Browser tidak mendukung GPS. Check-in tetap diizinkan (Non-Insentif).';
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
                        labelAlamat:
                            sesiPengajar.value.jenisKegiatan === 'office_only'
                                ? konfigurasiMap.value.namaKantor
                                : sekolahUtamaAktif.value?.nama,
                    };
                    sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
                    sesiPengajar.value.statusGps = hasil.statusGps;
                    sesiPengajar.value.statusInsentif = hasil.statusInsentif;
                    resolve();
                },
                (err) => {
                    sesiPengajar.value.statusGps =
                        err.code === err.PERMISSION_DENIED
                            ? 'Izin Ditolak'
                            : 'Di Luar Radius';
                    sesiPengajar.value.statusInsentif = 'Non-Insentif';
                    pesanGps.value =
                        'Lokasi GPS belum dapat dibaca. Anda tetap diizinkan melanjutkan dengan label Non-Insentif.';
                    resolve();
                },
                { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
            );
        });
    }

    async function cekOpenGps(): Promise<void> {
        sedangCekGps.value = true;
        await bacaGpsSegar();
        sedangCekGps.value = false;
        if (!pesanGps.value && sesiPengajar.value.jarakKantorMeter !== null) {
            toast.success(
                `GPS validasi: ${sesiPengajar.value.jarakKantorMeter} m (${sesiPengajar.value.statusInsentif}).`,
            );
        }
    }

    function simulasiGpsRadius(dalamRadius: boolean): void {
        const lat = dalamRadius
            ? konfigurasiMap.value.latitudeKantor + 0.0004
            : konfigurasiMap.value.latitudeKantor + 0.018;
        const lng = dalamRadius
            ? konfigurasiMap.value.longitudeKantor + 0.0003
            : konfigurasiMap.value.longitudeKantor + 0.014;
        const hasil = evaluasiRadiusKantor(lat, lng, konfigurasiMap.value);
        sesiPengajar.value.koordinatTerkini = {
            latitude: lat,
            longitude: lng,
            akurasiMeter: 5,
            labelAlamat:
                sesiPengajar.value.jenisKegiatan === 'office_only'
                    ? konfigurasiMap.value.namaKantor
                    : sekolahUtamaAktif.value?.nama,
        };
        sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
        sesiPengajar.value.statusGps = hasil.statusGps;
        sesiPengajar.value.statusInsentif = hasil.statusInsentif;
        pesanGps.value = null;
        toast.info(`Simulasi GPS: ${hasil.labelJarak} (${hasil.statusInsentif}).`);
    }

    function bukaKamera(target: TargetKameraAbsensi): void {
        if (sesiPengajar.value.adaAbsensiKemarinTertunda) {
            toast.warning(
                'Absensi hari ini terkunci: sesi kemarin belum selesai dan menunggu koreksi Admin.',
            );
            return;
        }
        targetKamera.value = target;
        modalKameraTerbuka.value = true;
    }

    async function bukaKameraCheckoutKantor(): Promise<void> {
        if (sesiPengajar.value.adaAbsensiKemarinTertunda) {
            toast.warning('Sesi kemarin menunggu koreksi Admin.');
            return;
        }
        if (!sesiPengajar.value.sudahCheckIn) {
            toast.warning('Silakan Check-in terlebih dahulu.');
            return;
        }
        if (sesiPengajar.value.sudahCheckOut) {
            toast.info('Sesi kantor hari ini sudah selesai Check-out.');
            return;
        }
        if (sedangCekGpsCheckout.value) return;

        sedangCekGpsCheckout.value = true;
        toast.info('Membaca ulang lokasi GPS terbaru sebelum Check-out...');
        await bacaGpsSegar();
        sedangCekGpsCheckout.value = false;

        targetKamera.value = 'checkoutKantor';
        modalKameraTerbuka.value = true;
    }

    function selesaikanCheckoutKantor(dataUrlFotoPulang: string): void {
        if (sedangSubmitCheckout.value) return;
        sedangSubmitCheckout.value = true;

        try {
            // UUID baru yang berbeda dari uuidCheckIn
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
                jenisKegiatan: 'office_only',
                statusInsentif: sesiPengajar.value.statusInsentif,
                durasiJam: durasi,
                nominalTotal: nominal,
            });

            const absensiTerkini = daftarAbsensi.value.find(
                (a) => a.pengajarId === penggunaAktif.value.pengajarId,
            );
            if (absensiTerkini) {
                absensiTerkini.jenisKegiatan = 'office_only';
                absensiTerkini.namaSekolah = 'Kantor Pusat SparkLab (Office Only)';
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
            const iso = `${yyyy}-${mm}-${dd}`;
            if (!daftarRiwayat.value.some((r) => r.tanggal === iso)) {
                daftarRiwayat.value.unshift({
                    id: `rwy-${Date.now()}`,
                    pengajarId: penggunaAktif.value.pengajarId,
                    tanggal: iso,
                    tanggalTampil: `${dd} / ${mm} / ${yyyy}`,
                    sekolahId: 'office',
                    namaSekolah: 'Kantor Pusat SparkLab (Office Only)',
                    kelas: 'Tugas Kantor',
                    jenisKegiatan: 'office_only',
                    statusInsentif: sesiPengajar.value.statusInsentif,
                    nominal,
                    statusPerhitunganFee: 'calculated',
                    rincianFee,
                    jamMasuk: sesiPengajar.value.jamMasuk ?? '08.00',
                    jamPulang,
                    catatanSingkat: 'Sesi Office Only selesai via Live Camera + GPS.',
                });
            }

            toast.success(
                `Check-out kantor berhasil (${jamPulang} WIB)! Riwayat telah diperbarui.`,
            );
            navigasiKe('/pengajar/riwayat');
        } finally {
            sedangSubmitCheckout.value = false;
        }
    }

    function tanganiFotoTersimpan(dataUrl: string): void {
        const jam = formatJamSekarang();
        if (targetKamera.value === 'checkin') {
            sesiPengajar.value.dokumentasi.fotoMasuk = dataUrl;
            sesiPengajar.value.dokumentasi.waktuFotoMasuk = jam;
            toast.success(`Foto diri check-in tertangkap (${jam} WIB).`);
        } else if (targetKamera.value === 'checkoutKantor') {
            selesaikanCheckoutKantor(dataUrl);
            return;
        } else if (targetKamera.value === 'kegiatan') {
            sesiPengajar.value.dokumentasi.fotoKegiatanBelajar = dataUrl;
            toast.success('Foto kegiatan belajar tersimpan.');
        } else {
            sesiPengajar.value.dokumentasi.fotoLokasiSekolah = dataUrl;
            toast.success('Foto lokasi sekolah tersimpan.');
        }

        if (
            sesiPengajar.value.dokumentasi.fotoKegiatanBelajar &&
            sesiPengajar.value.dokumentasi.fotoLokasiSekolah
        ) {
            sesiPengajar.value.sudahDokumentasi = true;
        }
    }

    function simpanCheckIn(): void {
        if (sedangSubmitCheckIn.value) return;

        if (sesiPengajar.value.adaAbsensiKemarinTertunda) {
            toast.error(
                'Check-in terkunci: absensi kemarin belum selesai dan menunggu koreksi Admin.',
            );
            return;
        }

        if (!sesiPengajar.value.dokumentasi.fotoMasuk) {
            toast.error('Ambil foto diri via Live Camera terlebih dahulu sebelum Check-in.');
            return;
        }

        sedangSubmitCheckIn.value = true;
        try {
            // UUID anti-absen dobel (persisten jika retry Check-in)
            if (!sesiPengajar.value.uuidCheckIn) {
                sesiPengajar.value.uuidCheckIn = buatUuidUnik();
            }

            const jamMasuk =
                sesiPengajar.value.dokumentasi.waktuFotoMasuk ?? formatJamSekarang();
            sesiPengajar.value.jamMasuk = jamMasuk;
            sesiPengajar.value.sudahCheckIn = true;

            const adalahKantor = sesiPengajar.value.jenisKegiatan === 'office_only';

            const absensiTerkini = daftarAbsensi.value.find(
                (a) => a.pengajarId === penggunaAktif.value.pengajarId,
            );
            if (absensiTerkini) {
                absensiTerkini.jenisKegiatan = sesiPengajar.value.jenisKegiatan;
                if (adalahKantor) {
                    absensiTerkini.sekolahId = 'office';
                    absensiTerkini.namaSekolah = 'Kantor Pusat SparkLab (Office Only)';
                    absensiTerkini.sekolahKeduaId = null;
                    absensiTerkini.namaSekolahKedua = null;
                    absensiTerkini.kelas = 'Office Only';
                } else if (sekolahUtamaAktif.value) {
                    absensiTerkini.sekolahId = sekolahUtamaAktif.value.id;
                    absensiTerkini.namaSekolah = sekolahUtamaAktif.value.nama;
                    absensiTerkini.sekolahKeduaId = sekolahKeduaAktif.value?.id ?? null;
                    absensiTerkini.namaSekolahKedua = sekolahKeduaAktif.value?.nama ?? null;
                }
                absensiTerkini.jamMasuk = jamMasuk;
                absensiTerkini.jamPulang = null;
                absensiTerkini.statusGps = sesiPengajar.value.statusGps;
                absensiTerkini.jarakKantorMeter =
                    sesiPengajar.value.jarakKantorMeter ?? 112;
                absensiTerkini.statusInsentif = sesiPengajar.value.statusInsentif;
                absensiTerkini.nominalInsentif = null;
                absensiTerkini.statusPerhitunganFee = 'pending';
                absensiTerkini.rincianFee = null;
                absensiTerkini.modaTransportasi = sesiPengajar.value.modaTransportasi;
                absensiTerkini.dokumentasi = { ...sesiPengajar.value.dokumentasi };
            }

            toast.success(
                adalahKantor
                    ? 'Check-in Kantor tersimpan! Anda dapat langsung Check-out saat tugas selesai.'
                    : 'Check-in tersimpan! Lanjutkan ambil 2 foto dokumentasi kegiatan & lokasi sekolah.',
            );
        } finally {
            sedangSubmitCheckIn.value = false;
        }
    }

    function lanjutKePenilaianMurid(): void {
        navigasiKe('/pengajar/murid');
    }

    return {
        konfigurasiMap,
        daftarSekolah,
        sesiPengajar,
        sekolahUtamaAktif,
        sekolahKeduaAktif,
        sedangCekGps,
        sedangSubmitCheckIn,
        sedangCekGpsCheckout,
        sedangSubmitCheckout,
        pesanGps,
        modalKameraTerbuka,
        targetKamera,
        judulModalKamera,
        facingModeKamera,
        pilihJenisKegiatan,
        pilihSekolahUtama,
        pilihSekolahKedua,
        pilihModaTransportasi,
        cekOpenGps,
        simulasiGpsRadius,
        bukaKamera,
        bukaKameraCheckoutKantor,
        tanganiFotoTersimpan,
        simpanCheckIn,
        lanjutKePenilaianMurid,
    };
}
