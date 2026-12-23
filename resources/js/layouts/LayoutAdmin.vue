<script setup lang="ts">
import { LogOut, Moon, Sun, Users } from '@lucide/vue';
import { ref } from 'vue';
import { useAppearance } from '@/composables/useAppearance';
import { useNavigasiSparklab, type RuteSparklab } from '@/composables/useNavigasiSparklab';

withDefaults(
    defineProps<{
        judulHalaman: string;
        subjudulHalaman?: string;
    }>(),
    {
        subjudulHalaman: '',
    },
);

const {
    ruteAktif,
    penggunaAktif,
    navigasiKe,
    masukBypass,
    keluarKeMasuk,
} = useNavigasiSparklab();
const { resolvedAppearance, updateAppearance } = useAppearance();

const menuProfilTerbuka = ref(false);

const tanggalHariIniAdmin = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
}).format(new Date());

const tabNavigasi: { label: string; rute: RuteSparklab }[] = [
    { label: 'Dashboard', rute: '/admin/dashboard' },
    { label: 'Pengajar', rute: '/admin/pengajar' },
    { label: 'Murid', rute: '/admin/murid' },
    { label: 'Finance', rute: '/admin/finance' },
    { label: 'Modul', rute: '/admin/modul' },
];

function toggleTema(): void {
    updateAppearance(resolvedAppearance.value === 'dark' ? 'light' : 'dark');
}
</script>

<template>
    <div
        class="relative min-h-screen w-full overflow-x-hidden bg-[#f4f7fe] text-[#1b2559] transition-colors dark:bg-slate-950 dark:text-slate-100"
    >
        <!-- Background Admin Baru (75% Opacity) -->
        <img
            src="/images/bg-admin-sparklab.jpg"
            alt=""
            aria-hidden="true"
            class="pointer-events-none fixed inset-0 z-0 size-full object-cover opacity-75 dark:opacity-20"
        />

        <div class="relative z-10 mx-auto w-full max-w-[1360px] px-4 pt-4 pb-10 sm:px-6 lg:px-8">
            <!-- Top Pill Navbar (Proporsional untuk laptop 1280px-1440px) -->
            <header class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <!-- Kiri: Logo SparkLab (Lebih besar setelah Global Search dihapus) -->
                <div class="flex min-w-0 items-center">
                    <button
                        type="button"
                        class="spark-tekan shrink-0 cursor-pointer"
                        title="SparkLab Admin"
                        @click="navigasiKe('/admin/dashboard')"
                    >
                        <img
                            src="/images/logo-sparklab.png"
                            alt="Logo SparkLab"
                            class="h-10 w-auto object-contain sm:h-11"
                        />
                    </button>
                </div>

                <!-- Tengah: Pill Navigasi Putih (5 Menu: Dashboard, Pengajar, Murid, Finance, Modul) -->
                <nav
                    aria-label="Navigasi Admin"
                    class="flex h-[48px] items-center justify-center rounded-full bg-white p-1.5 shadow-[0px_4px_16px_rgba(13,38,82,0.06)] lg:w-[520px] xl:w-[560px] dark:bg-slate-900"
                >
                    <button
                        v-for="tab in tabNavigasi"
                        :key="tab.rute"
                        type="button"
                        class="spark-tekan flex h-[36px] flex-1 cursor-pointer items-center justify-center rounded-full px-3 text-sm font-semibold transition-all sm:text-[15px]"
                        :class="
                            ruteAktif === tab.rute
                                ? 'bg-[#075eff] text-white shadow-[0px_4px_12px_rgba(7,94,255,0.28)]'
                                : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                        "
                        @click="navigasiKe(tab.rute)"
                    >
                        {{ tab.label }}
                    </button>
                </nav>

                <!-- Kanan: Tema & Profil Admin (Tombol Settings dipindah ke halaman Finance) -->
                <div class="flex shrink-0 items-center justify-end gap-2">
                    <button
                        type="button"
                        class="spark-tekan flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1b2559] shadow-xs transition-colors hover:bg-[#f0f3ff] sm:size-10 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        :title="resolvedAppearance === 'dark' ? 'Mode Terang' : 'Mode Gelap'"
                        @click="toggleTema"
                    >
                        <Sun v-if="resolvedAppearance === 'dark'" class="size-4 text-amber-400" />
                        <Moon v-else class="size-4" />
                    </button>

                    <!-- Menu Profil -->
                    <div class="relative">
                        <button
                            type="button"
                            class="spark-tekan flex size-9 cursor-pointer items-center justify-center rounded-full bg-white shadow-xs transition-transform hover:scale-105 sm:size-10 dark:bg-slate-800 dark:ring-1 dark:ring-slate-700"
                            title="Akun Admin"
                            @click="menuProfilTerbuka = !menuProfilTerbuka"
                        >
                            <img
                                src="/images/figma/ikon-profile.svg"
                                alt="Profil Admin"
                                class="size-6 object-contain dark:brightness-0 dark:invert"
                            />
                        </button>

                        <Transition name="spark-lipat">
                            <div
                                v-if="menuProfilTerbuka"
                                class="absolute right-0 z-40 mt-2 w-60 rounded-[20px] border border-slate-100 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                            >
                                <div class="border-b border-slate-100 px-3 py-2.5 dark:border-slate-800">
                                    <p class="text-sm font-bold text-[#1b2559] dark:text-white">
                                        {{ penggunaAktif.nama }}
                                    </p>
                                    <p class="truncate text-xs text-[#707eae] dark:text-slate-400">
                                        {{ penggunaAktif.email }}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    class="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-200 dark:hover:bg-slate-800"
                                    @click="
                                        menuProfilTerbuka = false;
                                        masukBypass('pengajar');
                                    "
                                >
                                    <Users class="size-4 text-[#075eff]" />
                                    <span>Beralih ke Client Pengajar</span>
                                </button>
                                <button
                                    type="button"
                                    class="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#d30d0d] hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                                    @click="
                                        menuProfilTerbuka = false;
                                        keluarKeMasuk();
                                    "
                                >
                                    <LogOut class="size-4" />
                                    <span>Keluar ke Halaman Masuk</span>
                                </button>
                            </div>
                        </Transition>
                    </div>
                </div>
            </header>

            <!-- Baris Judul Halaman & Tanggal -->
            <div class="mt-5 mb-5 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
                <div class="min-w-0">
                    <h1
                        class="truncate text-2xl leading-tight font-semibold tracking-[-0.4px] text-[#2b3674] sm:text-3xl lg:text-[34px] dark:text-white"
                    >
                        {{ judulHalaman }}
                    </h1>
                    <p
                        v-if="subjudulHalaman"
                        class="mt-0.5 text-xs font-medium text-[#707eae] sm:text-sm dark:text-slate-400"
                    >
                        {{ subjudulHalaman }}
                    </p>
                </div>

                <div
                    class="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-[#707eae] sm:text-base dark:text-slate-300"
                >
                    <img
                        src="/images/figma/ikon-calendar.svg"
                        alt=""
                        class="size-5 object-contain dark:brightness-0 dark:invert"
                    />
                    <span>{{ tanggalHariIniAdmin }}</span>
                </div>
            </div>

            <!-- Konten Utama -->
            <main>
                <slot />
            </main>
        </div>
    </div>
</template>
