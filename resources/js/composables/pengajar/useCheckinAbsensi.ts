import { computed, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { formatJamSekarang, useStoreSparklab } from '@/composables/useStoreSparklab';
import { evaluasiRadiusKantor } from '@/lib/hitungRadius';
import type { ModaTransportasi } from '@/types/pengajar';

export type TargetKameraAbsensi = 'checkin' | 'kegiatan' | 'lokasiSekolah';

export function useCheckinAbsensi() {
    const {
        konfigurasiMap,
        daftarSekolah,
        daftarAbsensi,
        sesiPengajar,
    } = useStoreSparklab();
    const { navigasiKe, penggunaAktif } = useNavigasiSparklab();

    const sedangCekGps = ref(false);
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
        if (targetKamera.value === 'kegiatan') return 'Dokumentasi Kegiatan Belajar';
        return 'Dokumentasi Lokasi Sekolah';
    });

    const facingModeKamera = computed<'user' | 'environment'>(() =>
        targetKamera.value === 'checkin' ? 'user' : 'environment',
    );

    function pilihSekolahUtama(id: string): void {
        sesiPengajar.value.sekolahUtamaId = id;
    }

    function pilihSekolahKedua(id: string | null): void {
        sesiPengajar.value.sekolahKeduaId = id;
    }

    function pilihModaTransportasi(moda: ModaTransportasi): void {
        sesiPengajar.value.modaTransportasi = moda;
    }

    function cekOpenGps(): void {
        pesanGps.value = null;
        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            sesiPengajar.value.statusGps = 'Di Luar Radius';
            sesiPengajar.value.statusInsentif = 'Non-Insentif';
            pesanGps.value = 'Browser tidak mendukung GPS. Check-in tetap diizinkan (Non-Insentif).';
            return;
        }
        sedangCekGps.value = true;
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
                    labelAlamat: sekolahUtamaAktif.value?.nama,
                };
                sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
                sesiPengajar.value.statusGps = hasil.statusGps;
                sesiPengajar.value.statusInsentif = hasil.statusInsentif;
                sedangCekGps.value = false;
                toast.success(
                    `GPS validasi: ${hasil.labelJarak} (${hasil.statusInsentif}).`,
                );
            },
            (err) => {
                sedangCekGps.value = false;
                sesiPengajar.value.statusGps =
                    err.code === err.PERMISSION_DENIED
                        ? 'Izin Ditolak'
                        : 'Di Luar Radius';
                sesiPengajar.value.statusInsentif = 'Non-Insentif';
                pesanGps.value =
                    'Lokasi GPS belum dapat dibaca. Anda tetap diizinkan check-in dengan label Non-Insentif.';
            },
            { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
        );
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
            labelAlamat: sekolahUtamaAktif.value?.nama,
        };
        sesiPengajar.value.jarakKantorMeter = hasil.jarakMeter;
        sesiPengajar.value.statusGps = hasil.statusGps;
        sesiPengajar.value.statusInsentif = hasil.statusInsentif;
        pesanGps.value = null;
        toast.info(`Simulasi GPS: ${hasil.labelJarak} (${hasil.statusInsentif}).`);
    }

    function bukaKamera(target: TargetKameraAbsensi): void {
        targetKamera.value = target;
        modalKameraTerbuka.value = true;
    }

    function tanganiFotoTersimpan(dataUrl: string): void {
        const jam = formatJamSekarang();
        if (targetKamera.value === 'checkin') {
            sesiPengajar.value.dokumentasi.fotoMasuk = dataUrl;
            sesiPengajar.value.dokumentasi.waktuFotoMasuk = jam;
            toast.success(`Foto diri check-in tertangkap (${jam} WIB).`);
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
        if (!sesiPengajar.value.dokumentasi.fotoMasuk) {
            toast.error('Ambil foto diri via Live Camera terlebih dahulu sebelum Check-in.');
            return;
        }

        const jamMasuk = sesiPengajar.value.dokumentasi.waktuFotoMasuk ?? formatJamSekarang();
        sesiPengajar.value.jamMasuk = jamMasuk;
        sesiPengajar.value.sudahCheckIn = true;

        // Sinkronkan ke data monitoring Admin secara langsung
        const nominal =
            sesiPengajar.value.statusInsentif === 'Berinsentif'
                ? konfigurasiMap.value.nominalInsentifStandar
                : 0;

        const absensiTerkini = daftarAbsensi.value.find(
            (a) => a.pengajarId === penggunaAktif.value.pengajarId,
        );
        if (absensiTerkini && sekolahUtamaAktif.value) {
            absensiTerkini.sekolahId = sekolahUtamaAktif.value.id;
            absensiTerkini.namaSekolah = sekolahUtamaAktif.value.nama;
            absensiTerkini.sekolahKeduaId = sekolahKeduaAktif.value?.id ?? null;
            absensiTerkini.namaSekolahKedua = sekolahKeduaAktif.value?.nama ?? null;
            absensiTerkini.jamMasuk = jamMasuk;
            absensiTerkini.statusGps = sesiPengajar.value.statusGps;
            absensiTerkini.jarakKantorMeter = sesiPengajar.value.jarakKantorMeter ?? 112;
            absensiTerkini.statusInsentif = sesiPengajar.value.statusInsentif;
            absensiTerkini.nominalInsentif = nominal;
            absensiTerkini.modaTransportasi = sesiPengajar.value.modaTransportasi;
            absensiTerkini.dokumentasi = { ...sesiPengajar.value.dokumentasi };
        }

        toast.success(
            'Check-in tersimpan! Lanjutkan ambil 2 foto dokumentasi kegiatan & lokasi sekolah.',
        );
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
        pesanGps,
        modalKameraTerbuka,
        targetKamera,
        judulModalKamera,
        facingModeKamera,
        pilihSekolahUtama,
        pilihSekolahKedua,
        pilihModaTransportasi,
        cekOpenGps,
        simulasiGpsRadius,
        bukaKamera,
        tanganiFotoTersimpan,
        simpanCheckIn,
        lanjutKePenilaianMurid,
    };
}
