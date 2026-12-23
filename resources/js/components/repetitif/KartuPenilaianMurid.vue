<script setup lang="ts">
import { Star } from '@lucide/vue';
import { computed } from 'vue';
import type { StatusKehadiranMurid } from '@/types/murid';
import type { PenilaianMurid, SkorKriteriaMurid } from '@/types/penilaian';

const props = defineProps<{
    penilaian: PenilaianMurid;
}>();

const emit = defineEmits<{
    ubahStatus: [muridId: string, status: StatusKehadiranMurid];
    ubahSkor: [muridId: string, bidang: keyof SkorKriteriaMurid, nilai: number];
    ubahCatatan: [muridId: string, catatan: string];
}>();

const daftarStatus: StatusKehadiranMurid[] = ['Hadir', 'Izin', 'Sakit', 'Alpha'];

const daftarKriteria: { kunci: keyof SkorKriteriaMurid; label: string }[] = [
    { kunci: 'pemahamanMateri', label: 'Pemahaman Materi' },
    { kunci: 'kemandirian', label: 'Kemandirian' },
    { kunci: 'sikap', label: 'Sikap' },
];

const rataRataSkor = computed(() => {
    const { pemahamanMateri, kemandirian, sikap } = props.penilaian.skor;
    return Number(((pemahamanMateri + kemandirian + sikap) / 3).toFixed(1));
});

const labelPredikat = computed(() => {
    if (rataRataSkor.value >= 2.7) return 'Sangat Aktif & Eksploratif';
    if (rataRataSkor.value >= 2) return 'Berkembang Baik & Kooperatif';
    return 'Perlu Pendampingan Tambahan';
});
</script>

<template>
    <article
        class="spark-glass spark-hover-kartu flex flex-col gap-3 rounded-[22px] border border-white/60 p-4 shadow-[0px_8px_24px_rgba(0,0,0,0.04)] dark:border-slate-800"
    >
        <!-- Header Identitas Murid -->
        <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
                <h3 class="truncate text-base font-bold text-[#001b3b] dark:text-white">
                    {{ penilaian.namaMurid }}
                </h3>
                <p class="text-[11px] text-[#687d97] dark:text-slate-400">
                    NIS: {{ penilaian.nis }} &bull; No. Absen {{ penilaian.nomorAbsen }} &bull;
                    {{ penilaian.kelas }}
                </p>
            </div>
            <span
                class="mt-1 size-3 shrink-0 rounded-full transition-colors"
                :class="
                    penilaian.sudahDinilai
                        ? 'bg-[#0048cb] ring-4 ring-[#0048cb]/15'
                        : 'bg-slate-300 dark:bg-slate-600'
                "
                :title="penilaian.sudahDinilai ? 'Sudah dinilai' : 'Belum dinilai'"
            />
        </div>

        <!-- Toggle Kehadiran 4 Pilihan -->
        <div
            class="grid grid-cols-4 gap-1 rounded-full bg-[#dee8ff]/70 p-1 dark:bg-slate-800"
        >
            <button
                v-for="status in daftarStatus"
                :key="status"
                type="button"
                class="spark-tekan cursor-pointer rounded-full py-1.5 text-[11px] font-bold tracking-wide transition-all"
                :class="
                    penilaian.statusKehadiran === status
                        ? 'bg-[#001b3b] text-[#f9f9ff] shadow-xs dark:bg-[#075eff]'
                        : 'text-[#687d97] hover:text-[#001b3b] dark:text-slate-400 dark:hover:text-white'
                "
                @click="emit('ubahStatus', penilaian.muridId, status)"
            >
                {{ status }}
            </button>
        </div>

        <!-- Form Penilaian 3 Kriteria (Hanya tampil jika status Hadir) -->
        <Transition name="spark-lipat">
            <div
                v-if="penilaian.statusKehadiran === 'Hadir'"
                class="flex flex-col gap-3 rounded-[18px] bg-[#f0f3ff] p-3.5 dark:bg-slate-800/80"
            >
                <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold tracking-wide text-[#0048cb] uppercase dark:text-blue-400">
                        Skor Pemahaman & Partisipasi
                    </span>
                    <div class="flex items-baseline gap-1">
                        <span class="text-base font-bold text-[#0048cb] dark:text-blue-400">
                            {{ rataRataSkor }}
                        </span>
                        <span class="text-xs text-[#687d97] dark:text-slate-400">/ 3</span>
                    </div>
                </div>

                <!-- 3 Kriteria Bintang 1-3 -->
                <div class="flex flex-col gap-2">
                    <div
                        v-for="kriteria in daftarKriteria"
                        :key="kriteria.kunci"
                        class="flex items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 dark:bg-slate-900/70"
                    >
                        <span class="text-xs font-semibold text-[#001b3b] dark:text-slate-200">
                            {{ kriteria.label }}
                        </span>
                        <div class="flex items-center gap-1.5">
                            <button
                                v-for="bintang in 3"
                                :key="bintang"
                                type="button"
                                class="spark-bintang cursor-pointer p-0.5"
                                :aria-label="`${kriteria.label} ${bintang} bintang`"
                                @click="emit('ubahSkor', penilaian.muridId, kriteria.kunci, bintang)"
                            >
                                <Star
                                    class="size-5 transition-colors"
                                    :class="
                                        bintang <= penilaian.skor[kriteria.kunci]
                                            ? 'fill-[#fc6901] text-[#fc6901]'
                                            : 'fill-slate-200 text-slate-300 dark:fill-slate-700 dark:text-slate-600'
                                    "
                                />
                            </button>
                        </div>
                    </div>
                </div>

                <p class="text-xs font-semibold text-[#001b3b] dark:text-slate-200">
                    {{ labelPredikat }}
                </p>

                <input
                    :value="penilaian.catatan"
                    type="text"
                    placeholder="Tambahkan catatan perkembangan murid..."
                    class="w-full rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs text-[#001b3b] outline-none focus:border-[#0048cb] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    @input="
                        emit(
                            'ubahCatatan',
                            penilaian.muridId,
                            ($event.target as HTMLInputElement).value,
                        )
                    "
                />
            </div>

            <!-- Info Singkat Jika Selain Hadir -->
            <div
                v-else
                class="rounded-[16px] bg-slate-100/90 px-3.5 py-2.5 text-xs text-[#687d97] dark:bg-slate-800/60 dark:text-slate-400"
            >
                Form penilaian bintang disembunyikan karena murid berstatus
                <strong class="text-[#001b3b] dark:text-white">{{ penilaian.statusKehadiran }}</strong>.
            </div>
        </Transition>
    </article>
</template>
