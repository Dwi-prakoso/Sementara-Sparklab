<script setup lang="ts">
import { computed } from 'vue';
import { useAppearance } from '@/composables/useAppearance';
import { useNavigasiSparklab, type RuteSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

withDefaults(
    defineProps<{
        judulHeader?: string;
        tampilkanBottomNav?: boolean;
        tampilkanHeader?: boolean;
    }>(),
    {
        judulHeader: 'Beranda',
        tampilkanBottomNav: true,
        tampilkanHeader: true,
    },
);

const emit = defineEmits<{
    klikFabKamera: [];
}>();

const { ruteAktif, penggunaAktif, navigasiKe } = useNavigasiSparklab();
const { resolvedAppearance, updateAppearance } = useAppearance();
const { fotoProfilPengajar } = useStoreSparklab();

const inisialProfil = computed(() =>
    penggunaAktif.value.nama
        .split(' ')
        .slice(0, 2)
        .map((k) => k[0])
        .join('')
        .toUpperCase(),
);

const navKiri: { label: string; rute: RuteSparklab; viewBox: string; path: string }[] = [
    {
        label: 'Beranda',
        rute: '/pengajar/beranda',
        viewBox: '0 0 24 24',
        path: 'M12.74 2.32C12.6463 2.21688 12.532 2.13449 12.4046 2.07811C12.2772 2.02173 12.1393 1.99261 12 1.99261C11.8607 1.99261 11.7228 2.02173 11.5954 2.07811C11.468 2.13449 11.3537 2.21688 11.26 2.32L2.26 12.32C2.12729 12.4631 2.03934 12.6419 2.00701 12.8343C1.97468 13.0268 1.99937 13.2245 2.07804 13.4031C2.15671 13.5817 2.28592 13.7334 2.44974 13.8395C2.61357 13.9455 2.80485 14.0013 3 14H5V21C5 21.2652 5.10536 21.5196 5.29289 21.7071C5.48043 21.8946 5.73478 22 6 22H18C18.2652 22 18.5196 21.8946 18.7071 21.7071C18.8946 21.5196 19 21.2652 19 21V14H21C21.2652 14 21.5196 13.8946 21.7071 13.7071C21.8946 13.5196 22 13.2652 22 13C22.0018 12.7487 21.909 12.5059 21.74 12.32L12.74 2.32Z',
    },
    {
        label: 'Absensi',
        rute: '/pengajar/absensi',
        viewBox: '0 0 16.5449 18.3006',
        path: 'M8.24542 2.24583C9.86486 2.24583 11.3926 2.5934 12.8287 3.28854C14.2649 3.98368 15.4642 4.98819 16.4267 6.30208C16.5336 6.43958 16.568 6.56181 16.5298 6.66875C16.4916 6.77569 16.4267 6.86736 16.335 6.94375C16.2433 7.02014 16.1364 7.05451 16.0142 7.04688C15.8919 7.03924 15.785 6.97431 15.6933 6.85208C14.8531 5.66042 13.7722 4.74757 12.4506 4.11354C11.1291 3.47951 9.72736 3.1625 8.24542 3.1625C6.76347 3.1625 5.37319 3.47951 4.07458 4.11354C2.77597 4.74757 1.69889 5.66042 0.843333 6.85208C0.751667 6.98958 0.644722 7.06597 0.5225 7.08125C0.400278 7.09653 0.293333 7.06597 0.201667 6.98958C0.0947222 6.91319 0.0297917 6.81771 0.006875 6.70312C-0.0160417 6.58854 0.0183333 6.47014 0.11 6.34792C1.05722 5.04931 2.24507 4.04097 3.67354 3.32292C5.10201 2.60486 6.62597 2.24583 8.24542 2.24583V2.24583M8.24542 4.4C10.3079 4.4 12.0801 5.0875 13.5621 6.4625C15.044 7.8375 15.785 9.54097 15.785 11.5729C15.785 12.3368 15.5138 12.9747 14.9715 13.4865C14.4291 13.9983 13.7683 14.2542 12.9892 14.2542C12.21 14.2542 11.5416 13.9983 10.984 13.4865C10.4263 12.9747 10.1475 12.3368 10.1475 11.5729C10.1475 11.0688 9.96035 10.6448 9.58604 10.301C9.21174 9.95729 8.76486 9.78542 8.24542 9.78542C7.72597 9.78542 7.2791 9.95729 6.90479 10.301C6.53049 10.6448 6.34333 11.0688 6.34333 11.5729C6.34333 13.0549 6.78257 14.2924 7.66104 15.2854C8.53951 16.2785 9.67389 16.9736 11.0642 17.3708C11.2017 17.4167 11.2933 17.4931 11.3392 17.6C11.385 17.7069 11.3926 17.8215 11.3621 17.9438C11.3315 18.0507 11.2704 18.1424 11.1788 18.2188C11.0871 18.2951 10.9725 18.3181 10.835 18.2875C9.24611 17.8903 7.9475 17.0997 6.93917 15.9156C5.93083 14.7316 5.42667 13.284 5.42667 11.5729C5.42667 10.809 5.70167 10.1674 6.25167 9.64792C6.80167 9.12847 7.46625 8.86875 8.24542 8.86875C9.02458 8.86875 9.68917 9.12847 10.2392 9.64792C10.7892 10.1674 11.0642 10.809 11.0642 11.5729C11.0642 12.0771 11.2551 12.501 11.6371 12.8448C12.019 13.1885 12.4697 13.3604 12.9892 13.3604C13.5086 13.3604 13.9517 13.1885 14.3183 12.8448C14.685 12.501 14.8683 12.0771 14.8683 11.5729C14.8683 9.80069 14.219 8.31111 12.9204 7.10417C11.6218 5.89722 10.0711 5.29375 8.26833 5.29375C6.46556 5.29375 4.91486 5.89722 3.61625 7.10417C2.31764 8.31111 1.66833 9.79306 1.66833 11.55C1.66833 11.9167 1.70271 12.375 1.77146 12.925C1.84021 13.475 2.00444 14.1167 2.26417 14.85C2.31 14.9875 2.30618 15.1097 2.25271 15.2167C2.19924 15.3236 2.11139 15.4 1.98917 15.4458C1.86694 15.4917 1.74854 15.4878 1.63396 15.4344C1.51937 15.3809 1.43917 15.2931 1.39333 15.1708C1.16417 14.575 0.999931 13.983 0.900625 13.3948C0.801319 12.8066 0.751667 12.1993 0.751667 11.5729C0.751667 9.54097 1.48882 7.8375 2.96312 6.4625C4.43743 5.0875 6.19819 4.4 8.24542 4.4V4.4M8.24542 0C9.22319 0 10.1781 0.118403 11.11 0.355208C12.0419 0.592014 12.9433 0.931944 13.8142 1.375C13.9517 1.45139 14.0319 1.54306 14.0548 1.65C14.0777 1.75694 14.0662 1.86389 14.0204 1.97083C13.9746 2.07778 13.8982 2.16181 13.7913 2.22292C13.6843 2.28403 13.5544 2.27639 13.4017 2.2C12.5919 1.7875 11.7555 1.47049 10.8923 1.24896C10.0291 1.02743 9.14681 0.916667 8.24542 0.916667C7.35931 0.916667 6.48847 1.01979 5.63292 1.22604C4.77736 1.43229 3.96 1.75694 3.18083 2.2C3.05861 2.27639 2.93639 2.29549 2.81417 2.25729C2.69194 2.2191 2.60028 2.13889 2.53917 2.01667C2.47806 1.89444 2.46278 1.78368 2.49333 1.68438C2.52389 1.58507 2.60028 1.49722 2.7225 1.42083C3.57806 0.9625 4.47181 0.611111 5.40375 0.366667C6.33569 0.122222 7.28292 0 8.24542 0V0M8.24542 6.62292C9.66625 6.62292 10.8885 7.10035 11.9121 8.05521C12.9357 9.01007 13.4475 10.1826 13.4475 11.5729C13.4475 11.7104 13.4055 11.8212 13.3215 11.9052C13.2374 11.9892 13.1267 12.0312 12.9892 12.0312C12.8669 12.0312 12.76 11.9892 12.6683 11.9052C12.5767 11.8212 12.5308 11.7104 12.5308 11.5729C12.5308 10.4271 12.1069 9.4684 11.259 8.69687C10.411 7.92535 9.40653 7.53958 8.24542 7.53958C7.08431 7.53958 6.08743 7.92535 5.25479 8.69687C4.42215 9.4684 4.00583 10.4271 4.00583 11.5729C4.00583 12.8104 4.21972 13.8608 4.6475 14.724C5.07528 15.5872 5.70167 16.4542 6.52667 17.325C6.61833 17.4167 6.66417 17.5236 6.66417 17.6458C6.66417 17.7681 6.61833 17.875 6.52667 17.9667C6.435 18.0583 6.32806 18.1042 6.20583 18.1042C6.08361 18.1042 5.97667 18.0583 5.885 17.9667C4.98361 17.0194 4.29229 16.0531 3.81104 15.0677C3.32979 14.0823 3.08917 12.9174 3.08917 11.5729C3.08917 10.1826 3.59333 9.01007 4.60167 8.05521C5.61 7.10035 6.82458 6.62292 8.24542 6.62292V6.62292M8.2225 11.1146C8.36 11.1146 8.47076 11.1604 8.55479 11.2521C8.63882 11.3438 8.68083 11.4507 8.68083 11.5729C8.68083 12.7188 9.09333 13.6583 9.91833 14.3917C10.7433 15.125 11.7058 15.4917 12.8058 15.4917C12.8975 15.4917 13.0274 15.484 13.1954 15.4688C13.3635 15.4535 13.5392 15.4306 13.7225 15.4C13.86 15.3694 13.9784 15.3885 14.0777 15.4573C14.177 15.526 14.2419 15.6292 14.2725 15.7667C14.3031 15.8889 14.2801 15.9958 14.2037 16.0875C14.1274 16.1792 14.0281 16.2403 13.9058 16.2708C13.6308 16.3472 13.3902 16.3892 13.184 16.3969C12.9777 16.4045 12.8517 16.4083 12.8058 16.4083C11.4461 16.4083 10.2659 15.95 9.26521 15.0333C8.26451 14.1167 7.76417 12.9632 7.76417 11.5729C7.76417 11.4507 7.80618 11.3438 7.89021 11.2521C7.97424 11.1604 8.085 11.1146 8.2225 11.1146V11.1146',
    },
];

const navKanan: { label: string; rute: RuteSparklab; viewBox: string; path: string }[] = [
    {
        label: 'Murid',
        rute: '/pengajar/murid',
        viewBox: '0 0 20.1667 16.5',
        path: 'M10.0833 16.5L3.66667 13.0167V7.51667L0 5.5L10.0833 0L20.1667 5.5V12.8333H18.3333V6.50833L16.5 7.51667V13.0167L10.0833 16.5V16.5M10.0833 8.89167L16.3625 5.5L10.0833 2.10833L3.80417 5.5L10.0833 8.89167V8.89167M10.0833 14.4146L14.6667 11.9396V8.47917L10.0833 11L5.5 8.47917V11.9396L10.0833 14.4146V14.4146',
    },
    {
        label: 'Riwayat',
        rute: '/pengajar/riwayat',
        viewBox: '0 0 16.5 18.3333',
        path: 'M2.75 18.3333C1.98611 18.3333 1.33681 18.066 0.802083 17.5312C0.267361 16.9965 0 16.3472 0 15.5833V12.8333H2.75V0L4.125 1.375L5.5 0L6.875 1.375L8.25 0L9.625 1.375L11 0L12.375 1.375L13.75 0L15.125 1.375L16.5 0V15.5833C16.5 16.3472 16.2326 16.9965 15.6979 17.5312C15.1632 18.066 14.5139 18.3333 13.75 18.3333H2.75V18.3333M13.75 16.5C14.0097 16.5 14.2274 16.4122 14.4031 16.2365C14.5788 16.0608 14.6667 15.8431 14.6667 15.5833V2.75H4.58333V12.8333H12.8333V15.5833C12.8333 15.8431 12.9212 16.0608 13.0969 16.2365C13.2726 16.4122 13.4903 16.5 13.75 16.5V16.5M5.5 6.41667V4.58333H11V6.41667H5.5V6.41667M5.5 9.16667V7.33333H11V9.16667H5.5V9.16667M12.8333 6.41667C12.5736 6.41667 12.3559 6.32882 12.1802 6.15312C12.0045 5.97743 11.9167 5.75972 11.9167 5.5C11.9167 5.24028 12.0045 5.02257 12.1802 4.84688C12.3559 4.67118 12.5736 4.58333 12.8333 4.58333C13.0931 4.58333 13.3108 4.67118 13.4865 4.84688C13.6622 5.02257 13.75 5.24028 13.75 5.5C13.75 5.75972 13.6622 5.97743 13.4865 6.15312C13.3108 6.32882 13.0931 6.41667 12.8333 6.41667V6.41667M12.8333 9.16667C12.5736 9.16667 12.3559 9.07882 12.1802 8.90312C12.0045 8.72743 11.9167 8.50972 11.9167 8.25C11.9167 7.99028 12.0045 7.77257 12.1802 7.59688C12.3559 7.42118 12.5736 7.33333 12.8333 7.33333C13.0931 7.33333 13.3108 7.42118 13.4865 7.59688C13.6622 7.77257 13.75 7.99028 13.75 8.25C13.75 8.50972 13.6622 8.72743 13.4865 8.90312C13.3108 9.07882 13.0931 9.16667 12.8333 9.16667V9.16667M2.75 16.5H11V14.6667H1.83333V15.5833C1.83333 15.8431 1.92118 16.0608 2.09687 16.2365C2.27257 16.4122 2.49028 16.5 2.75 16.5V16.5',
    },
];
</script>

<template>
    <div
        class="relative min-h-screen w-full overflow-x-hidden bg-[#f9f9ff] text-[#001b3b] transition-colors dark:bg-slate-950 dark:text-slate-100"
    >
        <!-- Ambient Glow Backdrop (Figma 401:8) -->
        <div
            class="pointer-events-none fixed -top-12 -left-12 z-0 size-64 rounded-full bg-[#075eff]/15 blur-[64px]"
        />

        <!-- Header Glassmorphism Pengajar (Figma 578:6646) -->
        <header
            v-if="tampilkanHeader"
            class="sticky top-0 z-30 h-[64px] bg-[#f9f9ff]/80 shadow-[0px_1px_8px_0px_rgba(0,0,0,0.03)] backdrop-blur-[24px] dark:bg-slate-900/85"
        >
            <div class="mx-auto flex h-full max-w-xl items-center justify-between px-4">
                <!-- Kiri: Logo SparkLab Lokal + Title + Subjudul Halaman -->
                <button
                    type="button"
                    class="spark-tekan flex cursor-pointer items-center gap-2.5 text-left"
                    @click="navigasiKe('/pengajar/beranda')"
                >
                    <img
                        src="/images/logo-sparklab.png"
                        alt="Logo SparkLab"
                        class="size-[39px] shrink-0 object-contain"
                    />
                    <div class="leading-tight">
                        <p class="text-[20px] font-bold tracking-[-0.5px] text-[#001b3b] dark:text-white">
                            SparkLab
                        </p>
                        <p class="text-[11px] font-normal tracking-[0.66px] text-[#687d97] dark:text-slate-400">
                            {{ judulHeader }}
                        </p>
                    </div>
                </button>

                <!-- Kanan: Pill Toggle Light/Dark + Avatar Profil -->
                <div class="flex items-center gap-2.5">
                    <!-- Toggle Tema Pill (Figma 578:6657) -->
                    <div
                        class="flex h-[36px] items-center gap-1 rounded-full bg-[#dee8ff] px-1 dark:bg-slate-800"
                    >
                        <button
                            type="button"
                            class="spark-tekan flex size-[28px] cursor-pointer items-center justify-center rounded-full transition-all"
                            :class="
                                resolvedAppearance === 'light'
                                    ? 'bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.06)]'
                                    : 'opacity-50 hover:opacity-100'
                            "
                            aria-label="Mode Terang"
                            @click="updateAppearance('light')"
                        >
                            <img src="/images/figma/pgj-sun.svg" alt="" class="size-3.5" />
                        </button>
                        <button
                            type="button"
                            class="spark-tekan flex size-[28px] cursor-pointer items-center justify-center rounded-full transition-all"
                            :class="
                                resolvedAppearance === 'dark'
                                    ? 'bg-slate-900 shadow-[0px_1px_2px_rgba(0,0,0,0.2)]'
                                    : 'opacity-55 hover:opacity-100'
                            "
                            aria-label="Mode Gelap"
                            @click="updateAppearance('dark')"
                        >
                            <img src="/images/figma/pgj-moon.svg" alt="" class="size-3" />
                        </button>
                    </div>

                    <!-- Avatar Profil dengan Green Online Dot (Menampilkan foto profil jika tersedia) -->
                    <button
                        type="button"
                        class="spark-tekan relative flex size-[36px] cursor-pointer items-center justify-center rounded-full p-0.5 shadow-[0px_0px_0px_2px_rgba(0,72,203,0.2)]"
                        title="Profil & Preferensi"
                        @click="navigasiKe('/pengajar/profil')"
                    >
                        <img
                            v-if="fotoProfilPengajar"
                            :src="fotoProfilPengajar"
                            alt="Foto Profil Pengajar"
                            class="size-full rounded-full object-cover"
                        />
                        <span
                            v-else
                            class="flex size-full items-center justify-center rounded-full bg-gradient-to-br from-[#075eff] to-[#0048cb] text-xs font-bold text-white"
                        >
                            {{ inisialProfil }}
                        </span>
                        <span
                            class="absolute right-0 bottom-0 size-[10px] rounded-full border-2 border-[#f9f9ff] bg-[#007e47] dark:border-slate-900"
                        />
                    </button>
                </div>
            </div>
        </header>

        <!-- Konten Utama -->
        <main class="relative z-10 mx-auto max-w-xl px-4 pt-4 pb-28">
            <slot />
        </main>

        <!-- Bottom Navigation + FAB Kamera Tengah (Figma 429:427 & 431:1379) -->
        <nav
            v-if="tampilkanBottomNav"
            aria-label="Navigasi Pengajar"
            class="fixed inset-x-0 bottom-0 z-30 h-[68px] border-t border-white/80 bg-[#f9f9ff]/95 shadow-[0px_-10px_28px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95"
        >
            <div class="mx-auto grid h-full max-w-xl grid-cols-5 items-center px-2">
                <button
                    v-for="item in navKiri"
                    :key="item.rute"
                    type="button"
                    class="spark-tekan flex cursor-pointer flex-col items-center justify-center gap-1 py-1 text-[11px] font-bold tracking-[0.66px] text-[#0057FF] transition-opacity dark:text-blue-400"
                    :class="
                        ruteAktif === item.rute
                            ? 'opacity-100'
                            : 'opacity-45 hover:opacity-80 dark:opacity-55 dark:hover:opacity-90'
                    "
                    @click="navigasiKe(item.rute)"
                >
                    <svg
                        :viewBox="item.viewBox"
                        class="size-[22px] shrink-0"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path :d="item.path" />
                    </svg>
                    <span>{{ item.label }}</span>
                </button>

                <!-- FAB Kamera Tengah (Figma 431:1379) -->
                <div class="flex items-center justify-center">
                    <button
                        type="button"
                        class="spark-tekan -mt-8 flex size-[68px] cursor-pointer items-center justify-center rounded-full bg-[#dee8ff] p-1.5 shadow-[0px_8px_16px_rgba(0,72,203,0.28)] transition-transform hover:scale-105 dark:bg-slate-800"
                        aria-label="Buka Kamera Live"
                        title="Kamera Live"
                        @click="emit('klikFabKamera')"
                    >
                        <span
                            class="flex size-full items-center justify-center rounded-full bg-white dark:bg-slate-900"
                        >
                            <span
                                class="flex size-[44px] items-center justify-center rounded-full bg-[#0048cb] shadow-xs"
                            >
                                <img
                                    src="/images/figma/pgj-fab-cam.svg"
                                    alt=""
                                    class="size-5 object-contain"
                                />
                            </span>
                        </span>
                    </button>
                </div>

                <button
                    v-for="item in navKanan"
                    :key="item.rute"
                    type="button"
                    class="spark-tekan flex cursor-pointer flex-col items-center justify-center gap-1 py-1 text-[11px] font-bold tracking-[0.66px] text-[#0057FF] transition-opacity dark:text-blue-400"
                    :class="
                        ruteAktif === item.rute
                            ? 'opacity-100'
                            : 'opacity-45 hover:opacity-80 dark:opacity-55 dark:hover:opacity-90'
                    "
                    @click="navigasiKe(item.rute)"
                >
                    <svg
                        :viewBox="item.viewBox"
                        class="size-[22px] shrink-0"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path :d="item.path" />
                    </svg>
                    <span>{{ item.label }}</span>
                </button>
            </div>
        </nav>
    </div>
</template>
