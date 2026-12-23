import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { formatJamSekarang, useStoreSparklab } from '@/composables/useStoreSparklab';
import { evaluasiRadiusKantor } from '@/lib/hitungRadius';

export function useBerandaPengajar() {
    const {
        konfigurasiMap,
        daftarSekolah,
        daftarRiwayat,
        sesiPengajar,
    } = useStoreSparklab();
    const { navigasiKe, penggunaAktif } = useNavigasiSparklab();

    const sedangMembacaGps = ref(false);
    const pesanGps = ref<string | null>(null);
    const kalenderTerbuka = ref(false);
    const modalKameraTerbuka = ref(false);

    const sekolahAktif = computed(
        () =>
            daftarSekolah.value.find(
                (s) => s.id === sesiPengajar.value.sekolahUtamaId,
            ) ?? daftarSekolah.value[0],
    );

    const estimasiInsentifHariIni = computed(() =>
        sesiPengajar.value.statusInsentif === 'Berinsentif'
            ? konfigurasiMap.value.nominalInsentifStandar
            : 0,
    );

    function bacaOpenGps(tampilkanToast = false): void {
        pesanGps.value = null;

        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            sesiPengajar.value.statusGps = 'Di Luar Radius';
            sesiPengajar.value.statusInsentif = 'Non-Insentif';
            pesanGps.value =
                'Geolocation tidak didukung browser ini. Anda tetap dapat check-in dengan status Non-Insentif.';
            return;
        }

        sedangMembacaGps.value = true;
        navigator.geolocation.getCurrentPosition(
            (posisi) => {
                const { latitude, longitude, accuracy } = posisi.coords;
                const hasil = evaluasiRadiusKantor(
                    latitude,
                    longitude,
                    konfigurasiMap.value,
                );
                sesiPengajar.value.koordinatTerkini = {
                    latitude,
                    longitude,
                    akurasiMeter: Math.round(accuracy),
                    labelAlamat: sekolahAktif.value?.nama,
                };
                sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
                sesiPengajar.value.statusGps = hasil.statusGps;
                sesiPengajar.value.statusInsentif = hasil.statusInsentif;
                sedangMembacaGps.value = false;

                if (tampilkanToast) {
                    toast.success(
                        `GPS terbaca (${hasil.labelJarak} dari kantor) · Status: ${hasil.statusInsentif}`,
                    );
                }
            },
            (err) => {
                sedangMembacaGps.value = false;
                if (err.code === err.PERMISSION_DENIED) {
                    sesiPengajar.value.statusGps = 'Izin Ditolak';
                    sesiPengajar.value.statusInsentif = 'Non-Insentif';
                    pesanGps.value =
                        'Izin GPS ditolak. Aktifkan lokasi browser atau lanjutkan presensi dengan label Non-Insentif.';
                } else {
                    sesiPengajar.value.statusGps = 'Di Luar Radius';
                    sesiPengajar.value.statusInsentif = 'Non-Insentif';
                    pesanGps.value =
                        'Sinyal GPS belum tersedia. Anda tetap dapat melanjutkan presensi.';
                }
            },
            { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
        );
    }

    /**
     * Simulasi cepat koordinat dalam/luar radius untuk testing standalone di desktop tanpa GPS hardware.
     */
    function simulasiLokasi(dalamRadius: boolean): void {
        const lat = dalamRadius
            ? konfigurasiMap.value.latitudeKantor + 0.0005
            : konfigurasiMap.value.latitudeKantor + 0.015;
        const lng = dalamRadius
            ? konfigurasiMap.value.longitudeKantor + 0.0004
            : konfigurasiMap.value.longitudeKantor + 0.012;
        const hasil = evaluasiRadiusKantor(lat, lng, konfigurasiMap.value);
        sesiPengajar.value.koordinatTerkini = {
            latitude: lat,
            longitude: lng,
            akurasiMeter: 6,
            labelAlamat: dalamRadius
                ? konfigurasiMap.value.namaKantor
                : sekolahAktif.value?.nama,
        };
        sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
        sesiPengajar.value.statusGps = hasil.statusGps;
        sesiPengajar.value.statusInsentif = hasil.statusInsentif;
        pesanGps.value = null;
        toast.info(
            `Lokasi diperbarui: ${hasil.labelJarak} dari kantor (${hasil.statusInsentif}).`,
        );
    }

    function simpanFotoDokumentasiCepat(dataUrl: string): void {
        if (!sesiPengajar.value.dokumentasi.fotoKegiatanBelajar) {
            sesiPengajar.value.dokumentasi.fotoKegiatanBelajar = dataUrl;
            toast.success('Foto kegiatan belajar tersimpan via Live Camera.');
        } else {
            sesiPengajar.value.dokumentasi.fotoLokasiSekolah = dataUrl;
            sesiPengajar.value.sudahDokumentasi = true;
            toast.success(
                `Foto lokasi sekolah tersimpan (${formatJamSekarang()} WIB).`,
            );
        }
    }

    function bukaHalamanAbsensi(): void {
        navigasiKe('/pengajar/absensi');
    }

    return {
        konfigurasiMap,
        daftarRiwayat,
        sesiPengajar,
        penggunaAktif,
        sekolahAktif,
        estimasiInsentifHariIni,
        sedangMembacaGps,
        pesanGps,
        kalenderTerbuka,
        modalKameraTerbuka,
        bacaOpenGps,
        simulasiLokasi,
        simpanFotoDokumentasiCepat,
        bukaHalamanAbsensi,
    };
}
