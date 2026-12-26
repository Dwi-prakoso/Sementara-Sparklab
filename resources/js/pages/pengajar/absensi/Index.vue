<script setup lang="ts">
import {
    AlertTriangle,
    ArrowRight,
    Building2,
    Camera,
    CheckCircle2,
    LogOut,
    RefreshCw,
    Upload,
} from '@lucide/vue';
import { computed, defineAsyncComponent, onMounted, ref } from 'vue';
import { toast } from 'vue-sonner';
import PemilihSekolah from '@/components/repetitif/PemilihSekolah.vue';
import LayoutPengajar from '@/layouts/LayoutPengajar.vue';
import { formatJarakMeter } from '@/lib/hitungRadius';
import { kompresFileGambar } from '@/lib/kompresFoto';
import { useCheckinAbsensi } from '@/pages/pengajar/absensi/useCheckinAbsensi';

const KameraLiveModal = defineAsyncComponent(
    () => import('@/components/widget/KameraLiveModal.vue'),
);

const {
    konfigurasiMap,
    daftarSekolah,
    sesiPengajar,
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
    bukaKamera,
    bukaKameraCheckoutKantor,
    tanganiFotoTersimpan,
    simpanCheckIn,
    lanjutKePenilaianMurid,
} = useCheckinAbsensi();

const inputFileKegiatanRef = ref<HTMLInputElement | null>(null);
const inputFileLokasiRef = ref<HTMLInputElement | null>(null);

const tanggalHariIniSingkat = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
}).format(new Date());

// Geser posisi pin radar secara proporsional mengikuti jarak/koordinat GPS aktual
const gayaPosisiPinGps = computed(() => {
    const koordinat = sesiPengajar.value.koordinatTerkini;
    if (!koordinat) return { transform: 'translate(0px, 0px)' };
    const deltaLat = koordinat.latitude - konfigurasiMap.value.latitudeKantor;
    const deltaLng = koordinat.longitude - konfigurasiMap.value.longitudeKantor;
    const offsetX = Math.max(-72, Math.min(72, Math.round(deltaLng * 4500)));
    const offsetY = Math.max(-32, Math.min(32, Math.round(-deltaLat * 4500)));
    return { transform: `translate(${offsetX}px, ${offsetY}px)` };
});

async function unggahFotoDokumentasi(
    slot: 'kegiatan' | 'lokasiSekolah',
    event: Event,
): Promise<void> {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;
    try {
        const hasil = await kompresFileGambar(file, {
            lebarMaksimal: 960,
            tinggiMaksimal: 720,
            kualitasJpeg: 0.78,
        });
        if (slot === 'kegiatan') {
            sesiPengajar.value.dokumentasi.fotoKegiatanBelajar = hasil.dataUrl;
            toast.success(`Foto kegiatan belajar diunggah (${hasil.estimasiKb} KB).`);
        } else {
            sesiPengajar.value.dokumentasi.fotoLokasiSekolah = hasil.dataUrl;
            toast.success(`Foto lokasi sekolah diunggah (${hasil.estimasiKb} KB).`);
        }
        if (
            sesiPengajar.value.dokumentasi.fotoKegiatanBelajar &&
            sesiPengajar.value.dokumentasi.fotoLokasiSekolah
        ) {
            sesiPengajar.value.sudahDokumentasi = true;
        }
    } catch {
        toast.error('Gagal mengompres file gambar yang dipilih.');
    } finally {
        target.value = '';
    }
}

onMounted(() => {
    if (!sesiPengajar.value.koordinatTerkini) {
        cekOpenGps();
    }
});
</script>

<template>
    <LayoutPengajar
        judul-header="Absensi"
        @klik-fab-kamera="bukaKamera(sesiPengajar.sudahCheckIn ? 'kegiatan' : 'checkin')"
    >
        <div class="flex flex-col gap-5">
            <!-- 1. Black Header Banner Card (Figma 401:347) -->
            <section
                class="rounded-[24px] border border-[#dee8ff]/60 bg-black p-5 text-white shadow-md"
            >
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-bold tracking-[0.55px] text-white uppercase">
                        SESI MENGAJAR HARI INI
                    </span>
                    <span
                        class="rounded-full bg-[#0048cb] px-2.5 py-0.5 text-[12px] font-light text-white"
                    >
                        {{ tanggalHariIniSingkat }}
                    </span>
                </div>
                <h1 class="mt-1 text-[20px] leading-[26px] font-bold tracking-[-0.3px] text-white">
                    Check-in Mengajar
                </h1>
            </section>

            <!-- Status Ke-4: Banner Peringatan Jika Absensi Kemarin Belum Selesai / Menunggu Koreksi Admin -->
            <section
                v-if="sesiPengajar.adaAbsensiKemarinTertunda"
                class="flex items-start gap-3 rounded-[20px] border border-amber-400/60 bg-amber-50 p-4 text-amber-950 shadow-xs dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100"
            >
                <AlertTriangle class="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                    <p class="text-xs font-bold uppercase tracking-wide">
                        Absensi Kemarin Menunggu Koreksi Admin
                    </p>
                    <p class="mt-0.5 text-xs leading-relaxed opacity-90">
                        Sesi kemarin belum selesai Check-out sehingga Check-in hari ini terkunci
                        sementara sampai Admin menutup &amp; mengoreksi jam absensi kemarin.
                    </p>
                </div>
            </section>

            <!-- 2. Blue Gradient Assignment Setup Card (Figma 428:287) -->
            <section
                class="spark-pengajar-setup-biru rounded-[24px] border border-[#dee8ff]/60 p-4"
            >
                <PemilihSekolah
                    :daftar-sekolah="daftarSekolah"
                    :jenis-kegiatan="sesiPengajar.jenisKegiatan"
                    :sekolah-utama-id="sesiPengajar.sekolahUtamaId"
                    :sekolah-kedua-id="sesiPengajar.sekolahKeduaId"
                    :moda-transportasi="sesiPengajar.modaTransportasi"
                    :pada-latar-biru="true"
                    @update:jenis-kegiatan="pilihJenisKegiatan"
                    @update:sekolah-utama-id="pilihSekolahUtama"
                    @update:sekolah-kedua-id="pilihSekolahKedua"
                    @update:moda-transportasi="pilihModaTransportasi"
                />
            </section>

            <!-- 3. Geolocation Card (Figma 401:406) -->
            <section
                class="flex flex-col gap-4 rounded-[24px] bg-white/85 p-4 shadow-[0px_2px_8px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:bg-slate-900"
            >
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span
                            class="flex size-3 items-center justify-center rounded-full bg-[#0048cb]/20"
                        >
                            <span class="size-1.5 rounded-full bg-[#0048cb]" />
                        </span>
                        <h2
                            class="text-[11px] font-bold tracking-[0.55px] text-[#001b3b] uppercase dark:text-white"
                        >
                            Validasi Lokasi
                        </h2>
                    </div>

                    <span
                        class="rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.66px]"
                        :class="
                            sesiPengajar.statusInsentif === 'Berinsentif'
                                ? 'bg-[#8ef8b2] text-black'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                        "
                    >
                        {{
                            sesiPengajar.statusInsentif === 'Berinsentif'
                                ? 'Insentif : ya'
                                : 'Non-Insentif'
                        }}
                    </span>
                </div>

                <!-- Map Snippet with Radar Beacon (Klik untuk cek ulang Open GPS) -->
                <button
                    type="button"
                    class="spark-tekan relative flex h-[128px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[12px] bg-[#e7eeff]"
                    title="Klik untuk memperbarui Open GPS"
                    @click="cekOpenGps"
                >
                    <img
                        src="/images/figma/pgj-map-snippet.png"
                        alt="Peta radius kantor"
                        class="absolute inset-0 size-full object-cover"
                    />
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-[#0d1b2e]/60 via-transparent to-transparent"
                    />

                    <!-- Live Radar Beacon (Bergeser mengikuti koordinat GPS aktual) -->
                    <div
                        class="relative z-10 flex items-center justify-center transition-transform duration-500"
                        :style="gayaPosisiPinGps"
                    >
                        <span
                            class="absolute size-12 animate-ping rounded-full"
                            :class="
                                sesiPengajar.statusInsentif === 'Berinsentif'
                                    ? 'bg-[#0048cb]/25'
                                    : 'bg-rose-500/30'
                            "
                        />
                        <span
                            class="absolute size-12 rounded-full"
                            :class="
                                sesiPengajar.statusInsentif === 'Berinsentif'
                                    ? 'bg-[#0048cb]/20'
                                    : 'bg-rose-500/20'
                            "
                        />
                        <span
                            class="relative flex size-8 items-center justify-center rounded-full bg-white shadow-md"
                        >
                            <img
                                src="/images/figma/pgj-gps-pin.svg"
                                alt=""
                                class="size-3.5 object-contain"
                            />
                        </span>
                    </div>

                    <!-- Koordinat Aktual (Kanan Atas) -->
                    <span
                        v-if="sesiPengajar.koordinatTerkini"
                        class="absolute top-2 right-2 z-10 rounded-[6px] bg-[#13233b]/75 px-2 py-0.5 font-mono text-[9px] text-white/90 backdrop-blur-xs"
                    >
                        {{ sesiPengajar.koordinatTerkini.latitude.toFixed(4) }},
                        {{ sesiPengajar.koordinatTerkini.longitude.toFixed(4) }}
                    </span>

                    <!-- Akurasi & Jarak Overlay -->
                    <div
                        class="absolute right-2 bottom-2 left-2 z-10 flex items-center justify-between"
                    >
                        <span
                            class="rounded-[6px] bg-[#13233b]/75 px-2 py-0.5 text-[10px] font-light text-white backdrop-blur-xs"
                        >
                            <template v-if="sesiPengajar.jarakKantorMeter !== null">
                                Jarak: {{ formatJarakMeter(sesiPengajar.jarakKantorMeter) }} ·
                                Akurasi ±{{ sesiPengajar.koordinatTerkini?.akurasiMeter ?? 4 }}m
                            </template>
                            <template v-else>
                                Akurasi GPS: ±4m · Radius {{ konfigurasiMap.radiusInsentifMeter }}m
                            </template>
                        </span>
                        <span class="inline-flex items-center gap-1 text-xs font-bold text-white">
                            <RefreshCw class="size-3.5" :class="{ 'animate-spin': sedangCekGps }" />
                        </span>
                    </div>
                </button>

                <p class="text-[13px] leading-[18px] text-[#687d97] dark:text-slate-400">
                    Cek lokasi dulu sebelum ambil foto. Kamu tetap bisa check-in jika di luar radius
                    dengan label non-insentif.
                </p>

                <p
                    v-if="pesanGps"
                    class="rounded-xl bg-amber-50 p-2.5 text-xs text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                >
                    {{ pesanGps }}
                </p>
            </section>

            <!-- 4. Live Selfie Camera Area (Figma 401:437 — WAJIB LIVE CAMERA ONLY) -->
            <section
                class="flex flex-col gap-3 rounded-[24px] bg-white/85 p-4 shadow-[0px_2px_10px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:bg-slate-900"
            >
                <div class="flex items-center justify-between gap-2">
                    <h2
                        class="text-[16px] font-semibold tracking-[-0.16px] text-[#001b3b] dark:text-white"
                    >
                        Foto Diri di Lokasi
                    </h2>
                    <span
                        class="inline-flex items-center gap-1.5 rounded-full bg-[#001b3b] px-2.5 py-1 text-[11px] font-bold tracking-[0.66px] text-white"
                    >
                        <span class="size-1.5 rounded-full bg-white" />
                        Wajib Live Camera
                    </span>
                </div>

                <!-- Pratinjau Jika Foto Sudah Diambil -->
                <div
                    v-if="sesiPengajar.dokumentasi.fotoMasuk"
                    class="relative aspect-video overflow-hidden rounded-[18px] bg-slate-900"
                >
                    <img
                        :src="sesiPengajar.dokumentasi.fotoMasuk"
                        alt="Foto diri check-in"
                        class="size-full object-cover"
                    />
                    <span
                        class="absolute bottom-2.5 left-2.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white"
                    >
                        Tersimpan · {{ sesiPengajar.dokumentasi.waktuFotoMasuk }} WIB
                    </span>
                </div>

                <!-- Tombol Shutter Bulat 80px (Figma 401:462) -->
                <div class="flex flex-col items-center gap-1.5 py-2">
                    <button
                        type="button"
                        class="spark-tekan flex size-[80px] cursor-pointer items-center justify-center rounded-full bg-[#dee8ff] p-1.5 shadow-[0px_8px_12px_rgba(0,72,203,0.25)] transition-transform hover:scale-105"
                        aria-label="Ambil Foto Diri"
                        @click="bukaKamera('checkin')"
                    >
                        <span
                            class="flex size-full items-center justify-center rounded-full bg-white"
                        >
                            <span
                                class="flex size-[48px] items-center justify-center rounded-full bg-[#0048cb] shadow-xs"
                            >
                                <img
                                    src="/images/figma/pgj-fab-cam.svg"
                                    alt=""
                                    class="size-5 object-contain"
                                />
                            </span>
                        </span>
                    </button>
                    <p class="text-[16px] font-semibold text-[#001b3b] dark:text-white">
                        {{
                            sesiPengajar.dokumentasi.fotoMasuk
                                ? 'Ambil Ulang Foto Diri'
                                : 'Ambil Foto Diri'
                        }}
                    </p>
                    <p class="text-center text-[12px] font-light text-[#687d97] dark:text-slate-400">
                        Pastikan pencahayaan terang dan seragam terlihat rapi
                    </p>
                </div>
            </section>

            <!-- 5. Final Submission CTA (Loading Anti-Dobel Klik + Kunci Status Ke-4) -->
            <div v-if="!sesiPengajar.sudahCheckIn" class="flex flex-col gap-2.5">
                <button
                    type="button"
                    :disabled="sedangSubmitCheckIn || sesiPengajar.adaAbsensiKemarinTertunda"
                    class="spark-tekan flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-[20px] bg-black p-4 text-center text-[15px] leading-[22px] font-semibold tracking-[-0.16px] text-white shadow-[0px_4px_4px_rgba(0,0,0,0.33)] transition-colors hover:bg-[#001b3b] disabled:cursor-not-allowed disabled:opacity-50"
                    @click="simpanCheckIn"
                >
                    <template v-if="sesiPengajar.adaAbsensiKemarinTertunda">
                        Check-in Terkunci (Menunggu Koreksi Admin)
                    </template>
                    <template v-else-if="sedangSubmitCheckIn">
                        Menyimpan Check-in...
                    </template>
                    <template v-else-if="sesiPengajar.jenisKegiatan === 'office_only'">
                        Simpan Check-in Kantor (Office Only)
                    </template>
                    <template v-else>
                        Simpan Check-in &amp; Lanjut ke Dokumentasi
                    </template>
                </button>
                <p class="text-center text-[12px] font-light text-[#080808] dark:text-slate-400">
                    Data kehadiran dilengkapi UUID unik anti-dobel &amp; tersinkronisasi ke insentif SparkLab.
                </p>
            </div>

            <!-- 6A. Mode Office Only: Check-out Langsung Tanpa Penilaian Murid -->
            <Transition name="spark-lipat">
                <section
                    v-if="sesiPengajar.sudahCheckIn && sesiPengajar.jenisKegiatan === 'office_only'"
                    class="spark-glass flex flex-col gap-4 rounded-[24px] border border-[#075eff]/35 p-5 shadow-md"
                >
                    <div class="flex items-center gap-3 text-[#0048cb] dark:text-blue-400">
                        <div class="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#e8f0ff] dark:bg-blue-500/20">
                            <Building2 class="size-5" />
                        </div>
                        <div>
                            <h2 class="text-sm font-bold text-[#001b3b] dark:text-white">
                                Check-in Kantor Aktif ({{ sesiPengajar.jamMasuk }} WIB)
                            </h2>
                            <p class="text-xs text-[#687d97] dark:text-slate-400">
                                Kegiatan <strong>Office Only</strong> tidak memerlukan foto sekolah maupun penilaian murid.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        :disabled="sedangCekGpsCheckout || sedangSubmitCheckout || sesiPengajar.sudahCheckOut"
                        class="spark-tekan flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-[18px] bg-[#0048cb] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#075eff] disabled:cursor-not-allowed disabled:opacity-55"
                        @click="bukaKameraCheckoutKantor"
                    >
                        <LogOut class="size-4" />
                        <span v-if="sesiPengajar.sudahCheckOut">
                            Sesi Kantor Selesai ({{ sesiPengajar.jamPulang }} WIB)
                        </span>
                        <span v-else-if="sedangCekGpsCheckout">
                            Memvalidasi GPS Terbaru...
                        </span>
                        <span v-else>
                            Check-out Kantor Sekarang (GPS + Live Camera)
                        </span>
                    </button>
                </section>
            </Transition>

            <!-- 6B. Alur 2 Foto Dokumentasi (Aktif Setelah Check-in Khusus Mengajar Sekolah) -->
            <Transition name="spark-lipat">
                <section
                    v-if="sesiPengajar.sudahCheckIn && sesiPengajar.jenisKegiatan === 'school_visit'"
                    class="spark-glass flex flex-col gap-4 rounded-[24px] border border-emerald-500/35 p-4 shadow-md"
                >
                    <div class="flex items-center gap-2 text-[#006236] dark:text-emerald-400">
                        <CheckCircle2 class="size-5" />
                        <div>
                            <h2 class="text-sm font-bold">
                                Check-in Berhasil ({{ sesiPengajar.jamMasuk }} WIB)
                            </h2>
                            <p class="text-xs text-[#687d97] dark:text-slate-400">
                                Lengkapi 2 foto dokumentasi menggunakan kamera belakang.
                            </p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div class="flex flex-col gap-2 rounded-2xl bg-[#f0f3ff] p-3 dark:bg-slate-800">
                            <p class="text-xs font-bold text-[#001b3b] dark:text-white">
                                1. Kegiatan Belajar
                            </p>
                            <div
                                v-if="sesiPengajar.dokumentasi.fotoKegiatanBelajar"
                                class="aspect-video overflow-hidden rounded-xl"
                            >
                                <img
                                    :src="sesiPengajar.dokumentasi.fotoKegiatanBelajar"
                                    alt="Foto kegiatan belajar"
                                    class="size-full object-cover"
                                />
                            </div>
                            <div class="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    class="spark-tekan flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#0048cb] py-2 text-xs font-semibold text-white hover:bg-[#075eff]"
                                    @click="bukaKamera('kegiatan')"
                                >
                                    <Camera class="size-3.5" />
                                    <span>Kamera</span>
                                </button>
                                <button
                                    type="button"
                                    class="spark-tekan flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-white py-2 text-xs font-semibold text-[#001b3b] shadow-xs hover:bg-[#dee8ff] dark:bg-slate-900 dark:text-slate-200"
                                    @click="inputFileKegiatanRef?.click()"
                                >
                                    <Upload class="size-3.5" />
                                    <span>Pilih File</span>
                                </button>
                                <input
                                    ref="inputFileKegiatanRef"
                                    type="file"
                                    accept="image/*"
                                    class="hidden"
                                    @change="unggahFotoDokumentasi('kegiatan', $event)"
                                />
                            </div>
                        </div>

                        <div class="flex flex-col gap-2 rounded-2xl bg-[#f0f3ff] p-3 dark:bg-slate-800">
                            <p class="text-xs font-bold text-[#001b3b] dark:text-white">
                                2. Lokasi Sekolah
                            </p>
                            <div
                                v-if="sesiPengajar.dokumentasi.fotoLokasiSekolah"
                                class="aspect-video overflow-hidden rounded-xl"
                            >
                                <img
                                    :src="sesiPengajar.dokumentasi.fotoLokasiSekolah"
                                    alt="Foto lokasi sekolah"
                                    class="size-full object-cover"
                                />
                            </div>
                            <div class="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    class="spark-tekan flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#0048cb] py-2 text-xs font-semibold text-white hover:bg-[#075eff]"
                                    @click="bukaKamera('lokasiSekolah')"
                                >
                                    <Camera class="size-3.5" />
                                    <span>Kamera</span>
                                </button>
                                <button
                                    type="button"
                                    class="spark-tekan flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-white py-2 text-xs font-semibold text-[#001b3b] shadow-xs hover:bg-[#dee8ff] dark:bg-slate-900 dark:text-slate-200"
                                    @click="inputFileLokasiRef?.click()"
                                >
                                    <Upload class="size-3.5" />
                                    <span>Pilih File</span>
                                </button>
                                <input
                                    ref="inputFileLokasiRef"
                                    type="file"
                                    accept="image/*"
                                    class="hidden"
                                    @change="unggahFotoDokumentasi('lokasiSekolah', $event)"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        class="spark-tekan flex w-full cursor-pointer items-center justify-center gap-2 rounded-[16px] bg-[#006236] py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
                        @click="lanjutKePenilaianMurid"
                    >
                        <span>Lanjut ke Daftar &amp; Penilaian Murid</span>
                        <ArrowRight class="size-4" />
                    </button>
                </section>
            </Transition>
        </div>

        <!-- Check-in & Check-out Kantor: WAJIB Live Camera Only (izinkanUploadFile = false); Dokumentasi: izinkanUploadFile = true -->
        <KameraLiveModal
            :terbuka="modalKameraTerbuka"
            :judul="judulModalKamera"
            :facing-mode-awal="facingModeKamera"
            :izinkan-upload-file="targetKamera !== 'checkin' && targetKamera !== 'checkoutKantor'"
            @tutup="modalKameraTerbuka = false"
            @foto-tersimpan="tanganiFotoTersimpan"
        />
    </LayoutPengajar>
</template>
