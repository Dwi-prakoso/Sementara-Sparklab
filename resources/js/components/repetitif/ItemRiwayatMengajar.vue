<script setup lang="ts">
import BadgeStatusInsentif from '@/components/repetitif/BadgeStatusInsentif.vue';
import type { RiwayatInsentif } from '@/types/insentif';

defineProps<{
    item: RiwayatInsentif;
}>();

function formatNominal(nominal: number): string {
    if (nominal <= 0) return 'Rp 0';
    return `+Rp ${nominal.toLocaleString('id-ID')}`;
}
</script>

<template>
    <article
        class="spark-glass spark-hover-kartu flex flex-col gap-2 rounded-[22px] border border-white/60 p-4 shadow-[0px_6px_22px_rgba(7,94,255,0.06)] dark:border-slate-800"
    >
        <!-- Baris Atas: Tanggal & Badge Insentif -->
        <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-medium text-[#0048cb] dark:text-blue-400">
                {{ item.tanggalTampil }}
            </span>
            <BadgeStatusInsentif :status="item.statusInsentif" varian="pengajar" />
        </div>

        <!-- Baris Tengah: Sekolah & Nominal -->
        <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
                <h4 class="truncate text-base font-bold text-[#001b3b] dark:text-white">
                    {{ item.namaSekolah }}
                </h4>
                <p class="mt-0.5 text-xs text-[#687d97] dark:text-slate-400">
                    {{ item.kelas }} · {{ item.jamMasuk }} – {{ item.jamPulang }} WIB
                </p>
            </div>
            <div class="shrink-0 text-right">
                <p
                    class="text-base font-bold"
                    :class="
                        item.nominal > 0
                            ? 'text-[#006236] dark:text-emerald-400'
                            : 'text-[#687d97] dark:text-slate-400'
                    "
                >
                    {{ formatNominal(item.nominal) }}
                </p>
            </div>
        </div>

        <p class="text-[11px] text-[#687d97] dark:text-slate-400">
            {{ item.catatanSingkat }}
        </p>
    </article>
</template>
