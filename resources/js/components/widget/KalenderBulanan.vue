<script setup lang="ts">
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, ChevronUp } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { RiwayatInsentif } from '@/types/insentif';

const props = withDefaults(
    defineProps<{
        riwayat: RiwayatInsentif[];
        tanggalTerpilih?: string | null;
        tampilkanTombolPerkecil?: boolean;
    }>(),
    {
        tanggalTerpilih: null,
        tampilkanTombolPerkecil: false,
    },
);

const emit = defineEmits<{
    pilihTanggal: [tanggalIso: string];
    perkecil: [];
}>();

const namaBulan = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
];

const namaHari = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];

const hariIniSistem = new Date();
const bulanAktif = ref(hariIniSistem.getMonth());
const tahunAktif = ref(hariIniSistem.getFullYear());
const tanggalHariIniIso = `${hariIniSistem.getFullYear()}-${String(hariIniSistem.getMonth() + 1).padStart(2, '0')}-${String(hariIniSistem.getDate()).padStart(2, '0')}`;

const petaStatusTanggal = computed(() => {
    const peta: Record<string, 'Berinsentif' | 'Non-Insentif'> = {};
    for (const item of props.riwayat) {
        peta[item.tanggal] = item.statusInsentif;
    }
    return peta;
});

interface SelKalender {
    tanggalIso: string;
    angka: number;
    bulanIni: boolean;
    adalahHariIni: boolean;
    status: 'Berinsentif' | 'Non-Insentif' | null;
}

const daftarSel = computed<SelKalender[]>(() => {
    const awalBulan = new Date(tahunAktif.value, bulanAktif.value, 1);
    const offsetSenin = (awalBulan.getDay() + 6) % 7;
    const jumlahHariBulanIni = new Date(tahunAktif.value, bulanAktif.value + 1, 0).getDate();
    const jumlahHariBulanLalu = new Date(tahunAktif.value, bulanAktif.value, 0).getDate();

    const sel: SelKalender[] = [];

    for (let i = offsetSenin - 1; i >= 0; i--) {
        const angka = jumlahHariBulanLalu - i;
        sel.push({
            tanggalIso: `prev-${angka}`,
            angka,
            bulanIni: false,
            adalahHariIni: false,
            status: null,
        });
    }

    for (let hari = 1; hari <= jumlahHariBulanIni; hari++) {
        const mm = String(bulanAktif.value + 1).padStart(2, '0');
        const dd = String(hari).padStart(2, '0');
        const iso = `${tahunAktif.value}-${mm}-${dd}`;
        sel.push({
            tanggalIso: iso,
            angka: hari,
            bulanIni: true,
            adalahHariIni: iso === tanggalHariIniIso,
            status: petaStatusTanggal.value[iso] ?? null,
        });
    }

    return sel;
});

function bulanSebelumnya(): void {
    if (bulanAktif.value === 0) {
        bulanAktif.value = 11;
        tahunAktif.value -= 1;
    } else {
        bulanAktif.value -= 1;
    }
}

function bulanBerikutnya(): void {
    if (bulanAktif.value === 11) {
        bulanAktif.value = 0;
        tahunAktif.value += 1;
    } else {
        bulanAktif.value += 1;
    }
}

function kelasKotakTanggal(sel: SelKalender): string {
    if (!sel.bulanIni) {
        return 'cursor-default opacity-30 text-[#041d32] dark:text-slate-400';
    }
    if (sel.adalahHariIni) {
        return 'scale-105 bg-[#075eff] font-semibold text-white shadow-[0px_4px_6px_rgba(7,94,255,0.3)]';
    }
    if (sel.status === 'Berinsentif') {
        return 'bg-[#006236] text-white';
    }
    if (sel.status === 'Non-Insentif') {
        return 'bg-[#ffb45b] text-white';
    }
    if (props.tanggalTerpilih === sel.tanggalIso) {
        return 'bg-[#dee8ff] font-semibold text-[#0048cb] dark:bg-blue-500/25 dark:text-blue-200';
    }
    return 'text-[#041d32] hover:bg-[#eef4ff] dark:text-slate-200 dark:hover:bg-slate-800';
}
</script>

<template>
    <section
        class="spark-resize rounded-[20px] bg-white p-4 shadow-[0px_4px_16px_-2px_rgba(24,50,85,0.06),0px_1px_2px_0px_rgba(24,50,85,0.03)] dark:bg-slate-900"
    >
        <!-- Month Navigation Header (Figma 540:1849) -->
        <div class="mb-2 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
                <CalendarIcon class="size-4 text-[#075eff] dark:text-blue-400" />
                <h3 class="text-[16px] leading-[22px] font-semibold text-[#041d32] dark:text-white">
                    {{ namaBulan[bulanAktif] }} {{ tahunAktif }}
                </h3>
            </div>

            <div class="flex items-center gap-1">
                <button
                    type="button"
                    class="spark-tekan flex size-8 cursor-pointer items-center justify-center rounded-full text-[#041d32] hover:bg-[#eef4ff] dark:text-slate-200 dark:hover:bg-slate-800"
                    aria-label="Bulan sebelumnya"
                    @click="bulanSebelumnya"
                >
                    <ChevronLeft class="size-4" />
                </button>
                <button
                    type="button"
                    class="spark-tekan flex size-8 cursor-pointer items-center justify-center rounded-full text-[#041d32] hover:bg-[#eef4ff] dark:text-slate-200 dark:hover:bg-slate-800"
                    aria-label="Bulan berikutnya"
                    @click="bulanBerikutnya"
                >
                    <ChevronRight class="size-4" />
                </button>
                <button
                    v-if="tampilkanTombolPerkecil"
                    type="button"
                    class="spark-tekan ml-1 inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[#eef4ff] px-2.5 text-[11px] font-bold text-[#0048cb] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-blue-400"
                    aria-label="Perkecil ke jadwal 7 hari"
                    @click="emit('perkecil')"
                >
                    <span>Perkecil</span>
                    <ChevronUp class="size-3.5" />
                </button>
            </div>
        </div>

        <!-- Day Name Header Grid (Figma 540:1862) -->
        <div class="grid grid-cols-7 pt-1 text-center">
            <span
                v-for="(hari, idx) in namaHari"
                :key="idx"
                class="py-1 text-[11px] leading-[14px] font-medium tracking-[0.33px] text-[#424656] dark:text-slate-400"
            >
                {{ hari }}
            </span>
        </div>

        <!-- Calendar Day Cells Grid (Figma 540:1877 — Kotak Tanggal Hijau/Oranye/Biru) -->
        <div class="grid grid-cols-7 gap-y-1.5 py-2 text-center">
            <button
                v-for="sel in daftarSel"
                :key="sel.tanggalIso"
                type="button"
                :disabled="!sel.bulanIni"
                class="spark-tekan mx-auto flex h-[33px] w-[35px] cursor-pointer items-center justify-center rounded-[4px] text-[13px] leading-[18px] transition-all"
                :class="kelasKotakTanggal(sel)"
                @click="sel.bulanIni && emit('pilihTanggal', sel.tanggalIso)"
            >
                {{ sel.angka }}
            </button>
        </div>

        <!-- Legend Strip (Figma 540:1994) -->
        <div
            class="mt-1 flex items-center justify-between rounded-[12px] bg-[#eef4ff] px-3 py-2 dark:bg-slate-800"
        >
            <div class="flex items-center gap-1.5">
                <span class="size-2 rounded-full bg-[#006236]" />
                <span class="text-[10px] leading-[14px] font-medium text-[#424656] dark:text-slate-300">
                    Presensi Valid
                </span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="size-2 rounded-full bg-[#ffb45b]" />
                <span class="text-[10px] leading-[14px] font-medium text-[#424656] dark:text-slate-300">
                    Non-Insentif
                </span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="size-2 rounded-full bg-[#075eff]" />
                <span class="text-[10px] leading-[14px] font-medium text-[#424656] dark:text-slate-300">
                    Hari Ini
                </span>
            </div>
        </div>
    </section>
</template>
