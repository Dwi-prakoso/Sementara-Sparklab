<script setup lang="ts">
import { GraduationCap, TrendingUp } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { TrenKehadiranMuridBulanan } from '@/types/insentif';

const props = defineProps<{
    dataTren: TrenKehadiranMuridBulanan[];
}>();

const emit = defineEmits<{
    bukaDetailMurid: [];
}>();

// Default fokus ke bulan terakhir; saat hover langsung pindah dengan delay 0ms
const indeksHover = ref<number | null>(null);
const indeksAktif = computed(() =>
    indeksHover.value !== null
        ? indeksHover.value
        : Math.max(0, props.dataTren.length - 1),
);

const itemAktif = computed(
    () => props.dataTren[indeksAktif.value] ?? props.dataTren[0],
);

const rentangTampil = ref<'6b' | '12b'>('6b');

const dataTampil = computed(() =>
    rentangTampil.value === '6b'
        ? props.dataTren.slice(-7)
        : props.dataTren,
);

const indeksAktifTampil = computed(() => {
    if (indeksHover.value !== null && indeksHover.value < dataTampil.value.length) {
        return indeksHover.value;
    }
    return Math.max(0, dataTampil.value.length - 1);
});

const titikAktif = computed(
    () => dataTampil.value[indeksAktifTampil.value] ?? dataTampil.value[0],
);

const deltaPersen = computed(() => {
    const list = dataTampil.value;
    if (list.length < 2) return '+0%';
    const awal = list[0].jumlahHadir;
    const akhir = list[list.length - 1].jumlahHadir;
    const selisih = akhir - awal;
    const pct = awal > 0 ? ((selisih / awal) * 100).toFixed(1) : '0.0';
    return `${selisih >= 0 ? '+' : ''}${selisih} murid (${selisih >= 0 ? '+' : ''}${pct}%)`;
});

// Dimensi SVG viewBox untuk kurva area gradient
const lebarSvg = 420;
const tinggiSvg = 152;
const padAtas = 24;
const padBawah = 10;

const koordinatTitik = computed(() => {
    const list = dataTampil.value;
    if (list.length === 0) return [];
    const minVal = Math.min(...list.map((d) => d.jumlahHadir)) - 8;
    const maxVal = Math.max(...list.map((d) => d.jumlahHadir)) + 6;
    const span = Math.max(1, maxVal - minVal);
    const langkahX = list.length > 1 ? lebarSvg / (list.length - 1) : lebarSvg / 2;

    return list.map((item, idx) => {
        const x = Number((idx * langkahX).toFixed(1));
        const rasio = (item.jumlahHadir - minVal) / span;
        const y = Number(
            (tinggiSvg - padBawah - rasio * (tinggiSvg - padAtas - padBawah)).toFixed(1),
        );
        return { x, y, item, idx };
    });
});

const pathGaris = computed(() => {
    const pts = koordinatTitik.value;
    if (pts.length === 0) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
});

const pathArea = computed(() => {
    const pts = koordinatTitik.value;
    if (pts.length === 0) return '';
    const pertama = pts[0];
    const terakhir = pts[pts.length - 1];
    return `${pathGaris.value} L ${terakhir.x} ${tinggiSvg} L ${pertama.x} ${tinggiSvg} Z`;
});

const titikTerpilihKoord = computed(
    () =>
        koordinatTitik.value[indeksAktifTampil.value] ??
        koordinatTitik.value[0] ?? { x: 0, y: 0 },
);

const posisiTooltipX = computed(() => {
    const pct = (titikTerpilihKoord.value.x / lebarSvg) * 100;
    return `${Math.max(12, Math.min(86, pct)).toFixed(1)}%`;
});

const posisiTooltipY = computed(() => {
    const pct = (titikTerpilihKoord.value.y / tinggiSvg) * 100;
    return `${Math.max(4, pct - 24).toFixed(1)}%`;
});

// Titik partikel halus dekoratif di dalam area gradient (seperti referensi gambar 2)
const partikelArea = [
    { cx: 92, cy: 112, r: 1.5 },
    { cx: 145, cy: 96, r: 1.8 },
    { cx: 198, cy: 118, r: 1.4 },
    { cx: 248, cy: 84, r: 1.7 },
    { cx: 294, cy: 102, r: 1.5 },
    { cx: 342, cy: 76, r: 1.8 },
    { cx: 378, cy: 98, r: 1.3 },
];
</script>

<template>
    <section
        class="spark-hover-kartu spark-card-shadow relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[24px] bg-white p-5 text-[#1b2559] dark:border dark:border-slate-800 dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#111c36] dark:to-[#090e1c] dark:text-white"
    >
        <!-- Ambient Glow Khusus Dark Mode (Referensi Gambar 1) -->
        <div
            class="pointer-events-none absolute -top-16 -right-12 hidden size-48 rounded-full bg-[#075eff]/25 blur-3xl dark:block"
        />

        <!-- Header & Metric Hero -->
        <div class="relative z-10 flex items-start justify-between gap-3">
            <div class="min-w-0">
                <div class="flex items-center gap-2">
                    <span
                        class="flex size-7 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#075eff] dark:bg-blue-500/20 dark:text-blue-300"
                    >
                        <GraduationCap class="size-4" />
                    </span>
                    <span
                        class="text-[11px] font-bold tracking-wider text-[#687d97] uppercase dark:text-slate-300"
                    >
                        Tren Kehadiran Murid
                    </span>
                </div>

                <div class="mt-2 flex items-baseline gap-2.5">
                    <p
                        class="text-3xl leading-none font-bold tracking-tight text-[#090909] sm:text-[34px] dark:text-white"
                    >
                        {{ titikAktif?.jumlahHadir ?? itemAktif?.jumlahHadir ?? 0 }}
                        <span class="text-sm font-semibold text-[#687d97] dark:text-slate-400">
                            Murid
                        </span>
                    </p>
                </div>

                <div
                    class="mt-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-[#f4f7fe] px-2.5 py-1 text-[11px] font-semibold text-[#0048cb] dark:border-white/10 dark:bg-white/10 dark:text-blue-200"
                >
                    <TrendingUp class="size-3.5" />
                    <span>{{ deltaPersen }}</span>
                </div>
            </div>

            <!-- Toggle Rentang 7 Bulan / Setahun -->
            <div class="flex shrink-0 flex-col items-end gap-1.5">
                <div
                    class="inline-flex rounded-full bg-[#f4f7fe] p-0.5 text-[11px] font-bold dark:bg-white/10"
                >
                    <button
                        type="button"
                        class="cursor-pointer rounded-full px-2.5 py-1 transition-colors"
                        :class="
                            rentangTampil === '6b'
                                ? 'bg-[#075eff] text-white'
                                : 'text-[#687d97] hover:text-[#1b2559] dark:text-slate-300'
                        "
                        @click="
                            rentangTampil = '6b';
                            indeksHover = null;
                        "
                    >
                        7 Bln
                    </button>
                    <button
                        type="button"
                        class="cursor-pointer rounded-full px-2.5 py-1 transition-colors"
                        :class="
                            rentangTampil === '12b'
                                ? 'bg-[#075eff] text-white'
                                : 'text-[#687d97] hover:text-[#1b2559] dark:text-slate-300'
                        "
                        @click="
                            rentangTampil = '12b';
                            indeksHover = null;
                        "
                    >
                        1 Thn
                    </button>
                </div>

                <button
                    type="button"
                    class="cursor-pointer text-[11px] font-semibold text-[#075eff] hover:underline dark:text-blue-300"
                    @click="emit('bukaDetailMurid')"
                >
                    Lihat Murid &rarr;
                </button>
            </div>
        </div>

        <!-- Area Grafik Garis + Gradient Fill + Hover Instan 0ms Delay -->
        <div
            class="relative z-10 mt-4 select-none"
            @mouseleave="indeksHover = null"
        >
            <!-- Floating Pill Tooltip (0ms Delay — transition-none!) -->
            <div
                v-if="titikAktif"
                class="pointer-events-none absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#075eff] to-[#4318ff] px-2.5 py-1 text-[11px] font-bold text-white shadow-[0px_6px_14px_rgba(7,94,255,0.38)] transition-none"
                :style="{ left: posisiTooltipX, top: posisiTooltipY }"
            >
                {{ titikAktif.jumlahHadir }} Murid &middot; {{ titikAktif.persenHadir }}%
            </div>

            <div class="relative h-[152px] w-full">
                <svg
                    :viewBox="`0 0 ${lebarSvg} ${tinggiSvg}`"
                    preserveAspectRatio="none"
                    class="size-full overflow-visible"
                >
                    <defs>
                        <linearGradient id="sparkMuridArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#075eff" stop-opacity="0.48" />
                            <stop offset="65%" stop-color="#4318ff" stop-opacity="0.16" />
                            <stop offset="100%" stop-color="#075eff" stop-opacity="0.02" />
                        </linearGradient>
                        <linearGradient id="sparkMuridLine" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#2563eb" />
                            <stop offset="55%" stop-color="#075eff" />
                            <stop offset="100%" stop-color="#60a5fa" />
                        </linearGradient>
                    </defs>

                    <!-- Vertical Grid Lines per Timeline Point -->
                    <line
                        v-for="pt in koordinatTitik"
                        :key="`grid-${pt.idx}`"
                        :x1="pt.x"
                        :y1="pt.y"
                        :x2="pt.x"
                        :y2="tinggiSvg"
                        stroke="currentColor"
                        :stroke-opacity="pt.idx === indeksAktifTampil ? '0.28' : '0.09'"
                        stroke-width="1"
                    />

                    <!-- Gradient Fill Area -->
                    <path :d="pathArea" fill="url(#sparkMuridArea)" />

                    <!-- Partikel Halus di Area -->
                    <circle
                        v-for="(dot, i) in partikelArea"
                        :key="`dot-${i}`"
                        :cx="dot.cx"
                        :cy="dot.cy"
                        :r="dot.r"
                        fill="#ffffff"
                        fill-opacity="0.7"
                    />

                    <!-- Main Line -->
                    <path
                        :d="pathGaris"
                        fill="none"
                        stroke="url(#sparkMuridLine)"
                        stroke-width="2.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />

                    <!-- Active Node Ring (0ms instant snap) -->
                    <circle
                        :cx="titikTerpilihKoord.x"
                        :cy="titikTerpilihKoord.y"
                        r="8"
                        fill="#075eff"
                        fill-opacity="0.22"
                    />
                    <circle
                        :cx="titikTerpilihKoord.x"
                        :cy="titikTerpilihKoord.y"
                        r="4.5"
                        fill="#ffffff"
                        stroke="#075eff"
                        stroke-width="2.5"
                    />
                </svg>

                <!-- Invisible Full-Height Hit Columns untuk Hover Instan (Delay 0ms) -->
                <div class="absolute inset-0 z-10 flex">
                    <button
                        v-for="(item, idx) in dataTampil"
                        :key="`hit-${item.bulan}`"
                        type="button"
                        class="h-full flex-1 cursor-pointer bg-transparent outline-none"
                        :aria-label="`${item.bulan}: ${item.jumlahHadir} murid (${item.persenHadir}%)`"
                        @mouseenter="indeksHover = idx"
                        @mousemove="indeksHover = idx"
                        @focus="indeksHover = idx"
                        @click="indeksHover = idx"
                    />
                </div>
            </div>

            <!-- Label Sumbu X -->
            <div class="mt-2 flex items-center justify-between gap-1">
                <span
                    v-for="(item, idx) in dataTampil"
                    :key="`lbl-${item.bulan}`"
                    class="flex-1 text-center text-[10px] font-semibold transition-none sm:text-[11px]"
                    :class="
                        idx === indeksAktifTampil
                            ? 'text-[#075eff] dark:text-blue-300'
                            : 'text-[#687d97] dark:text-slate-400'
                    "
                >
                    {{ item.bulan }}
                </span>
            </div>
        </div>
    </section>
</template>
