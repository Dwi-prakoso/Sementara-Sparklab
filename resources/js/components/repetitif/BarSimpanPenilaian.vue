<script setup lang="ts">
import { CheckCircle2, Info } from '@lucide/vue';
import { computed } from 'vue';

const props = defineProps<{
    jumlahDinilai: number;
    totalMurid: number;
    sudahDisimpan: boolean;
}>();

const emit = defineEmits<{
    simpan: [];
    bukaCheckout: [];
}>();

const persenSelesai = computed(() => {
    if (props.totalMurid === 0) return 0;
    return Math.min(100, Math.round((props.jumlahDinilai / props.totalMurid) * 100));
});

const semuaSelesai = computed(
    () => props.totalMurid > 0 && props.jumlahDinilai >= props.totalMurid,
);
</script>

<template>
    <aside
        class="sticky bottom-20 z-20 mx-auto w-full max-w-2xl px-1 sm:bottom-24"
    >
        <div
            class="flex flex-col gap-2.5 rounded-[22px] border border-white/80 bg-white/95 p-3.5 shadow-[0px_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
        >
            <!-- Baris Info & Progress Angka -->
            <div class="flex items-center justify-between gap-2 px-1">
                <div class="flex min-w-0 items-center gap-1.5">
                    <CheckCircle2
                        v-if="semuaSelesai || sudahDisimpan"
                        class="size-4 shrink-0 text-[#008c26]"
                    />
                    <Info v-else class="size-4 shrink-0 text-[#0048cb]" />
                    <p class="truncate text-xs font-medium text-[#001b3b] dark:text-slate-200">
                        {{
                            sudahDisimpan
                                ? 'Penilaian tersimpan! Tombol Check-out telah terbuka.'
                                : semuaSelesai
                                  ? 'Semua murid dinilai. Simpan untuk membuka Check-out.'
                                  : 'Selesaikan semua penilaian murid untuk Check-out.'
                        }}
                    </p>
                </div>
                <span class="shrink-0 text-xs font-bold text-[#0048cb] dark:text-blue-400">
                    {{ jumlahDinilai }}/{{ totalMurid }}
                </span>
            </div>

            <!-- Progress Bar Halus -->
            <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#dee8ff] dark:bg-slate-800">
                <div
                    class="h-full rounded-full bg-[#0048cb] transition-all duration-300 ease-out"
                    :style="{ width: `${persenSelesai}%` }"
                />
            </div>

            <!-- Tombol Aksi -->
            <div class="flex flex-col gap-2 sm:flex-row">
                <button
                    type="button"
                    class="spark-tekan flex flex-1 cursor-pointer items-center justify-center rounded-[16px] bg-[#0048cb] px-4 py-2.5 text-sm font-semibold text-white shadow-[0px_8px_16px_rgba(7,94,255,0.28)] transition-colors hover:bg-[#075eff] disabled:cursor-not-allowed disabled:opacity-60"
                    :disabled="totalMurid === 0"
                    @click="emit('simpan')"
                >
                    Simpan Penilaian Murid ({{ jumlahDinilai }}/{{ totalMurid }})
                </button>

                <button
                    v-if="sudahDisimpan"
                    type="button"
                    class="spark-tekan flex cursor-pointer items-center justify-center rounded-[16px] bg-[#008c26] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-emerald-700"
                    @click="emit('bukaCheckout')"
                >
                    Check-out / Absen Pulang
                </button>
            </div>
        </div>
    </aside>
</template>
