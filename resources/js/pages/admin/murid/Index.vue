<script setup lang="ts">
import {
    ClipboardList,
    GraduationCap,
    Layers,
    Pencil,
    Plus,
    Power,
    RotateCcw,
    Search,
    X,
} from '@lucide/vue';
import KartuMuridAdmin from '@/components/repetitif/KartuMuridAdmin.vue';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';
import { usePenilaianMuridAdmin } from '@/pages/admin/murid/usePenilaianMuridAdmin';

const {
    daftarSekolah,
    tabHalaman,
    cariMurid,
    filterSekolahId,
    filterKelas,
    filterTanggal,
    daftarKelasTersedia,
    daftarTanggalTersedia,
    daftarPenilaianTerfilter,
    cariMasterMurid,
    filterStatusMurid,
    masterMuridTerfilter,
    modalMuridTerbuka,
    editMuridId,
    formMurid,
    opsiKelasUntukFormMurid,
    filterSekolahKelas,
    masterKelasTerfilter,
    modalKelasTerbuka,
    editKelasId,
    formKelas,
    bukaModalTambahMurid,
    bukaModalEditMurid,
    simpanMurid,
    toggleStatusMurid,
    bukaModalTambahKelas,
    bukaModalEditKelas,
    simpanKelas,
    toggleStatusKelas,
    resetFilter,
} = usePenilaianMuridAdmin();
</script>

<template>
    <LayoutAdmin
        judul-halaman="Murid, Kelas & Penilaian"
        subjudul-halaman="Pantau skor 3 kriteria murid serta kelola data master murid dan kelas per sekolah."
    >
        <!-- Tab Switcher Fleksibel: Monitoring Penilaian | Kelola Murid | Kelola Kelas -->
        <div
            class="mb-5 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white p-1.5 shadow-xs dark:bg-slate-900"
        >
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabHalaman === 'penilaian'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabHalaman = 'penilaian'"
            >
                <ClipboardList class="size-4" />
                <span>Monitoring Penilaian</span>
            </button>
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabHalaman === 'murid'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabHalaman = 'murid'"
            >
                <GraduationCap class="size-4" />
                <span>Kelola Murid</span>
            </button>
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabHalaman === 'kelas'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabHalaman = 'kelas'"
            >
                <Layers class="size-4" />
                <span>Kelola Kelas</span>
            </button>
        </div>

        <!-- TAB 1: MONITORING PENILAIAN MURID -->
        <template v-if="tabHalaman === 'penilaian'">
            <div class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
                <div
                    class="flex h-11 items-center gap-2 rounded-[16px] bg-white px-4 shadow-xs lg:col-span-4 dark:bg-slate-900"
                >
                    <Search class="size-4 shrink-0 text-[#687d97]" />
                    <input
                        v-model="cariMurid"
                        type="text"
                        placeholder="Cari nama murid..."
                        class="w-full bg-transparent text-sm font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] dark:text-white"
                    />
                </div>

                <select
                    v-model="filterSekolahId"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-3 dark:bg-slate-900 dark:text-white"
                >
                    <option value="semua">Semua Sekolah</option>
                    <option v-for="sek in daftarSekolah" :key="sek.id" :value="sek.id">
                        {{ sek.nama }}
                    </option>
                </select>

                <select
                    v-model="filterKelas"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-2 dark:bg-slate-900 dark:text-white"
                >
                    <option value="semua">Semua Kelas</option>
                    <option v-for="kelas in daftarKelasTersedia" :key="kelas" :value="kelas">
                        {{ kelas }}
                    </option>
                </select>

                <select
                    v-model="filterTanggal"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-4 text-sm font-semibold text-[#1b2559] shadow-xs outline-none lg:col-span-2 dark:bg-slate-900 dark:text-white"
                >
                    <option value="semua">Semua Tanggal</option>
                    <option v-for="tgl in daftarTanggalTersedia" :key="tgl" :value="tgl">
                        {{ tgl }}
                    </option>
                </select>

                <button
                    type="button"
                    class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#1b2559] px-4 text-xs font-semibold text-white hover:bg-[#1b2559]/90 lg:col-span-1"
                    title="Reset filter"
                    @click="resetFilter"
                >
                    <RotateCcw class="size-4" />
                    <span class="lg:hidden">Reset</span>
                </button>
            </div>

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
        </template>

        <!-- TAB 2: KELOLA MASTER MURID (Data Akademik — Tanpa Login/Password) -->
        <section
            v-else-if="tabHalaman === 'murid'"
            class="spark-aktivitas-shadow rounded-[24px] bg-white p-4 sm:p-5 dark:bg-slate-900"
        >
            <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex flex-1 flex-wrap items-center gap-2.5">
                    <div
                        class="flex h-11 min-w-[220px] flex-1 items-center gap-2 rounded-2xl bg-[#f4f7fe] px-3.5 dark:bg-slate-800"
                    >
                        <Search class="size-4 shrink-0 text-[#687d97]" />
                        <input
                            v-model="cariMasterMurid"
                            type="text"
                            placeholder="Cari nama, NIS, sekolah, atau kelas..."
                            class="w-full bg-transparent text-xs font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] sm:text-sm dark:text-white"
                        />
                    </div>
                    <select
                        v-model="filterStatusMurid"
                        class="h-11 rounded-2xl bg-[#f4f7fe] py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] outline-none sm:text-sm dark:bg-slate-800 dark:text-white"
                    >
                        <option value="semua">Semua Status</option>
                        <option value="aktif">Aktif</option>
                        <option value="nonaktif">Nonaktif</option>
                    </select>
                </div>

                <button
                    type="button"
                    class="spark-tekan inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#075eff] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#0048cb] sm:text-sm"
                    @click="bukaModalTambahMurid"
                >
                    <Plus class="size-4" />
                    <span>Tambah Murid</span>
                </button>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                        <tr class="border-b border-slate-100 text-[11px] font-bold tracking-wide text-[#687d97] uppercase dark:border-slate-800 dark:text-slate-400">
                            <th class="py-2.5 pr-3">NIS &amp; Absen</th>
                            <th class="py-2.5 pr-3">Nama Murid</th>
                            <th class="py-2.5 pr-3">Sekolah &amp; Kelas</th>
                            <th class="py-2.5 pr-3">Status</th>
                            <th class="py-2.5 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr
                            v-for="m in masterMuridTerfilter"
                            :key="m.id"
                            class="hover:bg-[#f4f7fe]/70 dark:hover:bg-slate-800/50"
                        >
                            <td class="py-3 pr-3 font-semibold text-[#1b2559] dark:text-slate-200">
                                {{ m.nis }}
                                <span class="block text-[11px] font-normal text-[#687d97]">
                                    No. Absen {{ m.nomorAbsen }}
                                </span>
                            </td>
                            <td class="py-3 pr-3 font-bold text-[#1b2559] dark:text-white">
                                {{ m.nama }}
                            </td>
                            <td class="py-3 pr-3">
                                <p class="font-medium text-[#1b2559] dark:text-slate-200">
                                    {{ m.namaSekolah }}
                                </p>
                                <p class="text-[11px] text-[#687d97]">{{ m.kelas }}</p>
                            </td>
                            <td class="py-3 pr-3">
                                <span
                                    class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                                    :class="
                                        m.aktif === false
                                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                            : 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                                    "
                                >
                                    {{ m.aktif === false ? 'Nonaktif' : 'Aktif' }}
                                </span>
                            </td>
                            <td class="py-3 text-right">
                                <div class="inline-flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-[#f4f7fe] px-2.5 text-xs font-semibold text-[#1b2559] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-slate-200"
                                        @click="bukaModalEditMurid(m)"
                                    >
                                        <Pencil class="size-3.5" />
                                        <span>Edit</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl px-2.5 text-xs font-semibold"
                                        :class="
                                            m.aktif === false
                                                ? 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                                                : 'bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                        "
                                        @click="toggleStatusMurid(m)"
                                    >
                                        <Power class="size-3.5" />
                                        <span>{{ m.aktif === false ? 'Aktifkan' : 'Nonaktifkan' }}</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <tr v-if="masterMuridTerfilter.length === 0">
                            <td colspan="5" class="py-10 text-center text-xs font-semibold text-[#687d97]">
                                Tidak ada data murid yang cocok.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- TAB 3: KELOLA MASTER KELAS -->
        <section
            v-else
            class="spark-aktivitas-shadow rounded-[24px] bg-white p-4 sm:p-5 dark:bg-slate-900"
        >
            <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <select
                    v-model="filterSekolahKelas"
                    class="h-11 rounded-2xl bg-[#f4f7fe] py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] outline-none sm:w-72 sm:text-sm dark:bg-slate-800 dark:text-white"
                >
                    <option value="semua">Semua Sekolah</option>
                    <option v-for="sek in daftarSekolah" :key="sek.id" :value="sek.id">
                        {{ sek.nama }}
                    </option>
                </select>

                <button
                    type="button"
                    class="spark-tekan inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#075eff] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#0048cb] sm:text-sm"
                    @click="bukaModalTambahKelas"
                >
                    <Plus class="size-4" />
                    <span>Tambah Kelas</span>
                </button>
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="k in masterKelasTerfilter"
                    :key="k.id"
                    class="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-[#f8faff] p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <h3 class="text-sm font-bold text-[#1b2559] dark:text-white">
                                {{ k.namaKelas }}
                            </h3>
                            <p class="text-xs text-[#687d97] dark:text-slate-400">
                                {{ k.namaSekolah }}
                            </p>
                        </div>
                        <span
                            class="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                            :class="
                                k.aktif
                                    ? 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                                    : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                            "
                        >
                            {{ k.aktif ? 'Aktif' : 'Nonaktif' }}
                        </span>
                    </div>

                    <div class="flex items-center gap-2">
                        <button
                            type="button"
                            class="spark-tekan inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl bg-white text-xs font-semibold text-[#1b2559] shadow-2xs hover:bg-[#dee8ff] dark:bg-slate-900 dark:text-slate-200"
                            @click="bukaModalEditKelas(k)"
                        >
                            <Pencil class="size-3.5" />
                            <span>Edit</span>
                        </button>
                        <button
                            type="button"
                            class="spark-tekan inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl text-xs font-semibold"
                            :class="
                                k.aktif
                                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                    : 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                            "
                            @click="toggleStatusKelas(k)"
                        >
                            <Power class="size-3.5" />
                            <span>{{ k.aktif ? 'Nonaktifkan' : 'Aktifkan' }}</span>
                        </button>
                    </div>
                </article>
            </div>
        </section>

        <!-- Modal Tambah / Edit Murid -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalMuridTerbuka"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl dark:bg-slate-900">
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                {{ editMuridId ? 'Edit Data Murid' : 'Tambah Murid Baru' }}
                            </h3>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1.5 text-[#687d97]"
                                @click="modalMuridTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanMurid">
                            <div class="grid grid-cols-2 gap-3">
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        NIS
                                    </label>
                                    <input
                                        v-model="formMurid.nis"
                                        type="text"
                                        required
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        No. Absen
                                    </label>
                                    <input
                                        v-model="formMurid.nomorAbsen"
                                        type="text"
                                        required
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Nama Lengkap Murid
                                </label>
                                <input
                                    v-model="formMurid.nama"
                                    type="text"
                                    required
                                    placeholder="Nama lengkap murid"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div class="grid grid-cols-2 gap-3">
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Sekolah
                                    </label>
                                    <select
                                        v-model="formMurid.sekolahId"
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option v-for="sek in daftarSekolah" :key="sek.id" :value="sek.id">
                                            {{ sek.nama }}
                                        </option>
                                    </select>
                                </div>
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Kelas
                                    </label>
                                    <select
                                        v-model="formMurid.kelas"
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option v-for="kls in opsiKelasUntukFormMurid" :key="kls" :value="kls">
                                            {{ kls }}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <p class="text-[11px] text-[#687d97]">
                                Murid hanya berupa data akademik (tanpa akun login/password).
                            </p>

                            <div class="mt-1 flex gap-2">
                                <button
                                    type="button"
                                    class="flex-1 cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                                    @click="modalMuridTerbuka = false"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    class="spark-tekan flex-1 cursor-pointer rounded-xl bg-[#075eff] py-2.5 text-xs font-bold text-white hover:bg-[#0048cb]"
                                >
                                    Simpan Murid
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>

        <!-- Modal Tambah / Edit Kelas -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalKelasTerbuka"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="w-full max-w-sm rounded-[24px] bg-white p-6 shadow-2xl dark:bg-slate-900">
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                {{ editKelasId ? 'Edit Kelas' : 'Tambah Kelas Baru' }}
                            </h3>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1.5 text-[#687d97]"
                                @click="modalKelasTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanKelas">
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Sekolah
                                </label>
                                <select
                                    v-model="formKelas.sekolahId"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    <option v-for="sek in daftarSekolah" :key="sek.id" :value="sek.id">
                                        {{ sek.nama }}
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Nama Kelas
                                </label>
                                <input
                                    v-model="formKelas.namaKelas"
                                    type="text"
                                    required
                                    placeholder="Contoh: Kelas 8A"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div class="mt-1 flex gap-2">
                                <button
                                    type="button"
                                    class="flex-1 cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                                    @click="modalKelasTerbuka = false"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    class="spark-tekan flex-1 cursor-pointer rounded-xl bg-[#075eff] py-2.5 text-xs font-bold text-white hover:bg-[#0048cb]"
                                >
                                    Simpan Kelas
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </LayoutAdmin>
</template>
