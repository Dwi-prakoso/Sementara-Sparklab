<script setup lang="ts">
import { Star } from '@lucide/vue';
import { computed } from 'vue';

const props = defineProps<{
    totalPengajar: number;
    hadir: number;
    izin: number;
    sakit: number;
    alpha: number;
    rataRataRating: number;
}>();

const emit = defineEmits<{
    lihatSelengkapnya: [];
}>();

const persen = computed(() => {
    const total = Math.max(1, props.totalPengajar);
    return {
        hadir: (props.hadir / total) * 100,
        izin: (props.izin / total) * 100,
        sakit: (props.sakit / total) * 100,
        alpha: (props.alpha / total) * 100,
    };
});

const bintangPenuh = computed(() => Math.round(props.rataRataRating));
</script>

<template>
    <!-- Style Card Tindih (Stacked Deck — Referensi Gambar 3 dengan Gradient Biru SparkLab) -->
    <div class="relative flex h-full flex-col pt-3.5">
        <!-- Layer Belakang 2 (Paling Atas) -->
        <div
            aria-hidden="true"
            class="spark-gradasi-biru pointer-events-none absolute top-0 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-t-[20px] opacity-35 shadow-sm"
        />
        <!-- Layer Belakang 1 (Tengah) -->
        <div
            aria-hidden="true"
            class="spark-gradasi-biru pointer-events-none absolute top-1.5 left-1/2 h-8 w-[92%] -translate-x-1/2 rounded-t-[22px] opacity-65 shadow-md"
        />

        <!-- Kartu Depan Utama -->
        <section
            role="button"
            tabindex="0"
            class="spark-gradasi-biru spark-hover-kartu spark-card-shadow relative z-10 flex h-full min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[24px] p-4 text-white sm:p-5"
            @click="emit('lihatSelengkapnya')"
            @keydown.enter="emit('lihatSelengkapnya')"
        >
            <!-- Header dengan Lencana Clipboard -->
            <div class="flex items-center justify-between gap-2.5">
                <div class="flex min-w-0 items-center gap-2.5">
                    <div
                        class="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-white p-1.5 shadow-xs"
                    >
                        <img
                            src="/images/figma/ikon-clipboard.svg"
                            alt=""
                            class="size-5 object-contain"
                        />
                    </div>
                    <h3 class="truncate text-base leading-tight font-semibold tracking-[-0.2px] text-white sm:text-lg">
                        Ringkasan Absensi
                    </h3>
                </div>
                <span
                    class="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs"
                >
                    {{ hadir }}/{{ totalPengajar }}
                </span>
            </div>

            <p class="text-sm font-semibold text-white">
                {{ hadir }} dari {{ totalPengajar }} pengajar hadir
            </p>

            <!-- Stacked Progress Bar -->
            <div class="flex flex-col gap-2.5">
                <div class="flex h-[22px] w-full overflow-hidden rounded-[7px] bg-white/25">
                    <div
                        class="h-full bg-[#e9e3ff] transition-all duration-300"
                        :style="{ width: `${persen.hadir}%` }"
                    />
                    <div
                        class="h-full bg-[#1e293b] transition-all duration-300 dark:bg-sky-300"
                        :style="{ width: `${persen.izin}%` }"
                    />
                    <div
                        class="h-full bg-[#fc6901] transition-all duration-300"
                        :style="{ width: `${persen.sakit}%` }"
                    />
                    <div
                        class="h-full bg-[#a3aed0] transition-all duration-300"
                        :style="{ width: `${persen.alpha}%` }"
                    />
                </div>

                <!-- Legend 2x2 -->
                <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[13px] font-semibold">
                    <div class="flex items-center gap-1.5">
                        <span class="size-2.5 shrink-0 rounded-full bg-[#e9e3ff]" />
                        <span class="truncate">Hadir hari ini</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <span class="size-2.5 shrink-0 rounded-full bg-[#1e293b] ring-1 ring-white/50 dark:bg-sky-300" />
                        <span>Izin ({{ izin }})</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <span class="size-2.5 shrink-0 rounded-full bg-[#fc6901]" />
                        <span>Sakit</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <span class="size-2.5 shrink-0 rounded-full bg-[#a3aed0]" />
                        <span>Alpha</span>
                    </div>
                </div>
            </div>

            <div class="h-px w-full bg-[#e9edf7]/35" />

            <!-- Panel Rating 5 Kriteria -->
            <div
                class="flex items-center justify-between gap-2 rounded-[20px] bg-[#1b2559]/90 px-3.5 py-2.5"
            >
                <div>
                    <p class="text-[12px] font-semibold text-white/90">Rata-rata dari 5 kriteria</p>
                    <p class="text-[22px] leading-tight font-semibold text-white">
                        {{ rataRataRating.toFixed(1).replace('.', ',') }}/5
                    </p>
                </div>
                <div class="flex items-center gap-0.5">
                    <Star
                        v-for="n in 5"
                        :key="n"
                        class="size-4"
                        :class="
                            n <= bintangPenuh
                                ? 'fill-[#ffc107] text-[#ffc107]'
                                : 'fill-white/25 text-white/25'
                        "
                    />
                </div>
            </div>
        </section>
    </div>
</template>
