<script setup lang="ts">
import { RotateCcw } from '@lucide/vue';
import { computed, defineAsyncComponent } from 'vue';
import ItemRiwayatMengajar from '@/components/repetitif/ItemRiwayatMengajar.vue';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import LayoutPengajar from '@/layouts/LayoutPengajar.vue';
import { formatNominalFee } from '@/lib/formatFee';
import {
    useRiwayatMengajar,
    type FilterPilRiwayat,
} from '@/pages/pengajar/riwayat/useRiwayatMengajar';

const KalenderBulanan = defineAsyncComponent(
    () => import('@/components/widget/KalenderBulanan.vue'),
);

const { navigasiKe } = useNavigasiSparklab();

const {
    daftarRiwayat,
    modePeriode,
    labelBulanIni,
    tanggalMulai,
    tanggalSelesai,
    pilAktif,
    tanggalKalenderTerpilih,
    riwayatTerfilter,
    ringkasanStatistik,
    pilihTanggalKalender,
    resetFilterTanggal,
} = useRiwayatMengajar();

const labelPeriodeAktif = computed(() => {
    if (tanggalKalenderTerpilih.value) return tanggalKalenderTerpilih.value;
    if (tanggalMulai.value || tanggalSelesai.value) {
        return `${tanggalMulai.value || '...'} s/d ${tanggalSelesai.value || '...'}`;
    }
    if (modePeriode.value === 'rentang') return 'Semua Periode';
    return labelBulanIni;
});

const persenBerinsentif = computed(() => {
    if (ringkasanStatistik.value.totalSesi === 0) return 0;
    return Math.round(
        (ringkasanStatistik.value.jumlahBerinsentif /
            ringkasanStatistik.value.totalSesi) *
            100,
    );
});

const opsiPil = computed<{ nilai: FilterPilRiwayat; label: string }[]>(() => [
    { nilai: 'semua', label: `Semua Sesi (${daftarRiwayat.value.length})` },
    {
        nilai: 'Berinsentif',
        label: `Berinsentif (${daftarRiwayat.value.filter((r) => r.statusInsentif === 'Berinsentif').length})`,
    },
    {
        nilai: 'Non-Insentif',
        label: `Non-Insentif (${daftarRiwayat.value.filter((r) => r.statusInsentif === 'Non-Insentif').length})`,
    },
]);
</script>

<template>
    <LayoutPengajar
        judul-header="Riwayat"
        @klik-fab-kamera="navigasiKe('/pengajar/absensi')"
    >
        <div class="flex flex-col gap-4">
            <!-- 1. Month Switcher Segmented Control (Figma 401:829) -->
            <div
                class="flex items-center rounded-full bg-[#dee8ff]/60 p-1 backdrop-blur-md dark:bg-slate-800"
            >
                <button
                    type="button"
                    class="spark-tekan flex-1 cursor-pointer rounded-full px-3 py-2 text-[14px] font-medium tracking-[-0.16px] transition-all"
                    :class="
                        modePeriode === 'bulan'
                            ? 'bg-white text-[#0048cb] shadow-[0px_2px_4px_rgba(0,27,59,0.08)] dark:bg-slate-900 dark:text-blue-400'
                            : 'text-[#687d97]'
                    "
                    @click="modePeriode = 'bulan'"
                >
                    Bulan Ini: {{ labelBulanIni }}
                </button>
                <button
                    type="button"
                    class="spark-tekan flex-1 cursor-pointer rounded-full px-3 py-2 text-[14px] font-medium tracking-[-0.16px] transition-all"
                    :class="
                        modePeriode === 'rentang'
                            ? 'bg-white text-[#0048cb] shadow-[0px_2px_4px_rgba(0,27,59,0.08)] dark:bg-slate-900 dark:text-blue-400'
                            : 'text-[#687d97]'
                    "
                    @click="modePeriode = 'rentang'"
                >
                    Rentang Tanggal
                </button>
            </div>

            <!-- Panel Rentang Tanggal & Kalender (Saat tab Rentang Tanggal dipilih) -->
            <Transition name="spark-lipat">
                <div v-if="modePeriode === 'rentang'" class="flex flex-col gap-3">
                    <div
                        class="flex items-center gap-2 rounded-[18px] bg-white p-3 shadow-xs dark:bg-slate-900"
                    >
                        <input
                            v-model="tanggalMulai"
                            type="date"
                            aria-label="Tanggal mulai"
                            class="flex-1 rounded-xl bg-[#f0f3ff] px-3 py-2 text-xs font-medium text-[#001b3b] outline-none dark:bg-slate-800 dark:text-white"
                        />
                        <input
                            v-model="tanggalSelesai"
                            type="date"
                            aria-label="Tanggal selesai"
                            class="flex-1 rounded-xl bg-[#f0f3ff] px-3 py-2 text-xs font-medium text-[#001b3b] outline-none dark:bg-slate-800 dark:text-white"
                        />
                        <button
                            type="button"
                            class="spark-tekan flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#f0f3ff] text-[#687d97] dark:bg-slate-800"
                            title="Reset filter"
                            @click="resetFilterTanggal"
                        >
                            <RotateCcw class="size-4" />
                        </button>
                    </div>

                    <KalenderBulanan
                        :riwayat="daftarRiwayat"
                        :tanggal-terpilih="tanggalKalenderTerpilih"
                        @pilih-tanggal="pilihTanggalKalender"
                    />
                </div>
            </Transition>

            <!-- 2. Quick Filter Pills (Figma 401:834) -->
            <div class="flex gap-2 overflow-x-auto py-1">
                <button
                    v-for="pil in opsiPil"
                    :key="pil.nilai"
                    type="button"
                    class="spark-tekan shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold shadow-[0px_2px_2px_rgba(0,0,0,0.2)] transition-all"
                    :class="
                        pilAktif === pil.nilai
                            ? 'bg-[#0048cb] text-white'
                            : 'bg-[#f0f3ff] text-[#687d97] hover:bg-[#dee8ff] dark:bg-slate-900 dark:text-slate-300'
                    "
                    @click="pilAktif = pil.nilai"
                >
                    {{ pil.label }}
                </button>
            </div>

            <!-- 3. Hero Financial Overview 2x2 Grid (Figma 401:842) -->
            <section class="grid grid-cols-2 gap-2.5">
                <!-- Card 1: Total Pendapatan -->
                <div
                    class="spark-riwayat-biru flex h-[92px] flex-col justify-between rounded-[20px] p-3 text-white"
                >
                    <div class="flex items-center justify-between">
                        <span class="text-[10px] tracking-[-0.3px] uppercase">TOTAL PENDAPATAN</span>
                        <span
                            class="size-2 rounded-full bg-[#8ef8b2] shadow-[0px_0px_8px_rgba(0,126,71,0.6)]"
                        />
                    </div>
                    <p class="text-[19px] leading-[22px] font-bold">
                        {{ formatNominalFee(ringkasanStatistik.totalInsentif) }}
                    </p>
                </div>

                <!-- Card 2: Estimasi Pending -->
                <div
                    class="spark-riwayat-oranye flex h-[92px] flex-col justify-between rounded-[20px] p-3 text-white"
                >
                    <div class="flex items-center justify-between">
                        <span class="text-[10px] uppercase">ESTIMASI PENDING</span>
                        <span class="size-2 rounded-full bg-white" />
                    </div>
                    <p class="text-[19px] leading-[22px] font-bold">
                        {{ formatNominalFee(ringkasanStatistik.estimasiPending) }}
                    </p>
                </div>

                <!-- Card 3: Presensi -->
                <div
                    class="spark-riwayat-glass flex h-[92px] flex-col justify-between rounded-[20px] p-3 dark:bg-slate-900 dark:bg-none"
                >
                    <div class="flex items-center justify-between">
                        <span class="text-[10px] text-[#687d97] uppercase">PRESENSI</span>
                        <span
                            class="rounded-full bg-[#dbe1ff] px-2 py-0.5 text-[10px] font-bold text-[#0048cb]"
                        >
                            {{ ringkasanStatistik.persenPresensi }}%
                        </span>
                    </div>
                    <p class="flex items-baseline gap-1 text-[#001b3b] dark:text-white">
                        <span class="text-[24px] leading-none font-bold">
                            {{ ringkasanStatistik.totalSesi }}
                        </span>
                        <span class="text-[13px] text-[#687d97]">Sesi</span>
                    </p>
                </div>

                <!-- Card 4: Berinsentif -->
                <div
                    class="spark-riwayat-glass flex h-[92px] flex-col justify-between rounded-[20px] p-3 dark:bg-slate-900 dark:bg-none"
                >
                    <div class="flex items-center justify-between">
                        <span class="text-[10px] text-[#687d97] uppercase">BERINSENTIF</span>
                        <img
                            src="/images/figma/pgj-arrow-up-circle.svg"
                            alt=""
                            class="size-4"
                        />
                    </div>
                    <p class="flex items-baseline gap-1 text-[#001b3b] dark:text-white">
                        <span class="text-[22px] leading-none font-bold">
                            {{ ringkasanStatistik.jumlahBerinsentif }}
                        </span>
                        <span class="text-[12px] text-[#687d97]">
                            / {{ ringkasanStatistik.totalSesi }} Sesi
                        </span>
                    </p>
                    <div class="h-[6px] w-full overflow-hidden rounded-full bg-[#dee8ff]">
                        <div
                            class="h-full rounded-full bg-gradient-to-r from-[#007e47] to-[#00e480] transition-all duration-300"
                            :style="{ width: `${persenBerinsentif}%` }"
                        />
                    </div>
                </div>
            </section>

            <!-- 4. Riwayat Mengajar Stream -->
            <div class="flex flex-col gap-3">
                <div class="flex items-center justify-between px-1">
                    <h2
                        class="text-[20px] font-bold tracking-[-0.3px] text-[#001b3b] dark:text-white"
                    >
                        Riwayat Mengajar
                    </h2>
                    <span class="text-[11px] font-light text-[#687d97]">{{ labelPeriodeAktif }}</span>
                </div>

                <div v-if="riwayatTerfilter.length > 0" class="flex flex-col gap-3">
                    <ItemRiwayatMengajar
                        v-for="item in riwayatTerfilter"
                        :key="item.id"
                        :item="item"
                    />
                </div>
                <div
                    v-else
                    class="rounded-[22px] bg-white p-8 text-center text-xs font-semibold text-[#687d97] shadow-xs dark:bg-slate-900"
                >
                    Tidak ada riwayat sesi pada filter yang dipilih.
                </div>
            </div>
        </div>
    </LayoutPengajar>
</template>
