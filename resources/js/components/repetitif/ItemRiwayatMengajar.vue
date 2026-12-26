<script setup lang="ts">
import { Building2, ChevronDown, ChevronUp, ImageOff } from '@lucide/vue';
import { ref } from 'vue';
import BadgeStatusInsentif from '@/components/repetitif/BadgeStatusInsentif.vue';
import { formatNominalFee } from '@/lib/formatFee';
import type { RiwayatInsentif } from '@/types/insentif';

const props = defineProps<{
    item: RiwayatInsentif;
}>();

const detailTerbuka = ref(false);

function labelNominal(): string {
    const hasil = formatNominalFee(
        props.item.nominal,
        props.item.statusPerhitunganFee,
    );
    if (
        props.item.nominal !== null &&
        props.item.nominal > 0 &&
        props.item.statusPerhitunganFee !== 'pending' &&
        props.item.statusPerhitunganFee !== 'missing'
    ) {
        return `+${hasil}`;
    }
    return hasil;
}
</script>

<template>
    <article
        class="spark-glass spark-hover-kartu flex flex-col gap-2 rounded-[20px] border border-white/60 p-4 shadow-[0px_6px_22px_rgba(7,94,255,0.06)] dark:border-slate-800"
    >
        <!-- Baris Atas: Tanggal, Badge Jenis & Status Insentif -->
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
                <span class="text-xs font-semibold text-[#0048cb] dark:text-blue-400">
                    {{ item.tanggalTampil }}
                </span>
                <span
                    v-if="item.jenisKegiatan === 'office_only'"
                    class="inline-flex items-center gap-1 rounded-full bg-[#e8f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
                >
                    <Building2 class="size-3" />
                    Office Only
                </span>
            </div>
            <BadgeStatusInsentif :status="item.statusInsentif" varian="pengajar" />
        </div>

        <!-- Baris Tengah: Sekolah & Nominal (Anti-Crash fee: null) -->
        <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
                <h4 class="truncate text-sm font-bold text-[#001b3b] sm:text-base dark:text-white">
                    {{ item.namaSekolah }}
                </h4>
                <p class="mt-0.5 text-xs text-[#687d97] dark:text-slate-400">
                    {{ item.kelas }} &middot; {{ item.jamMasuk }} &ndash; {{ item.jamPulang }} WIB
                </p>
            </div>
            <div class="shrink-0 text-right">
                <p
                    class="text-sm font-bold sm:text-base"
                    :class="
                        item.nominal !== null && item.nominal > 0
                            ? 'text-[#006236] dark:text-emerald-400'
                            : 'text-[#687d97] dark:text-slate-400'
                    "
                >
                    {{ labelNominal() }}
                </p>
            </div>
        </div>

        <!-- Footer Ringkas + Toggle Rincian 3 Komponen Fee -->
        <div class="flex items-center justify-between gap-2 pt-0.5">
            <p class="truncate text-[11px] text-[#687d97] dark:text-slate-400">
                {{ item.catatanSingkat }}
            </p>
            <button
                type="button"
                class="spark-tekan inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#f0f3ff] px-2.5 py-1 text-[11px] font-bold text-[#0048cb] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-blue-400"
                @click="detailTerbuka = !detailTerbuka"
            >
                <span>{{ detailTerbuka ? 'Tutup Rincian' : 'Rincian Fee' }}</span>
                <ChevronUp v-if="detailTerbuka" class="size-3.5" />
                <ChevronDown v-else class="size-3.5" />
            </button>
        </div>

        <!-- Panel Expand: Rincian 3 Komponen Fee & Status Retensi Foto (> 6 Bulan) -->
        <Transition name="spark-lipat">
            <div
                v-if="detailTerbuka"
                class="mt-1 flex flex-col gap-2.5 rounded-2xl bg-[#f4f7fe] p-3 text-xs dark:bg-slate-800/80"
            >
                <div v-if="item.rincianFee" class="grid grid-cols-3 gap-2 text-center">
                    <div class="rounded-xl bg-white p-2 dark:bg-slate-900">
                        <p class="text-[10px] font-medium text-[#687d97]">Mengajar</p>
                        <p class="mt-0.5 font-bold text-[#001b3b] dark:text-white">
                            {{ formatNominalFee(item.rincianFee.mengajar) }}
                        </p>
                    </div>
                    <div class="rounded-xl bg-white p-2 dark:bg-slate-900">
                        <p class="text-[10px] font-medium text-[#687d97]">Durasi</p>
                        <p class="mt-0.5 font-bold text-[#001b3b] dark:text-white">
                            {{ formatNominalFee(item.rincianFee.durasi) }}
                        </p>
                    </div>
                    <div class="rounded-xl bg-white p-2 dark:bg-slate-900">
                        <p class="text-[10px] font-medium text-[#687d97]">Transport</p>
                        <p class="mt-0.5 font-bold text-[#001b3b] dark:text-white">
                            {{ formatNominalFee(item.rincianFee.transport) }}
                        </p>
                    </div>
                </div>
                <p
                    v-else
                    class="rounded-xl bg-white p-2.5 text-center text-[11px] font-semibold text-[#687d97] dark:bg-slate-900 dark:text-slate-300"
                >
                    {{ formatNominalFee(item.nominal, item.statusPerhitunganFee) }}
                </p>

                <!-- Fallback Foto Retensi > 6 Bulan -->
                <div
                    v-if="item.fotoKedaluwarsa"
                    class="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/80 px-3 py-2 text-[11px] text-[#687d97] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400"
                >
                    <ImageOff class="size-4 shrink-0 text-slate-400" />
                    <span>Foto sudah dihapus otomatis (&gt; 6 bulan) sesuai kebijakan retensi.</span>
                </div>
            </div>
        </Transition>
    </article>
</template>
