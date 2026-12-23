<script setup lang="ts">
import { Download, RotateCcw, Search, X } from '@lucide/vue';
import { defineAsyncComponent } from 'vue';
import TabelMonitoringPengajar from '@/components/repetitif/TabelMonitoringPengajar.vue';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';
import { useMonitoringPengajar } from '@/pages/admin/pengajar/useMonitoringPengajar';

const PetaLokasiPengajar = defineAsyncComponent(
    () => import('@/components/widget/PetaLokasiPengajar.vue'),
);

const {
    konfigurasiMap,
    daftarAbsensi,
    cariLokal,
    filterGps,
    filterInsentif,
    urutanNominal,
    daftarAbsensiTerfilter,
    modalLokasiTerbuka,
    absensiFokusPeta,
    bukaModalLokasi,
    tutupModalLokasi,
    resetFilter,
    unduhBackupCsv,
} = useMonitoringPengajar();
</script>

<template>
    <LayoutAdmin
        judul-halaman="Monitoring Absensi Pengajar"
        subjudul-halaman="Filter validasi GPS, status insentif, dan periksa 4 foto dokumentasi presensi."
    >
        <!-- Baris Filter Instan (Compact untuk seluruh rasio laptop & mobile) -->
        <div
            class="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12"
        >
            <!-- Pencarian Pengajar / Sekolah -->
            <div
                class="flex h-11 items-center gap-2 rounded-[16px] bg-white px-3.5 shadow-xs lg:col-span-3 dark:bg-slate-900"
            >
                <Search class="size-4 shrink-0 text-[#687d97]" />
                <input
                    v-model="cariLokal"
                    type="text"
                    placeholder="Cari pengajar atau sekolah..."
                    class="w-full bg-transparent text-xs font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] sm:text-sm dark:text-white"
                />
            </div>

            <!-- Filter GPS -->
            <select
                v-model="filterGps"
                class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Status GPS</option>
                <option value="Dalam Radius">Dalam Radius Kantor</option>
                <option value="Di Luar Radius">Di Luar Radius</option>
            </select>

            <!-- Filter Insentif -->
            <select
                v-model="filterInsentif"
                class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Insentif</option>
                <option value="Berinsentif">Berinsentif</option>
                <option value="Non-Insentif">Non-Insentif</option>
            </select>

            <!-- Urutan Nominal -->
            <select
                v-model="urutanNominal"
                class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="terbaru">Urutan Terbaru</option>
                <option value="tertinggi">Nominal Tertinggi</option>
                <option value="terendah">Nominal Terendah</option>
            </select>

            <!-- Ekspor Backup CSV (Admin Only) -->
            <button
                type="button"
                class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#0057FF] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0048cb] lg:col-span-2"
                title="Unduh backup rekap absensi pengajar (CSV)"
                @click="unduhBackupCsv"
            >
                <Download class="size-4 shrink-0" />
                <span>Ekspor CSV</span>
            </button>

            <!-- Reset Filter -->
            <button
                type="button"
                class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#1b2559] px-3.5 text-xs font-semibold text-white hover:bg-[#1b2559]/90 lg:col-span-1"
                title="Reset semua filter"
                @click="resetFilter"
            >
                <RotateCcw class="size-4" />
                <span class="lg:hidden">Reset</span>
            </button>
        </div>

        <!-- Reuse TabelMonitoringPengajar (Tanpa duplikasi judul) -->
        <TabelMonitoringPengajar
            :daftar-absensi="daftarAbsensiTerfilter"
            :tampilkan-header="false"
            @lihat-lokasi="bukaModalLokasi"
        />

        <!-- Modal Peta Lokasi Fokus ke Pengajar -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalLokasiTerbuka"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="relative w-full max-w-4xl">
                        <button
                            type="button"
                            class="spark-tekan absolute -top-3 -right-3 z-20 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1b2559] shadow-lg hover:bg-slate-100"
                            aria-label="Tutup peta"
                            @click="tutupModalLokasi"
                        >
                            <X class="size-5" />
                        </button>
                        <PetaLokasiPengajar
                            :daftar-absensi="daftarAbsensi"
                            :konfigurasi-map="konfigurasiMap"
                            :diperbesar="true"
                            :fokus-absensi-id="absensiFokusPeta?.id ?? null"
                            :tampilkan-tombol-resize="false"
                            :tampilkan-tombol-popup="false"
                        />
                    </div>
                </div>
            </Transition>
        </Teleport>
    </LayoutAdmin>
</template>
