<script setup lang="ts">
import { ShieldCheck, Sparkles, UserCheck } from '@lucide/vue';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useAppearance } from '@/composables/useAppearance';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';

const { masukBypass } = useNavigasiSparklab();
const { updateAppearance } = useAppearance();

const peranPilihan = ref<'pengajar' | 'admin'>('pengajar');
const adalahDesktop = ref(false);
const videoGagalDimuat = ref(false);

const videoPreviewUrl =
    'https://res.cloudinary.com/czuotc2j/video/upload/v1797367987/IMG_9191.mp4';

let mediaDesktop: MediaQueryList | null = null;

function perbaruiStatusDesktop(): void {
    adalahDesktop.value = Boolean(mediaDesktop?.matches);
}

onMounted(() => {
    // Halaman Login selalu konsisten Light Mode (meski sebelumnya user pakai Dark Mode lalu logout)
    updateAppearance('light');
    if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('dark');
    }

    // Muat video hanya pada viewport desktop (>= 1024px) agar tidak memboroskan kuota HP/Tablet
    if (typeof window !== 'undefined') {
        mediaDesktop = window.matchMedia('(min-width: 1024px)');
        perbaruiStatusDesktop();
        mediaDesktop.addEventListener('change', perbaruiStatusDesktop);
    }
});

onBeforeUnmount(() => {
    mediaDesktop?.removeEventListener('change', perbaruiStatusDesktop);
});

function tanganiMasukGoogle(peran?: 'admin' | 'pengajar'): void {
    const targetPeran = peran ?? peranPilihan.value;
    const emailDemo =
        targetPeran === 'admin'
            ? 'admin@sparklab.id'
            : 'muhammad.mahmood@sparklab.id';
    toast.success(
        `Masuk dengan Google berhasil (${targetPeran === 'admin' ? 'Admin' : 'Pengajar'}).`,
    );
    masukBypass(targetPeran, emailDemo);
}
</script>

<template>
    <div
        class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7fe] p-4 text-[#191b24] sm:p-6"
    >
        <!-- Dekorasi Gelombang Figma -->
        <img
            src="/images/figma/bg-wave-1.svg"
            alt=""
            aria-hidden="true"
            class="pointer-events-none fixed top-0 left-0 z-0 h-full w-auto opacity-30"
        />

        <!-- Container Utama: Ramping di Mobile/Tablet (max-w-md), Split 2 Kolom di Desktop (lg:max-w-[1060px]) -->
        <div
            class="relative z-10 grid w-full max-w-md grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0px_20px_60px_rgba(13,38,82,0.1)] lg:h-[600px] lg:max-w-[1060px] lg:grid-cols-12 lg:rounded-[32px] lg:bg-[#f4f7fe] lg:shadow-[0px_20px_60px_rgba(13,38,82,0.12)]"
        >
            <!-- Panel Kiri: Video Preview Cloudinary (Hanya dimuat di Desktop >= 1024px + Fallback Offline) -->
            <div
                class="relative hidden overflow-hidden rounded-[20px] bg-gradient-to-br from-[#00164d] via-[#003594] to-[#000813] p-5 lg:col-span-6 lg:m-4 lg:flex lg:items-center lg:justify-center"
            >
                <div
                    class="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#075eff]/35 blur-3xl"
                />
                <div
                    class="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#4318ff]/30 blur-3xl"
                />

                <!-- Frame Video Preview + Fallback Offline -->
                <div
                    class="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[16px] border border-white/15 bg-gradient-to-br from-[#02173e] via-[#073a9b] to-[#000c24] shadow-2xl"
                >
                    <!-- Fallback Visual (tampil saat video loading atau jaringan offline) -->
                    <div
                        class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-white"
                    >
                        <div
                            class="flex size-20 items-center justify-center rounded-3xl bg-white/95 p-3 shadow-xl"
                        >
                            <img
                                src="/images/logo-sparklab.png"
                                alt="SparkLab"
                                class="size-full object-contain"
                            />
                        </div>
                        <p class="text-lg font-bold tracking-tight">SparkLab Attendance</p>
                        <p class="max-w-xs text-xs leading-relaxed text-blue-100/85">
                            Sistem absensi live camera, validasi radius GPS, dan penilaian murid
                            terpadu untuk tim pengajar SparkLab.
                        </p>
                    </div>

                    <video
                        v-if="adalahDesktop && !videoGagalDimuat"
                        autoplay
                        loop
                        muted
                        playsinline
                        class="relative z-10 h-full w-full object-cover"
                        @error="videoGagalDimuat = true"
                    >
                        <source
                            :src="videoPreviewUrl"
                            type="video/mp4"
                            @error="videoGagalDimuat = true"
                        />
                    </video>
                </div>
            </div>

            <!-- Panel Kanan: Direct Sign-In with Google -->
            <div
                class="flex flex-col justify-center px-6 py-8 sm:px-8 sm:py-10 lg:col-span-6 lg:px-12"
            >
                <!-- Header Logo SparkLab -->
                <div class="mb-6 flex flex-col items-center text-center">
                    <div class="mb-3 flex items-center justify-center">
                        <img
                            src="/images/logo-sparklab.png"
                            alt="Logo SparkLab"
                            class="h-14 w-auto object-contain sm:h-16"
                        />
                    </div>

                    <span
                        class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#e8f0ff] px-3 py-1 text-[11px] font-bold tracking-wide text-[#0048cb]"
                    >
                        <Sparkles class="size-3.5" />
                        <span>Satu Kali Klik untuk Masuk</span>
                    </span>

                    <h1
                        class="text-2xl leading-tight font-bold tracking-[-0.4px] text-[#1b2559] sm:text-[28px]"
                    >
                        Masuk dengan Google
                    </h1>
                    <p
                        class="mt-2 max-w-sm text-xs leading-relaxed text-[#475569] sm:text-sm"
                    >
                        Tidak perlu mengisi email atau kata sandi. Gunakan akun Google SparkLab
                        Anda untuk langsung memulai aktivitas hari ini.
                    </p>
                </div>

                <!-- Card Sign-In Google -->
                <div
                    class="flex flex-col gap-4 rounded-[22px] border border-[#cbd5e1]/60 bg-white p-5 shadow-[0px_8px_24px_rgba(13,38,82,0.06)]"
                >
                    <!-- Pilihan Akun Role Demo (1-klik) -->
                    <div class="flex flex-col gap-1.5">
                        <span
                            class="text-center text-[11px] font-semibold tracking-wide text-[#64748b] uppercase"
                        >
                            Pilih Peran Akun Google
                        </span>
                        <div class="grid grid-cols-2 gap-2 rounded-2xl bg-[#f1f5f9] p-1">
                            <button
                                type="button"
                                class="spark-tekan flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all"
                                :class="
                                    peranPilihan === 'pengajar'
                                        ? 'bg-white text-[#0048cb] shadow-xs'
                                        : 'text-[#64748b] hover:text-[#1b2559]'
                                "
                                @click="peranPilihan = 'pengajar'"
                            >
                                <UserCheck class="size-3.5" />
                                <span>Pengajar</span>
                            </button>
                            <button
                                type="button"
                                class="spark-tekan flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all"
                                :class="
                                    peranPilihan === 'admin'
                                        ? 'bg-white text-[#0048cb] shadow-xs'
                                        : 'text-[#64748b] hover:text-[#1b2559]'
                                "
                                @click="peranPilihan = 'admin'"
                            >
                                <ShieldCheck class="size-3.5" />
                                <span>Admin</span>
                            </button>
                        </div>
                    </div>

                    <!-- Tombol Utama: Sign In with Google -->
                    <button
                        type="button"
                        class="spark-tekan flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-[14px] bg-[#075eff] px-4 text-sm font-bold text-white shadow-[0px_8px_20px_rgba(7,94,255,0.28)] transition-all hover:bg-[#0048cb]"
                        @click="tanganiMasukGoogle()"
                    >
                        <span
                            class="flex size-7 items-center justify-center rounded-full bg-white shadow-xs"
                        >
                            <img
                                src="/images/figma/google-logo.png"
                                alt="Google"
                                class="size-4 object-contain"
                            />
                        </span>
                        <span>
                            Masuk dengan Google ({{
                                peranPilihan === 'admin' ? 'Admin' : 'Pengajar'
                            }})
                        </span>
                    </button>

                    <p class="text-center text-[11px] leading-relaxed text-[#64748b]">
                        Satu kali klik langsung terhubung ke dashboard
                        {{ peranPilihan === 'admin' ? 'Admin' : 'Pengajar' }} tanpa perlu mengisi
                        formulir.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
