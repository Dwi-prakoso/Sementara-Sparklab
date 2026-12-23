<script setup lang="ts">
import { Star } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { PenilaianMurid } from '@/types/penilaian';

const props = defineProps<{
    penilaian: PenilaianMurid;
}>();

const catatanDiperluas = ref(false);
const catatanPanjang = computed(() => (props.penilaian.catatan ?? '').length > 72);

const skorRataRata = computed(() => {
    const { pemahamanMateri, kemandirian, sikap } = props.penilaian.skor;
    return Number(((pemahamanMateri + kemandirian + sikap) / 3).toFixed(1));
});

const daftarKriteria = computed(() => [
    { label: 'Pemahaman Materi', nilai: props.penilaian.skor.pemahamanMateri },
    { label: 'Kemandirian', nilai: props.penilaian.skor.kemandirian },
    { label: 'Sikap', nilai: props.penilaian.skor.sikap },
]);

const warnaKehadiran = computed(() => {
    switch (props.penilaian.statusKehadiran) {
        case 'Hadir':
            return 'text-[#008c26] dark:text-emerald-400';
        case 'Izin':
            return 'text-amber-600 dark:text-amber-400';
        case 'Sakit':
            return 'text-sky-600 dark:text-sky-400';
        default:
            return 'text-[#ce0000] dark:text-rose-400';
    }
});
</script>

<template>
    <article
        class="spark-hover-kartu flex flex-col justify-between overflow-hidden rounded-[24px] bg-white shadow-[0px_4px_8px_rgba(0,0,0,0.25)] dark:bg-slate-900"
    >
        <!-- Bagian Atas: Identitas & Skor -->
        <div class="p-5 pb-4">
            <h3 class="text-lg font-semibold text-[#1b2559] sm:text-xl dark:text-white">
                {{ penilaian.namaMurid }}
            </h3>
            <p class="mt-0.5 text-sm font-medium text-[#1b2559]/85 dark:text-slate-300">
                {{ penilaian.namaSekolah }}
            </p>
            <p class="text-xs font-medium text-[#687d97] dark:text-slate-400">
                {{ penilaian.kelas }} &middot; {{ penilaian.tanggal }}
            </p>

            <!-- Skor Total (Bintang 1-3) -->
            <div class="mt-3 flex items-center justify-between">
                <div class="flex items-center gap-1" :aria-label="`Skor total ${skorRataRata} dari 3`">
                    <Star
                        v-for="n in 3"
                        :key="n"
                        class="size-6 transition-transform"
                        :class="
                            n <= Math.round(skorRataRata)
                                ? 'fill-[#fc6901] text-[#fc6901]'
                                : 'fill-[#c7cfde] text-[#c7cfde] dark:fill-slate-700 dark:text-slate-700'
                        "
                    />
                </div>
                <span class="text-lg font-bold text-[#1b2559] dark:text-white">
                    {{ skorRataRata.toString().replace('.', ',') }}/3
                </span>
            </div>

            <!-- 3 Kriteria -->
            <div class="mt-4 flex flex-col gap-2">
                <div
                    v-for="kriteria in daftarKriteria"
                    :key="kriteria.label"
                    class="flex items-center justify-between text-sm"
                >
                    <span class="font-medium text-[#1b2559] dark:text-slate-200">
                        {{ kriteria.label }}
                    </span>
                    <div class="flex items-center gap-2">
                        <div class="flex items-center gap-0.5">
                            <Star
                                v-for="n in 3"
                                :key="n"
                                class="size-4"
                                :class="
                                    n <= kriteria.nilai
                                        ? 'fill-[#fc6901] text-[#fc6901]'
                                        : 'fill-[#c7cfde] text-[#c7cfde] dark:fill-slate-700 dark:text-slate-700'
                                "
                            />
                        </div>
                        <span class="w-4 text-right font-semibold text-[#1b2559] dark:text-white">
                            {{ kriteria.nilai }}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer Kehadiran & Catatan (Figma #d9d9d980) -->
        <div class="bg-[#d9d9d9]/50 px-5 py-3.5 dark:bg-slate-800/80">
            <p class="text-sm font-semibold" :class="warnaKehadiran">
                Kehadiran {{ penilaian.kehadiranPersen }}% &middot; {{ penilaian.statusKehadiran }}
            </p>
            <p
                class="mt-1 text-xs leading-relaxed text-[#1b2559]/85 dark:text-slate-300"
                :class="catatanDiperluas ? '' : 'line-clamp-2'"
            >
                Catatan: {{ penilaian.catatan || 'Belum ada catatan khusus.' }}
            </p>
            <button
                v-if="catatanPanjang"
                type="button"
                class="mt-1 cursor-pointer text-[11px] font-bold text-[#075eff] hover:underline dark:text-blue-400"
                @click="catatanDiperluas = !catatanDiperluas"
            >
                {{ catatanDiperluas ? 'Sembunyikan' : 'Selengkapnya' }}
            </button>
        </div>
    </article>
</template>
