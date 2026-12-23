<script setup lang="ts">
import { AlertCircle, Camera, Check, RefreshCw, RotateCcw, SwitchCamera, Upload, X } from '@lucide/vue';
import { onBeforeUnmount, ref, watch } from 'vue';
import { kompresFileGambar, tangkapDanKompresFoto } from '@/lib/kompresFoto';

/**
 * KameraLiveModal.vue:
 * - Untuk Check-in & Check-out: izinkanUploadFile WAJIB false (Live Camera Only via getUserMedia).
 * - Untuk Dokumentasi Kegiatan: izinkanUploadFile dapat diset true untuk opsi pilih gambar dari perangkat.
 */
const props = withDefaults(
    defineProps<{
        terbuka: boolean;
        judul?: string;
        deskripsi?: string;
        facingModeAwal?: 'user' | 'environment';
        izinkanUploadFile?: boolean;
    }>(),
    {
        judul: 'Ambil Foto Langsung',
        deskripsi: 'Gunakan kamera langsung untuk verifikasi kehadiran SparkLab.',
        facingModeAwal: 'user',
        izinkanUploadFile: false,
    },
);

const emit = defineEmits<{
    tutup: [];
    fotoTersimpan: [dataUrl: string, ukuranKb: number];
}>();

const videoRef = ref<HTMLVideoElement | null>(null);
const streamAktif = ref<MediaStream | null>(null);
const facingModeAktif = ref<'user' | 'environment'>(props.facingModeAwal);
const sedangMemuat = ref(false);
const pesanError = ref<string | null>(null);
const pratinjauFoto = ref<string | null>(null);
const ukuranFotoKb = ref(0);
const inputFileRef = ref<HTMLInputElement | null>(null);

async function tanganiPilihFileDokumentasi(event: Event): Promise<void> {
    if (!props.izinkanUploadFile) return;
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;
    try {
        const hasil = await kompresFileGambar(file, {
            lebarMaksimal: 960,
            tinggiMaksimal: 720,
            kualitasJpeg: 0.78,
        });
        hentikanKamera();
        pesanError.value = null;
        pratinjauFoto.value = hasil.dataUrl;
        ukuranFotoKb.value = hasil.estimasiKb;
    } catch {
        pesanError.value = 'Gagal memproses file gambar yang dipilih.';
    } finally {
        target.value = '';
    }
}

function hentikanKamera(): void {
    if (streamAktif.value) {
        for (const track of streamAktif.value.getTracks()) {
            track.stop();
        }
        streamAktif.value = null;
    }
    if (videoRef.value) {
        videoRef.value.srcObject = null;
    }
}

async function mulaiKamera(): Promise<void> {
    hentikanKamera();
    pesanError.value = null;
    pratinjauFoto.value = null;

    if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
    ) {
        pesanError.value =
            'Browser atau perangkat ini tidak mendukung akses kamera langsung (getUserMedia).';
        return;
    }

    sedangMemuat.value = true;
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { ideal: facingModeAktif.value },
                width: { ideal: 1280 },
                height: { ideal: 720 },
            },
            audio: false,
        });
        streamAktif.value = stream;
        if (videoRef.value) {
            videoRef.value.srcObject = stream;
            await videoRef.value.play();
        }
    } catch (err) {
        const namaError = err instanceof DOMException ? err.name : '';
        if (namaError === 'NotAllowedError' || namaError === 'PermissionDeniedError') {
            pesanError.value =
                'Izin kamera ditolak. Aktifkan izin kamera pada pengaturan browser untuk melanjutkan presensi.';
        } else if (namaError === 'NotFoundError' || namaError === 'DevicesNotFoundError') {
            pesanError.value =
                'Perangkat kamera tidak ditemukan. Pastikan kamera terhubung dan tidak sedang digunakan aplikasi lain.';
        } else {
            pesanError.value =
                'Gagal membuka kamera langsung. Periksa izin perangkat lalu coba muat ulang kamera.';
        }
    } finally {
        sedangMemuat.value = false;
    }
}

function ambilGambar(): void {
    if (!videoRef.value || !streamAktif.value) return;
    try {
        const hasil = tangkapDanKompresFoto(videoRef.value, {
            lebarMaksimal: 960,
            tinggiMaksimal: 720,
            kualitasJpeg: 0.78,
            cerminHorizontal: facingModeAktif.value === 'user',
        });
        pratinjauFoto.value = hasil.dataUrl;
        ukuranFotoKb.value = hasil.estimasiKb;
        hentikanKamera();
    } catch {
        pesanError.value = 'Gagal memproses hasil tangkapan kamera.';
    }
}

async function balikKamera(): Promise<void> {
    facingModeAktif.value =
        facingModeAktif.value === 'user' ? 'environment' : 'user';
    await mulaiKamera();
}

function gunakanFoto(): void {
    if (!pratinjauFoto.value) return;
    const hasil = pratinjauFoto.value;
    const kb = ukuranFotoKb.value;
    hentikanKamera();
    emit('fotoTersimpan', hasil, kb);
    emit('tutup');
}

function tutupModal(): void {
    hentikanKamera();
    pratinjauFoto.value = null;
    pesanError.value = null;
    emit('tutup');
}

watch(
    () => props.terbuka,
    async (buka) => {
        if (buka) {
            facingModeAktif.value = props.facingModeAwal;
            await mulaiKamera();
        } else {
            hentikanKamera();
        }
    },
);

onBeforeUnmount(() => {
    hentikanKamera();
});
</script>

<template>
    <Teleport to="body">
        <Transition name="spark-lipat">
            <div
                v-if="terbuka"
                class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                :aria-label="judul"
            >
                <div
                    class="flex w-full max-w-lg flex-col overflow-hidden rounded-[26px] bg-white shadow-2xl dark:bg-slate-900"
                >
                    <!-- Header Modal -->
                    <div
                        class="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800"
                    >
                        <div>
                            <h3 class="text-base font-bold text-[#001b3b] dark:text-white">
                                {{ judul }}
                            </h3>
                            <p class="mt-0.5 text-xs text-[#687d97] dark:text-slate-400">
                                {{ deskripsi }}
                            </p>
                        </div>
                        <button
                            type="button"
                            class="spark-tekan flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                            aria-label="Tutup kamera"
                            @click="tutupModal"
                        >
                            <X class="size-4" />
                        </button>
                    </div>

                    <!-- Viewport Kamera / Pratinjau -->
                    <div class="relative aspect-[4/3] w-full bg-slate-950">
                        <!-- Live Video Stream -->
                        <video
                            v-show="!pratinjauFoto && !pesanError"
                            ref="videoRef"
                            autoplay
                            playsinline
                            muted
                            class="size-full object-cover"
                            :class="{ '-scale-x-100': facingModeAktif === 'user' }"
                        />

                        <!-- Pratinjau Hasil Foto -->
                        <img
                            v-if="pratinjauFoto"
                            :src="pratinjauFoto"
                            alt="Pratinjau foto kamera langsung"
                            class="size-full object-cover"
                        />

                        <!-- Overlay Loading -->
                        <div
                            v-if="sedangMemuat"
                            class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/75 text-white"
                        >
                            <RefreshCw class="size-7 animate-spin text-[#075eff]" />
                            <p class="text-xs font-medium">Menghubungkan kamera langsung...</p>
                        </div>

                        <!-- Overlay Error Izin / Perangkat (TANPA fallback upload galeri) -->
                        <div
                            v-if="pesanError"
                            class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white"
                        >
                            <div
                                class="flex size-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-400"
                            >
                                <AlertCircle class="size-6" />
                            </div>
                            <p class="max-w-sm text-xs leading-relaxed text-slate-200">
                                {{ pesanError }}
                            </p>
                            <button
                                type="button"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#075eff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0048cb]"
                                @click="mulaiKamera"
                            >
                                <RefreshCw class="size-3.5" />
                                Coba Buka Kamera Lagi
                            </button>
                        </div>

                        <!-- Badge Live Camera Only (Hanya untuk Check-in & Check-out, disembunyikan saat izinkanUploadFile aktif) -->
                        <div
                            v-if="!izinkanUploadFile"
                            class="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
                        >
                            <span class="size-2 animate-pulse rounded-full bg-emerald-400" />
                            <span>Live Camera Only</span>
                        </div>
                    </div>

                    <!-- Kontrol Aksi Bawah -->
                    <div class="flex items-center justify-between gap-3 px-5 py-4">
                        <template v-if="!pratinjauFoto">
                            <div class="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f0f3ff] px-3.5 py-2 text-xs font-semibold text-[#001b3b] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-slate-200"
                                    :disabled="sedangMemuat || Boolean(pesanError)"
                                    @click="balikKamera"
                                >
                                    <SwitchCamera class="size-4" />
                                    <span>Ganti Kamera</span>
                                </button>

                                <!-- Opsi Upload File HANYA muncul khusus Dokumentasi Kegiatan (izinkanUploadFile === true) -->
                                <template v-if="izinkanUploadFile">
                                    <input
                                        ref="inputFileRef"
                                        type="file"
                                        accept="image/*"
                                        class="hidden"
                                        @change="tanganiPilihFileDokumentasi"
                                    />
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-200"
                                        @click="inputFileRef?.click()"
                                    >
                                        <Upload class="size-4" />
                                        <span>Pilih File</span>
                                    </button>
                                </template>
                            </div>

                            <button
                                type="button"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0048cb] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#075eff] disabled:cursor-not-allowed disabled:opacity-50"
                                :disabled="sedangMemuat || Boolean(pesanError) || !streamAktif"
                                @click="ambilGambar"
                            >
                                <Camera class="size-4" />
                                <span>Jepret Foto</span>
                            </button>
                        </template>

                        <template v-else>
                            <button
                                type="button"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-[#001b3b] hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                                @click="mulaiKamera"
                            >
                                <RotateCcw class="size-4" />
                                <span>Ulangi</span>
                            </button>

                            <button
                                type="button"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#008c26] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-700"
                                @click="gunakanFoto"
                            >
                                <Check class="size-4" />
                                <span>Gunakan Foto ({{ ukuranFotoKb }} KB)</span>
                            </button>
                        </template>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
