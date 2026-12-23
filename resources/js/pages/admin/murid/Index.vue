<script setup lang="ts">
import { RotateCcw, Search } from '@lucide/vue';
import KartuMuridAdmin from '@/components/repetitif/KartuMuridAdmin.vue';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';
import { usePenilaianMuridAdmin } from '@/pages/admin/murid/usePenilaianMuridAdmin';

const {
    daftarSekolah,
    cariMurid,
    filterSekolahId,
    filterKelas,
    filterTanggal,
    daftarKelasTersedia,
    daftarTanggalTersedia,
    daftarPenilaianTerfilter,
    resetFilter,
} = usePenilaianMuridAdmin();
</script>

<template>
    <LayoutAdmin
        judul-halaman="Murid dan Penilaian"
        subjudul-halaman="Pantau skor pemahaman materi, kemandirian, sikap, dan catatan belajar setiap murid."
        :tampilkan-pengaturan="false"
    >
        <!-- Baris 4 Filter Instan -->
        <div class="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <!-- Cari Murid -->
            <div
                class="flex h-12 items-center gap-2 rounded-[18px] bg-white px-4 shadow-xs lg:col-span-4 dark:bg-slate-900"
            >
                <Search class="size-4 shrink-0 text-[#687d97]" />
                <input
                    v-model="cariMurid"
                    type="text"
                    placeholder="Cari nama murid..."
                    class="w-full bg-transparent text-sm font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] dark:text-white"
                />
            </div>

            <!-- Filter Sekolah -->
            <select
                v-model="filterSekolahId"
                class="h-12 rounded-[18px] bg-white px-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-3 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Sekolah</option>
                <option v-for="sek in daftarSekolah" :key="sek.id" :value="sek.id">
                    {{ sek.nama }}
                </option>
            </select>

            <!-- Filter Kelas -->
            <select
                v-model="filterKelas"
                class="h-12 rounded-[18px] bg-white px-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Kelas</option>
                <option v-for="kelas in daftarKelasTersedia" :key="kelas" :value="kelas">
                    {{ kelas }}
                </option>
            </select>

            <!-- Filter Tanggal -->
            <select
                v-model="filterTanggal"
                class="h-12 rounded-[18px] bg-white px-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-2 dark:bg-slate-900 dark:text-white"
            >
                <option value="semua">Semua Tanggal</option>
                <option v-for="tgl in daftarTanggalTersedia" :key="tgl" :value="tgl">
                    {{ tgl }}
                </option>
            </select>

            <!-- Reset -->
            <button
                type="button"
                class="spark-tekan flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-[18px] bg-[#1b2559] px-4 text-xs font-semibold text-white hover:bg-[#1b2559]/90 lg:col-span-1"
                title="Reset filter"
                @click="resetFilter"
            >
                <RotateCcw class="size-4" />
                <span class="lg:hidden">Reset</span>
            </button>
        </div>

        <!-- Grid KartuMuridAdmin (Responsif 3 / 2 / 1 Kolom) -->
        <div
            v-if="daftarPenilaianTerfilter.length > 0"
            class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
            <KartuMuridAdmin
                v-for="item in daftarPenilaianTerfilter"
                :key="item.id"
                :penilaian="item"
            />
        </div>

        <div
            v-else
            class="rounded-[24px] bg-white px-6 py-14 text-center shadow-xs dark:bg-slate-900"
        >
            <p class="text-sm font-semibold text-[#1b2559] dark:text-slate-200">
                Tidak ada data penilaian murid yang cocok dengan filter saat ini.
            </p>
        </div>
    </LayoutAdmin>
</template>
