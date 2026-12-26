<script setup lang="ts">
import {
    Clock,
    Download,
    KeyRound,
    Pencil,
    Plus,
    Power,
    RotateCcw,
    Search,
    Users,
    X,
} from '@lucide/vue';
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
    tabHalaman,
    cariLokal,
    filterGps,
    filterInsentif,
    urutanNominal,
    daftarAbsensiTerfilter,
    modalLokasiTerbuka,
    absensiFokusPeta,
    modalKoreksiTerbuka,
    absensiDikoreksi,
    formKoreksi,
    cariPegawai,
    filterStatusPegawai,
    pegawaiTerfilter,
    modalPegawaiTerbuka,
    modeEditPegawaiId,
    formPegawai,
    modalResetSandiTerbuka,
    pegawaiResetSandi,
    formResetSandi,
    bukaModalLokasi,
    tutupModalLokasi,
    bukaModalKoreksi,
    simpanKoreksiJam,
    bukaModalTambahPegawai,
    bukaModalEditPegawai,
    simpanPegawai,
    toggleStatusAktifPengajar,
    bukaModalResetSandi,
    simpanResetSandi,
    resetFilter,
    unduhBackupCsv,
} = useMonitoringPengajar();
</script>

<template>
    <LayoutAdmin
        judul-halaman="Pengajar & Monitoring Absensi"
        subjudul-halaman="Pantau absensi harian, koreksi jam + audit log, serta kelola akun pengajar aktif/nonaktif."
    >
        <!-- Tab Switcher: Monitoring Absensi | Kelola Pengajar -->
        <div
            class="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white p-1.5 shadow-xs dark:bg-slate-900"
        >
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabHalaman === 'monitoring'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabHalaman = 'monitoring'"
            >
                <Clock class="size-4" />
                <span>Monitoring Absensi</span>
            </button>
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabHalaman === 'kelola'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabHalaman = 'kelola'"
            >
                <Users class="size-4" />
                <span>Kelola Pengajar</span>
            </button>
        </div>

        <!-- TAB 1: MONITORING ABSENSI -->
        <template v-if="tabHalaman === 'monitoring'">
            <div class="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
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

                <select
                    v-model="filterGps"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
                >
                    <option value="semua">Semua Status GPS</option>
                    <option value="Dalam Radius">Dalam Radius Kantor</option>
                    <option value="Di Luar Radius">Di Luar Radius</option>
                </select>

                <select
                    v-model="filterInsentif"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
                >
                    <option value="semua">Semua Insentif</option>
                    <option value="Berinsentif">Berinsentif</option>
                    <option value="Non-Insentif">Non-Insentif</option>
                </select>

                <select
                    v-model="urutanNominal"
                    class="h-11 rounded-[16px] bg-white py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] shadow-xs outline-none sm:text-sm lg:col-span-2 dark:bg-slate-900 dark:text-white"
                >
                    <option value="terbaru">Urutan Terbaru</option>
                    <option value="tertinggi">Nominal Tertinggi</option>
                    <option value="terendah">Nominal Terendah</option>
                </select>

                <button
                    type="button"
                    class="spark-tekan flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-[#0057FF] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0048cb] lg:col-span-2"
                    title="Unduh backup rekap absensi pengajar (CSV)"
                    @click="unduhBackupCsv"
                >
                    <Download class="size-4 shrink-0" />
                    <span>Ekspor CSV</span>
                </button>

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

            <TabelMonitoringPengajar
                :daftar-absensi="daftarAbsensiTerfilter"
                :tampilkan-header="false"
                @lihat-lokasi="bukaModalLokasi"
                @koreksi-jam="bukaModalKoreksi"
            />
        </template>

        <!-- TAB 2: KELOLA PENGAJAR (CRUD + RESET PASSWORD + AKTIF/NONAKTIF) -->
        <section
            v-else
            class="spark-aktivitas-shadow rounded-[24px] bg-white p-4 sm:p-5 dark:bg-slate-900"
        >
            <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex flex-1 flex-wrap items-center gap-2.5">
                    <div
                        class="flex h-11 min-w-[220px] flex-1 items-center gap-2 rounded-2xl bg-[#f4f7fe] px-3.5 dark:bg-slate-800"
                    >
                        <Search class="size-4 shrink-0 text-[#687d97]" />
                        <input
                            v-model="cariPegawai"
                            type="text"
                            placeholder="Cari nama, email Gmail, atau kode..."
                            class="w-full bg-transparent text-xs font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] sm:text-sm dark:text-white"
                        />
                    </div>
                    <select
                        v-model="filterStatusPegawai"
                        class="h-11 rounded-2xl bg-[#f4f7fe] py-2 pr-8 pl-3.5 text-xs font-semibold text-[#1b2559] outline-none sm:text-sm dark:bg-slate-800 dark:text-white"
                    >
                        <option value="semua">Semua Status</option>
                        <option value="Aktif">Aktif</option>
                        <option value="Nonaktif">Nonaktif</option>
                    </select>
                </div>

                <button
                    type="button"
                    class="spark-tekan inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#075eff] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#0048cb] sm:text-sm"
                    @click="bukaModalTambahPegawai"
                >
                    <Plus class="size-4" />
                    <span>Tambah Pengajar</span>
                </button>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                        <tr class="border-b border-slate-100 text-[11px] font-bold tracking-wide text-[#687d97] uppercase dark:border-slate-800 dark:text-slate-400">
                            <th class="py-2.5 pr-3">Kode &amp; Nama</th>
                            <th class="py-2.5 pr-3">Email Gmail</th>
                            <th class="py-2.5 pr-3">No. HP &amp; Jabatan</th>
                            <th class="py-2.5 pr-3">Status</th>
                            <th class="py-2.5 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr
                            v-for="p in pegawaiTerfilter"
                            :key="p.id"
                            class="hover:bg-[#f4f7fe]/70 dark:hover:bg-slate-800/50"
                        >
                            <td class="py-3 pr-3">
                                <p class="font-bold text-[#1b2559] dark:text-white">
                                    {{ p.nama }}
                                </p>
                                <p class="text-[11px] text-[#687d97]">{{ p.kodePegawai }}</p>
                            </td>
                            <td class="py-3 pr-3 font-medium text-[#1b2559] dark:text-slate-200">
                                {{ p.email }}
                            </td>
                            <td class="py-3 pr-3">
                                <p class="font-medium text-[#1b2559] dark:text-slate-200">
                                    {{ p.jabatan }}
                                </p>
                                <p class="text-[11px] text-[#687d97]">{{ p.telepon }}</p>
                            </td>
                            <td class="py-3 pr-3">
                                <span
                                    class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                                    :class="
                                        p.statusAktif === 'Nonaktif'
                                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                            : 'bg-[#e5f3eb] text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300'
                                    "
                                >
                                    {{ p.statusAktif }}
                                </span>
                            </td>
                            <td class="py-3 text-right">
                                <div class="inline-flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-[#f4f7fe] px-2.5 text-xs font-semibold text-[#1b2559] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-slate-200"
                                        @click="bukaModalEditPegawai(p)"
                                    >
                                        <Pencil class="size-3.5" />
                                        <span>Edit</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-amber-50 px-2.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:bg-amber-500/20 dark:text-amber-300"
                                        @click="bukaModalResetSandi(p)"
                                    >
                                        <KeyRound class="size-3.5" />
                                        <span>Sandi</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="spark-tekan inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl px-2.5 text-xs font-semibold"
                                        :class="
                                            p.statusAktif === 'Nonaktif'
                                                ? 'bg-[#e5f3eb] text-[#008c26] hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300'
                                                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/20 dark:text-rose-300'
                                        "
                                        @click="toggleStatusAktifPengajar(p)"
                                    >
                                        <Power class="size-3.5" />
                                        <span>
                                            {{ p.statusAktif === 'Nonaktif' ? 'Aktifkan' : 'Nonaktifkan' }}
                                        </span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <tr v-if="pegawaiTerfilter.length === 0">
                            <td colspan="5" class="py-10 text-center text-xs font-semibold text-[#687d97]">
                                Tidak ada pengajar yang cocok dengan filter.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Modal Peta Lokasi -->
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

        <!-- Modal Koreksi Jam Absensi (Alasan Wajib, Tanpa Edit Nominal Manual) -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalKoreksiTerbuka && absensiDikoreksi"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        class="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl dark:bg-slate-900"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <div>
                                <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                    Koreksi Jam Absensi
                                </h3>
                                <p class="text-xs text-[#687d97] dark:text-slate-400">
                                    {{ absensiDikoreksi.namaPengajar }} &middot;
                                    {{ absensiDikoreksi.tanggal }}
                                </p>
                            </div>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1.5 text-[#687d97] hover:bg-slate-100 dark:hover:bg-slate-800"
                                @click="modalKoreksiTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanKoreksiJam">
                            <div class="grid grid-cols-2 gap-3">
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Jam Masuk
                                    </label>
                                    <input
                                        v-model="formKoreksi.jamMasuk"
                                        type="time"
                                        required
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Jam Pulang
                                    </label>
                                    <input
                                        v-model="formKoreksi.jamPulang"
                                        type="time"
                                        required
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-sm font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Alasan Koreksi <span class="text-rose-500">*</span>
                                </label>
                                <textarea
                                    v-model="formKoreksi.alasan"
                                    rows="3"
                                    required
                                    placeholder="Jelaskan alasan koreksi (misal: lupa check-out kemarin / kendala jaringan)..."
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] p-3 text-xs text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <p class="rounded-xl bg-[#f4f7fe] p-2.5 text-[11px] text-[#687d97] dark:bg-slate-800/80 dark:text-slate-400">
                                Nominal fee dihitung ulang otomatis berdasarkan jam koreksi dan
                                dicatat permanen pada Riwayat Audit Koreksi.
                            </p>

                            <div class="mt-1 flex gap-2">
                                <button
                                    type="button"
                                    class="flex-1 cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                                    @click="modalKoreksiTerbuka = false"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    class="spark-tekan flex-1 cursor-pointer rounded-xl bg-[#075eff] py-2.5 text-xs font-bold text-white hover:bg-[#0048cb]"
                                >
                                    Simpan Koreksi Jam
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>

        <!-- Modal Tambah / Edit Pengajar -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalPegawaiTerbuka"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        class="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl dark:bg-slate-900"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                {{ modeEditPegawaiId ? 'Edit Data Pengajar' : 'Tambah Pengajar Baru' }}
                            </h3>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1.5 text-[#687d97] hover:bg-slate-100 dark:hover:bg-slate-800"
                                @click="modalPegawaiTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanPegawai">
                            <div class="grid grid-cols-2 gap-3">
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Kode Pegawai
                                    </label>
                                    <input
                                        v-model="formPegawai.kodePegawai"
                                        type="text"
                                        required
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Status Akun
                                    </label>
                                    <select
                                        v-model="formPegawai.statusAktif"
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option value="Aktif">Aktif</option>
                                        <option value="Nonaktif">Nonaktif</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Nama Lengkap
                                </label>
                                <input
                                    v-model="formPegawai.nama"
                                    type="text"
                                    required
                                    placeholder="Nama lengkap pengajar"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Email Gmail (Untuk Login Google)
                                </label>
                                <input
                                    v-model="formPegawai.email"
                                    type="email"
                                    required
                                    placeholder="nama@gmail.com"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div class="grid grid-cols-2 gap-3">
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        No. Telepon
                                    </label>
                                    <input
                                        v-model="formPegawai.telepon"
                                        type="text"
                                        placeholder="0812-xxxx-xxxx"
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                        Jabatan
                                    </label>
                                    <input
                                        v-model="formPegawai.jabatan"
                                        type="text"
                                        placeholder="Pengajar Robotika"
                                        class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div v-if="!modeEditPegawaiId">
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Password <span class="font-normal text-[#687d97]">(Opsional — min. 12 karakter)</span>
                                </label>
                                <input
                                    v-model="formPegawai.passwordOpsional"
                                    type="password"
                                    placeholder="Kosongkan jika login penuh pakai Google OAuth"
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div class="mt-1 flex gap-2">
                                <button
                                    type="button"
                                    class="flex-1 cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                                    @click="modalPegawaiTerbuka = false"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    class="spark-tekan flex-1 cursor-pointer rounded-xl bg-[#075eff] py-2.5 text-xs font-bold text-white hover:bg-[#0048cb]"
                                >
                                    {{ modeEditPegawaiId ? 'Simpan Perubahan' : 'Tambah Pengajar' }}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>

        <!-- Modal Reset Password (Min. 12 Karakter + Konfirmasi) -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalResetSandiTerbuka && pegawaiResetSandi"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        class="w-full max-w-sm rounded-[24px] bg-white p-6 shadow-2xl dark:bg-slate-900"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <div>
                                <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                    Reset Password
                                </h3>
                                <p class="text-xs text-[#687d97]">{{ pegawaiResetSandi.nama }}</p>
                            </div>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1.5 text-[#687d97]"
                                @click="modalResetSandiTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanResetSandi">
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Password Baru (Min. 12 karakter)
                                </label>
                                <input
                                    v-model="formResetSandi.password"
                                    type="password"
                                    minlength="12"
                                    required
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Konfirmasi Password Baru
                                </label>
                                <input
                                    v-model="formResetSandi.passwordConfirmation"
                                    type="password"
                                    minlength="12"
                                    required
                                    class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div class="mt-1 flex gap-2">
                                <button
                                    type="button"
                                    class="flex-1 cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                                    @click="modalResetSandiTerbuka = false"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    class="spark-tekan flex-1 cursor-pointer rounded-xl bg-[#075eff] py-2.5 text-xs font-bold text-white hover:bg-[#0048cb]"
                                >
                                    Simpan Sandi
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </LayoutAdmin>
</template>
