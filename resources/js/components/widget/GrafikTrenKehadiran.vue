<script setup lang="ts">
import { Minimize2 } from '@lucide/vue';
import { computed, ref, watch } from 'vue';
import type { TrenKehadiranBulanan } from '@/types/insentif';

const props = withDefaults(
    defineProps<{
        dataTren: TrenKehadiranBulanan[];
        diperbesar?: boolean;
    }>(),
    {
        diperbesar: false,
    },
);

const emit = defineEmits<{
    togglePerbesar: [];
}>();

const bulanDipilih = ref(5); // Juni (index 5), -1 = Semua / Setahun
const tahunDipilih = ref('2026');
const indeksHover = ref<number | null>(null);
const indeksTerpilih = ref<number | null>(null);

watch(
    () => [props.diperbesar, bulanDipilih.value, tahunDipilih.value],
    () => {
        indeksHover.value = null;
        indeksTerpilih.value = null;
    },
);

const dataBulanAktif = computed(() =>
    bulanDipilih.value < 0
        ? null
        : (props.dataTren[bulanDipilih.value] ?? props.dataTren[0]),
);

const jumlahHariBulanAktif = computed(() =>
    bulanDipilih.value < 0
        ? 12
        : new Date(Number(tahunDipilih.value), bulanDipilih.value + 1, 0).getDate(),
);

const batangAktif = computed(() => {
    const bulan = dataBulanAktif.value;
    if (props.diperbesar && bulanDipilih.value >= 0 && bulan) {
        const totalHari = jumlahHariBulanAktif.value;
        const dasar = bulan.jumlahHadir;
        const tahunAngka = Number(tahunDipilih.value);

        return Array.from({ length: totalHari }, (_, idx) => {
            const hari = idx + 1;
            const eksisting = bulan.detailHarian.find(
                (d) => d.hari === hari,
            );
            const nilai = eksisting
                ? eksisting.jumlahHadir
                : Math.max(
                      9,
                      Math.min(
                          28,
                          dasar + ((hari * 5 + bulanDipilih.value * 3 + tahunAngka) % 9) - 4,
                      ),
                  );
            return {
                label: `${hari}`,
                nilai,
            };
        });
    }

    return props.dataTren.map((b) => ({
        label: b.bulan,
        nilai: b.jumlahHadir,
    }));
});

const nilaiMaksimal = computed(() =>
    Math.max(28, ...batangAktif.value.map((d) => d.nilai)),
);

function adalahBarAktif(idx: number): boolean {
    return indeksHover.value === idx || indeksTerpilih.value === idx;
}

function klikBar(idx: number): void {
    indeksTerpilih.value = indeksTerpilih.value === idx ? null : idx;
    if (!props.diperbesar) {
        bulanDipilih.value = idx;
    }
}
</script>

<template>
    <section
        class="spark-resize spark-hover-kartu spark-card-shadow flex h-full min-w-0 cursor-pointer flex-col justify-between rounded-[24px] bg-white p-4 sm:p-5 dark:bg-slate-900"
        @click="emit('togglePerbesar')"
    >
        <!-- Header -->
        <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div>
                <h3
                    class="text-lg leading-tight font-semibold tracking-[-0.2px] text-[#1b2559] sm:text-xl dark:text-white"
                >
                    Tren Kehadiran
                </h3>
                <p v-if="diperbesar" class="text-xs font-medium text-[#707eae] dark:text-slate-400">
                    <template v-if="bulanDipilih < 0">
                        Ringkasan Tahunan &middot; {{ tahunDipilih }} (12 bulan)
                    </template>
                    <template v-else>
                        Detail Harian &middot; {{ dataBulanAktif?.bulan }} {{ tahunDipilih }} ({{
                            jumlahHariBulanAktif
                        }}
                        hari)
                    </template>
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2" @click.stop>
                <template v-if="diperbesar">
                    <select
                        v-model.number="bulanDipilih"
                        aria-label="Pilih bulan"
                        class="rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 py-1.5 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                        <option :value="-1">Semua / Setahun</option>
                        <option
                            v-for="item in dataTren"
                            :key="item.indeksBulan"
                            :value="item.indeksBulan"
                        >
                            {{ item.bulan }}
                        </option>
                    </select>
                    <select
                        v-model="tahunDipilih"
                        aria-label="Pilih tahun"
                        class="rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 py-1.5 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                        <option value="2026">2026</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                    </select>
                </template>

                <button
                    type="button"
                    class="spark-tekan flex cursor-pointer items-center justify-center gap-1.5 transition-colors"
                    :class="
                        diperbesar
                            ? 'rounded-full bg-[#1b2559] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2b3674]'
                            : 'size-10 rounded-full bg-[#e5f3eb] hover:bg-emerald-100'
                    "
                    :title="diperbesar ? 'Kembali ringkas' : 'Perbesar detail harian'"
                    @click="emit('togglePerbesar')"
                >
                    <Minimize2 v-if="diperbesar" class="size-3.5" />
                    <img
                        v-else
                        src="/images/figma/ikon-bar-chart.svg"
                        alt="Tren Kehadiran"
                        class="size-6 object-contain"
                    />
                    <span v-if="diperbesar">Kembali ringkas</span>
                </button>
            </div>
        </div>

        <!-- Area Grafik Batang (Scrollable horizontal ringan pada layar sempit) -->
        <div class="mt-4 w-full overflow-x-auto pb-1">
            <div
                class="relative flex h-[204px] flex-col justify-end pt-5"
                :class="diperbesar && bulanDipilih >= 0 ? 'min-w-[540px] lg:min-w-0' : 'min-w-[310px] sm:min-w-0'"
            >
                <!-- Garis Target High Line = 22 (Label ditempatkan rapi di atas garis agar tidak menimpa bar terakhir) -->
                <div
                    class="pointer-events-none absolute right-0 left-0 z-20 flex items-center"
                    :style="{ bottom: `${Math.round((22 / nilaiMaksimal) * 100)}%` }"
                >
                    <div class="h-px flex-1 border-t border-dashed border-[#4318ff]/55" />
                    <span
                        class="-mt-5 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-[#4318ff] shadow-xs dark:bg-slate-900/95 dark:text-indigo-300"
                    >
                        Target: 22
                    </span>
                </div>

                <!-- Baris Batang (Default pudar #E2E8F0, menyala #0057FF saat hover/focus/klik) -->
                <div
                    class="relative z-10 flex h-full items-end"
                    :class="diperbesar && bulanDipilih >= 0 ? 'gap-1 sm:gap-1.5' : 'gap-1 sm:gap-2'"
                >
                    <button
                        v-for="(bar, idx) in batangAktif"
                        :key="`${bar.label}-${idx}`"
                        type="button"
                        class="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 outline-none"
                        @mouseenter="indeksHover = idx"
                        @mouseleave="indeksHover = null"
                        @focus="indeksHover = idx"
                        @blur="indeksHover = null"
                        @click.stop="klikBar(idx)"
                    >
                        <!-- Tooltip Nilai Kehadiran -->
                        <span
                            class="rounded-md bg-[#1b2559] px-1.5 py-0.5 text-[10px] font-bold text-white shadow-xs transition-all duration-150"
                            :class="
                                adalahBarAktif(idx)
                                    ? 'translate-y-0 opacity-100'
                                    : 'pointer-events-none translate-y-1 opacity-0'
                            "
                        >
                            {{ bar.nilai }}
                        </span>

                        <!-- Batang -->
                        <div
                            class="w-full rounded-[8px] transition-all duration-200"
                            :class="[
                                diperbesar ? 'max-w-[22px]' : 'max-w-[34px]',
                                adalahBarAktif(idx)
                                    ? 'bg-[#0057FF] shadow-[0px_4px_12px_rgba(0,87,255,0.35)]'
                                    : 'bg-[#E2E8F0] dark:bg-slate-800',
                            ]"
                            :style="{
                                height: `${Math.max(14, Math.round((bar.nilai / nilaiMaksimal) * 100))}%`,
                            }"
                        />

                        <!-- Label Sumbu X -->
                        <span
                            class="whitespace-nowrap font-semibold transition-colors"
                            :class="[
                                diperbesar && bulanDipilih >= 0 ? 'text-[10px] sm:text-[11px]' : 'text-[10px] sm:text-[12px]',
                                adalahBarAktif(idx)
                                    ? 'text-[#0057FF] dark:text-blue-400'
                                    : 'text-[#1b2559] dark:text-slate-300',
                            ]"
                        >
                            {{ bar.label }}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>
