<script setup lang="ts">
import {
    Calculator,
    Clock,
    Download,
    RotateCcw,
    Save,
    Search,
    SlidersHorizontal,
    Wallet,
} from '@lucide/vue';
import { useFinanceAdmin } from '@/composables/admin/useFinanceAdmin';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';

const {
    cariPengajar,
    tanggalMulai,
    tanggalSelesai,
    filterStatus,
    formParameter,
    rekapTerfilter,
    ringkasanFinance,
    simpanParameterFinance,
    resetFilter,
    unduhRekapFinanceCsv,
} = useFinanceAdmin();

function formatRupiah(nilai: number | null): string {
    if (nilai === null) return 'Menunggu check-out';
    return `Rp ${nilai.toLocaleString('id-ID')}`;
}
</script>

<template>
    <LayoutAdmin
        judul-halaman="Finance & Rekap Insentif"
        subjudul-halaman="Kelola perhitungan komponen fee pengajar (mengajar, durasi, transport) serta parameter tarif insentif."
    >
        <!-- Baris 1: 4 Kartu Ringkasan Finance -->
        <div class="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
                class="spark-kpi-card flex flex-col justify-between rounded-[22px] bg-white p-5 dark:border dark:border-slate-800 dark:bg-slate-900"
            >
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold tracking-wide text-[#707eae] uppercase dark:text-slate-400">
                        Total Fee Terhitung
                    </span>
                    <div class="flex size-9 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#075eff] dark:bg-blue-500/20 dark:text-blue-400">
                        <Wallet class="size-4" />
                    </div>
                </div>
                <p class="mt-3 text-2xl font-bold tracking-tight text-[#1b2559] sm:text-3xl dark:text-white">
                    Rp {{ ringkasanFinance.totalFee.toLocaleString('id-ID') }}
                </p>
                <p class="mt-1 text-xs font-medium text-[#687d97] dark:text-slate-400">
                    Dari {{ ringkasanFinance.jumlahCalculated }} sesi selesai
                </p>
            </div>

            <div
                class="flex flex-col justify-between rounded-[22px] bg-[#111827] p-5 text-white shadow-md dark:bg-white dark:text-[#111827]"
            >
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold tracking-wide text-slate-300 uppercase dark:text-[#64748b]">
                        Mengajar &amp; Durasi
                    </span>
                    <div class="flex size-9 items-center justify-center rounded-xl bg-white/15 text-blue-300 dark:bg-[#e8f0ff] dark:text-[#075eff]">
                        <Calculator class="size-4" />
                    </div>
                </div>
                <p class="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    Rp {{ (ringkasanFinance.totalMengajar + ringkasanFinance.totalDurasiFee).toLocaleString('id-ID') }}
                </p>
                <p class="mt-1 text-xs font-medium text-slate-300 dark:text-[#64748b]">
                    Mengajar Rp {{ ringkasanFinance.totalMengajar.toLocaleString('id-ID') }} &middot; Durasi Rp {{ ringkasanFinance.totalDurasiFee.toLocaleString('id-ID') }}
                </p>
            </div>

            <div
                class="flex flex-col justify-between rounded-[22px] bg-[#111827] p-5 text-white shadow-md dark:bg-white dark:text-[#111827]"
            >
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold tracking-wide text-slate-300 uppercase dark:text-[#64748b]">
                        Komponen Transport
                    </span>
                    <div class="flex size-9 items-center justify-center rounded-xl bg-white/15 text-emerald-300 dark:bg-emerald-50 dark:text-emerald-600">
                        <Clock class="size-4" />
                    </div>
                </div>
                <p class="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    Rp {{ ringkasanFinance.totalTransport.toLocaleString('id-ID') }}
                </p>
                <p class="mt-1 text-xs font-medium text-slate-300 dark:text-[#64748b]">
                    Total durasi tercatat: {{ ringkasanFinance.totalJam }} jam
                </p>
            </div>

            <div
                class="spark-kpi-card flex flex-col justify-between rounded-[22px] bg-white p-5 dark:border dark:border-slate-800 dark:bg-slate-900"
            >
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold tracking-wide text-[#707eae] uppercase dark:text-slate-400">
                        Status Perhitungan
                    </span>
                    <div class="flex size-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                        <SlidersHorizontal class="size-4" />
                    </div>
                </div>
                <div class="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
                    <span class="rounded-full bg-[#e5f3eb] px-2.5 py-1 text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300">
                        Calculated: {{ ringkasanFinance.jumlahCalculated }}
                    </span>
                    <span class="rounded-full bg-amber-100 px-2.5 py-1 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                        Pending: {{ ringkasanFinance.jumlahPending }}
                    </span>
                    <span class="rounded-full bg-rose-100 px-2.5 py-1 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                        Missing: {{ ringkasanFinance.jumlahMissing }}
                    </span>
                </div>
                <p class="mt-1 text-xs font-medium text-[#687d97] dark:text-slate-400">
                    Total {{ ringkasanFinance.totalSesi }} catatan absensi
                </p>
            </div>
        </div>

        <!-- Baris 2: Filter Rekap Finance -->
        <div class="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
            <div
                class="flex h-11 items-center gap-2 rounded-[16px] bg-white px-3.5 shadow-xs lg:col-span-3 dark:bg-slate-900"
            >
                <Search class="size-4 shrink-0 text-[#687d97]" />
                <input
                    v-model="cariPengajar"
                    type="text"
                    placeholder="Cari pengajar atau sekolah..."
                    class="w-full bg-transparent text-xs font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] sm:text-sm dark:text-white"
                />
            </div>

            <input
                v-model="tanggalMulai"
                type="date"
                aria-label="Tanggal mulai"
                class="h-11 rounded-[16px] bg-white px-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            />

            <input
                v-model="tanggalSelesai"
                type="date"
                aria-label="Tanggal selesai"
                class="h-11 rounded-[16px] bg-white px-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            />

            <select
                v-model="filterStatus"
                aria-label="Status perhitungan"
                class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Status Fee</option>
                <option value="calculated">Calculated</option>
                <option value="pending">Pending (Belum Check-out)</option>
                <option value="missing">Missing Details</option>
            </select>

            <button
                type="button"
                class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#0057FF] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0048cb] lg:col-span-2"
                @click="unduhRekapFinanceCsv"
            >
                <Download class="size-4 shrink-0" />
                <span>Ekspor CSV</span>
            </button>

            <button
                type="button"
                class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#1b2559] px-3.5 text-xs font-semibold text-white hover:bg-[#1b2559]/90 lg:col-span-1"
                title="Reset filter"
                @click="resetFilter"
            >
                <RotateCcw class="size-4" />
                <span class="lg:hidden">Reset</span>
            </button>
        </div>

        <!-- Baris 3: Tabel Rekap Fee & Panel Parameter Tarif -->
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <!-- Tabel Rekap Fee Pengajar -->
            <section
                class="spark-aktivitas-shadow rounded-[24px] bg-white p-4 sm:p-5 lg:col-span-8 dark:bg-slate-900"
            >
                <div class="mb-3 flex items-center justify-between">
                    <h2 class="text-base font-bold text-[#1b2559] sm:text-lg dark:text-white">
                        Rekap Fee Pengajar
                    </h2>
                    <span class="rounded-full bg-[#f4f7fe] px-3 py-1 text-xs font-semibold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200">
                        {{ rekapTerfilter.length }} catatan
                    </span>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                        <thead>
                            <tr class="border-b border-slate-100 text-[11px] font-bold tracking-wide text-[#687d97] uppercase dark:border-slate-800 dark:text-slate-400">
                                <th class="py-2.5 pr-3">Pengajar</th>
                                <th class="py-2.5 pr-3">Tanggal &amp; Durasi</th>
                                <th class="py-2.5 pr-3 text-right">Mengajar</th>
                                <th class="py-2.5 pr-3 text-right">Durasi</th>
                                <th class="py-2.5 pr-3 text-right">Transport</th>
                                <th class="py-2.5 pr-3 text-right">Total Fee</th>
                                <th class="py-2.5 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr
                                v-for="item in rekapTerfilter"
                                :key="item.id"
                                class="hover:bg-[#f4f7fe]/70 dark:hover:bg-slate-800/50"
                            >
                                <td class="py-3 pr-3">
                                    <p class="font-bold text-[#1b2559] dark:text-white">
                                        {{ item.namaPengajar }}
                                    </p>
                                    <p class="text-[11px] text-[#687d97] dark:text-slate-400">
                                        {{ item.kodePegawai }} &middot; {{ item.namaSekolah }}
                                    </p>
                                </td>
                                <td class="py-3 pr-3">
                                    <p class="font-semibold text-[#1b2559] dark:text-slate-200">
                                        {{ item.tanggal }}
                                    </p>
                                    <p class="text-[11px] text-[#687d97] dark:text-slate-400">
                                        {{ item.durasiJam > 0 ? `${item.durasiJam} jam` : 'Belum selesai' }}
                                    </p>
                                </td>
                                <td class="py-3 pr-3 text-right font-medium text-[#1b2559] dark:text-slate-200">
                                    Rp {{ item.feeMengajar.toLocaleString('id-ID') }}
                                </td>
                                <td class="py-3 pr-3 text-right font-medium text-[#1b2559] dark:text-slate-200">
                                    Rp {{ item.feeDurasi.toLocaleString('id-ID') }}
                                </td>
                                <td class="py-3 pr-3 text-right font-medium text-[#1b2559] dark:text-slate-200">
                                    Rp {{ item.feeTransport.toLocaleString('id-ID') }}
                                </td>
                                <td class="py-3 pr-3 text-right font-bold text-[#075eff] dark:text-blue-400">
                                    {{ formatRupiah(item.totalFee) }}
                                </td>
                                <td class="py-3 text-right">
                                    <span
                                        class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                                        :class="
                                            item.statusPerhitungan === 'calculated'
                                                ? 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                                                : item.statusPerhitungan === 'pending'
                                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                  : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                        "
                                    >
                                        {{
                                            item.statusPerhitungan === 'calculated'
                                                ? 'Terhitung'
                                                : item.statusPerhitungan === 'pending'
                                                  ? 'Pending'
                                                  : 'Missing'
                                        }}
                                    </span>
                                </td>
                            </tr>
                            <tr v-if="rekapTerfilter.length === 0">
                                <td
                                    colspan="7"
                                    class="py-10 text-center text-xs font-semibold text-[#687d97] dark:text-slate-400"
                                >
                                    Tidak ada data finance yang sesuai dengan filter.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Panel Pengaturan Tarif & Insentif (Terpusat di Finance, bukan di Dashboard) -->
            <section
                class="spark-aktivitas-shadow flex flex-col justify-between rounded-[24px] bg-white p-4 sm:p-5 lg:col-span-4 dark:bg-slate-900"
            >
                <div>
                    <div class="mb-4 flex items-center gap-2.5">
                        <div class="flex size-9 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#075eff] dark:bg-blue-500/20 dark:text-blue-400">
                            <SlidersHorizontal class="size-4" />
                        </div>
                        <div>
                            <h2 class="text-base font-bold text-[#1b2559] dark:text-white">
                                Parameter Tarif &amp; Insentif
                            </h2>
                            <p class="text-[11px] text-[#687d97] dark:text-slate-400">
                                Terpusat di modul Finance agar sinkron dengan rekap.
                            </p>
                        </div>
                    </div>

                    <form class="flex flex-col gap-3" @submit.prevent="simpanParameterFinance">
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                Nominal Insentif Standar (Rp)
                            </label>
                            <input
                                v-model.number="formParameter.nominalInsentifStandar"
                                type="number"
                                min="0"
                                step="5000"
                                class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                        </div>

                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Tarif / Jam (Rp)
                                </label>
                                <input
                                    v-model.number="formParameter.tarifPerJam"
                                    type="number"
                                    min="0"
                                    step="1000"
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 py-2 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Tarif / Sekolah (Rp)
                                </label>
                                <input
                                    v-model.number="formParameter.tarifPerSekolah"
                                    type="number"
                                    min="0"
                                    step="5000"
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 py-2 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                Radius Validasi Kantor (Meter)
                            </label>
                            <input
                                v-model.number="formParameter.radiusInsentifMeter"
                                type="number"
                                min="5"
                                step="5"
                                class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                        </div>

                        <button
                            type="submit"
                            class="spark-tekan mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#075eff] text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0048cb]"
                        >
                            <Save class="size-4" />
                            <span>Simpan Parameter Finance</span>
                        </button>
                    </form>
                </div>

                <p class="mt-4 rounded-xl bg-[#f4f7fe] p-3 text-[11px] leading-relaxed text-[#475569] dark:bg-slate-800/80 dark:text-slate-300">
                    Catatan: Saat integrasi Backend aktif, angka nominal &amp; rincian fee akan
                    langsung ditarik dari kalkulasi server (status <em>calculated</em>,
                    <em>pending</em>, atau <em>missing details</em>).
                </p>
            </section>
        </div>
    </LayoutAdmin>
</template>
