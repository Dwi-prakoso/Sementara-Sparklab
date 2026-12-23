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
    <section
        role="button"
        tabindex="0"
        class="spark-gradasi-biru spark-hover-kartu spark-card-shadow flex h-full min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[24px] p-4 text-white sm:p-5"
        @click="emit('lihatSelengkapnya')"
        @keydown.enter="emit('lihatSelengkapnya')"
    >
        <!-- Header dengan Lencana Clipboard Figma -->
        <div class="flex items-center gap-2.5">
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

        <p class="text-sm font-semibold text-white">
            {{ hadir }} dari {{ totalPengajar }} pengajar hadir
        </p>

        <!-- Stacked Progress Bar (Figma 312:683) -->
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

        <!-- Panel Rating 5 Kriteria (Figma 314:680) -->
        <div
            class="flex items-center justify-between gap-2 rounded-[22px] bg-[#1b2559]/90 px-3.5 py-2.5"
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
                            ? 'fill-[#fc6901] text-[#fc6901]'
                            : 'fill-white/25 text-white/30'
                    "
                />
            </div>
        </div>

        <!-- Tombol Lihat Selengkapnya (Figma 314:681) -->
        <button
            type="button"
            class="spark-tekan h-[34px] w-full cursor-pointer rounded-[17px] bg-white text-center text-[15px] font-semibold text-[#1b2559] transition-colors hover:bg-slate-100"
            @click.stop="emit('lihatSelengkapnya')"
        >
            Lihat Selengkapnya
        </button>
    </section>
</template>
