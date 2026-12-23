<script setup lang="ts">
import {
    BookOpen,
    Building2,
    ExternalLink,
    FileText,
    Link2,
    Plus,
    Presentation,
    Save,
    Trash2,
    Upload,
    UserCheck,
    X,
} from '@lucide/vue';
import { ref } from 'vue';
import { useModulOperasionalAdmin } from '@/composables/admin/useModulOperasionalAdmin';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';

const {
    daftarPengajar,
    daftarSekolah,
    daftarPenugasanModul,
    kontrolPerPengajar,
    tabAktifModul,
    formModul,
    pilihFileLampiran,
    hapusLampiranForm,
    simpanPenugasanModul,
    hapusPenugasanModul,
    toggleStayKantor,
    toggleTitipAbsen,
    simpanTitipAbsenAdmin,
} = useModulOperasionalAdmin();

const inputFileModulRef = ref<HTMLInputElement | null>(null);
</script>

<template>
    <LayoutAdmin
        judul-halaman="Modul & Kontrol Operasional"
        subjudul-halaman="Atur materi ajar (PDF/PPT/Canva opsional) per pengajar & sekolah, serta kontrol Stay di Kantor dan Titip Absen khusus Admin."
    >
        <!-- Tab Switcher Compact -->
        <div
            class="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white p-1.5 shadow-xs dark:bg-slate-900"
        >
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabAktifModul === 'modul'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabAktifModul = 'modul'"
            >
                <BookOpen class="size-4" />
                <span>Materi &amp; Penugasan Modul</span>
            </button>
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                :class="
                    tabAktifModul === 'kontrol'
                        ? 'bg-[#075eff] text-white shadow-xs'
                        : 'text-[#1b2559] hover:bg-[#f4f7fe] dark:text-slate-300 dark:hover:bg-slate-800'
                "
                @click="tabAktifModul = 'kontrol'"
            >
                <Building2 class="size-4" />
                <span>Stay Kantor &amp; Titip Absen</span>
            </button>
        </div>

        <!-- TAB 1: MATERI & PENUGASAN MODUL (PDF / PPT / LINK CANVA OPSIONAL) -->
        <div
            v-if="tabAktifModul === 'modul'"
            class="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
            <!-- Form Tambah / Update Modul -->
            <section
                class="spark-aktivitas-shadow rounded-[24px] bg-white p-5 lg:col-span-5 dark:bg-slate-900"
            >
                <div class="mb-4 flex items-center gap-2.5">
                    <div
                        class="flex size-9 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#075eff] dark:bg-blue-500/20 dark:text-blue-400"
                    >
                        <Plus class="size-4" />
                    </div>
                    <div>
                        <h2 class="text-base font-bold text-[#1b2559] dark:text-white">
                            Tetapkan Modul Pengajar
                        </h2>
                        <p class="text-[11px] text-[#687d97] dark:text-slate-400">
                            Lampiran PDF, PPT, atau tautan Canva bersifat opsional.
                        </p>
                    </div>
                </div>

                <form class="flex flex-col gap-3" @submit.prevent="simpanPenugasanModul">
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                Pengajar Ditunjuk
                            </label>
                            <select
                                v-model="formModul.pengajarId"
                                class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            >
                                <option
                                    v-for="p in daftarPengajar"
                                    :key="p.id"
                                    :value="p.id"
                                >
                                    {{ p.nama }}
                                </option>
                            </select>
                        </div>

                        <div>
                            <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                Sekolah Tujuan
                            </label>
                            <select
                                v-model="formModul.sekolahId"
                                class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 text-xs font-semibold text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            >
                                <option
                                    v-for="s in daftarSekolah"
                                    :key="s.id"
                                    :value="s.id"
                                >
                                    {{ s.nama }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                            Judul Materi Ajar
                        </label>
                        <input
                            v-model="formModul.judulMateri"
                            type="text"
                            placeholder="Contoh: Coding Scratch & AI Robotics"
                            class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 text-xs font-medium text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                    </div>

                    <div>
                        <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                            Nama Modul / Pertemuan
                        </label>
                        <input
                            v-model="formModul.namaModul"
                            type="text"
                            placeholder="Contoh: Modul 5: Sensor Ultrasonik & Logika"
                            class="h-10 w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 text-xs font-medium text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                    </div>

                    <!-- Lampiran File PDF / PPT (Opsional) -->
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                            File Materi PDF / PPT <span class="font-normal text-[#687d97]">(Opsional)</span>
                        </label>
                        <input
                            ref="inputFileModulRef"
                            type="file"
                            accept=".pdf,.ppt,.pptx"
                            class="hidden"
                            @change="pilihFileLampiran"
                        />
                        <div
                            v-if="!formModul.namaFileLampiran"
                            class="flex items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 bg-[#f4f7fe]/70 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/60"
                        >
                            <span class="text-xs text-[#687d97] dark:text-slate-400">
                                Belum ada file PDF/PPT dipilih
                            </span>
                            <button
                                type="button"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#075eff] shadow-xs hover:bg-[#e8f0ff] dark:bg-slate-700 dark:text-blue-300"
                                @click="inputFileModulRef?.click()"
                            >
                                <Upload class="size-3.5" />
                                <span>Pilih File</span>
                            </button>
                        </div>
                        <div
                            v-else
                            class="flex items-center justify-between gap-2 rounded-xl bg-[#e8f0ff] px-3.5 py-2 text-xs font-semibold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
                        >
                            <span class="inline-flex min-w-0 items-center gap-1.5 truncate">
                                <FileText v-if="formModul.jenisFileLampiran === 'pdf'" class="size-4 shrink-0" />
                                <Presentation v-else class="size-4 shrink-0" />
                                <span class="truncate">{{ formModul.namaFileLampiran }}</span>
                            </span>
                            <button
                                type="button"
                                class="cursor-pointer rounded-full p-1 hover:bg-white/60"
                                aria-label="Hapus lampiran"
                                @click="hapusLampiranForm"
                            >
                                <X class="size-3.5" />
                            </button>
                        </div>
                    </div>

                    <!-- Link Canva (Opsional) -->
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                            Link Canva <span class="font-normal text-[#687d97]">(Opsional)</span>
                        </label>
                        <div
                            class="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#f4f7fe] px-3 dark:border-slate-700 dark:bg-slate-800"
                        >
                            <Link2 class="size-4 shrink-0 text-[#687d97]" />
                            <input
                                v-model="formModul.linkCanva"
                                type="url"
                                placeholder="https://www.canva.com/design/..."
                                class="w-full bg-transparent text-xs font-medium text-[#1b2559] outline-none placeholder:text-[#687d97] dark:text-white"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        class="spark-tekan mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#075eff] text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0048cb] sm:text-sm"
                    >
                        <Save class="size-4" />
                        <span>Simpan &amp; Terbitkan ke Pengajar</span>
                    </button>
                </form>
            </section>

            <!-- Daftar Penugasan Modul Aktif -->
            <section
                class="spark-aktivitas-shadow rounded-[24px] bg-white p-5 lg:col-span-7 dark:bg-slate-900"
            >
                <div class="mb-4 flex items-center justify-between">
                    <h2 class="text-base font-bold text-[#1b2559] dark:text-white">
                        Daftar Penugasan Modul Aktif
                    </h2>
                    <span
                        class="rounded-full bg-[#f4f7fe] px-3 py-1 text-xs font-semibold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
                    >
                        {{ daftarPenugasanModul.length }} modul
                    </span>
                </div>

                <div class="flex flex-col gap-3">
                    <article
                        v-for="item in daftarPenugasanModul"
                        :key="item.id"
                        class="rounded-2xl border border-slate-100 bg-[#f8faff] p-4 transition-colors hover:border-[#075eff]/30 dark:border-slate-800 dark:bg-slate-800/60"
                    >
                        <div class="flex items-start justify-between gap-3">
                            <div class="min-w-0">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <span
                                        class="rounded-full bg-[#e8f0ff] px-2.5 py-0.5 text-[11px] font-bold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
                                    >
                                        {{ item.namaPengajar }}
                                    </span>
                                    <span class="text-xs font-semibold text-[#687d97] dark:text-slate-400">
                                        &middot; {{ item.namaSekolah }}
                                    </span>
                                </div>
                                <h3 class="mt-1.5 text-sm font-bold text-[#1b2559] dark:text-white">
                                    {{ item.judulMateri }}
                                </h3>
                                <p class="text-xs text-[#687d97] dark:text-slate-300">
                                    {{ item.namaModul }}
                                </p>
                            </div>

                            <button
                                type="button"
                                class="spark-tekan shrink-0 cursor-pointer rounded-lg p-1.5 text-[#687d97] hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15"
                                title="Hapus penugasan modul"
                                @click="hapusPenugasanModul(item.id)"
                            >
                                <Trash2 class="size-4" />
                            </button>
                        </div>

                        <!-- Lampiran Opsional (PDF / PPT / Canva) -->
                        <div class="mt-3 flex flex-wrap items-center gap-2">
                            <span
                                v-if="item.namaFileLampiran"
                                class="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#1b2559] shadow-2xs dark:bg-slate-900 dark:text-slate-200"
                            >
                                <FileText v-if="item.jenisFileLampiran === 'pdf'" class="size-3.5 text-rose-500" />
                                <Presentation v-else class="size-3.5 text-amber-500" />
                                <span>{{ item.namaFileLampiran }}</span>
                            </span>

                            <a
                                v-if="item.linkCanva"
                                :href="item.linkCanva"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="inline-flex items-center gap-1.5 rounded-full bg-[#e5f3eb] px-3 py-1 text-[11px] font-semibold text-[#007e47] hover:underline dark:bg-emerald-500/20 dark:text-emerald-300"
                            >
                                <Link2 class="size-3.5" />
                                <span>Buka Link Canva</span>
                                <ExternalLink class="size-3" />
                            </a>

                            <span
                                v-if="!item.namaFileLampiran && !item.linkCanva"
                                class="text-[11px] italic text-[#687d97] dark:text-slate-400"
                            >
                                Tanpa lampiran file/link
                            </span>
                        </div>
                    </article>
                </div>
            </section>
        </div>

        <!-- TAB 2: KONTROL STAY DI KANTOR & TITIP ABSEN (ADMIN ONLY VIA TOGGLE) -->
        <section
            v-else
            class="spark-aktivitas-shadow rounded-[24px] bg-white p-5 dark:bg-slate-900"
        >
            <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 class="text-base font-bold text-[#1b2559] dark:text-white">
                        Kontrol Stay di Kantor &amp; Titip Absen (Khusus Admin)
                    </h2>
                    <p class="text-xs text-[#687d97] dark:text-slate-400">
                        Aktifkan toggle <strong>Stay Kantor</strong> untuk tugas kantor saja, atau
                        <strong>Titip Absen</strong> untuk mencatat kehadiran manual oleh Admin.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div
                    v-for="p in daftarPengajar"
                    :key="p.id"
                    class="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-[#f8faff] p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                    <div class="flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <p class="truncate text-sm font-bold text-[#1b2559] dark:text-white">
                                {{ p.nama }}
                            </p>
                            <p class="truncate text-xs text-[#687d97] dark:text-slate-400">
                                {{ p.kodePegawai }} &middot; {{ p.jabatan }}
                            </p>
                        </div>
                        <span
                            v-if="kontrolPerPengajar[p.id]?.stayKantor"
                            class="shrink-0 rounded-full bg-[#e8f0ff] px-2.5 py-0.5 text-[10px] font-bold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
                        >
                            Office Only
                        </span>
                    </div>

                    <!-- 2 Toggle Khusus Admin -->
                    <div class="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            class="spark-tekan flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                            :class="
                                kontrolPerPengajar[p.id]?.stayKantor
                                    ? 'bg-[#075eff] text-white'
                                    : 'bg-white text-[#1b2559] hover:bg-[#e8f0ff] dark:bg-slate-900 dark:text-slate-200'
                            "
                            @click="toggleStayKantor(p.id)"
                        >
                            <span class="inline-flex items-center gap-1.5">
                                <Building2 class="size-3.5" />
                                <span>Stay Kantor</span>
                            </span>
                            <span class="text-[10px] font-bold uppercase">
                                {{ kontrolPerPengajar[p.id]?.stayKantor ? 'ON' : 'OFF' }}
                            </span>
                        </button>

                        <button
                            type="button"
                            class="spark-tekan flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                            :class="
                                kontrolPerPengajar[p.id]?.titipAbsenAktif
                                    ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]'
                                    : 'bg-white text-[#1b2559] hover:bg-[#e8f0ff] dark:bg-slate-900 dark:text-slate-200'
                            "
                            @click="toggleTitipAbsen(p.id)"
                        >
                            <span class="inline-flex items-center gap-1.5">
                                <UserCheck class="size-3.5" />
                                <span>Titip Absen</span>
                            </span>
                            <span class="text-[10px] font-bold uppercase">
                                {{ kontrolPerPengajar[p.id]?.titipAbsenAktif ? 'ON' : 'OFF' }}
                            </span>
                        </button>
                    </div>

                    <!-- Form Titip Absen Manual (Muncul hanya saat toggle Titip Absen ON) -->
                    <div
                        v-if="kontrolPerPengajar[p.id]?.titipAbsenAktif"
                        class="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
                    >
                        <div class="grid grid-cols-2 gap-2">
                            <div>
                                <label class="mb-0.5 block text-[11px] font-semibold text-[#687d97]">
                                    Jam Masuk
                                </label>
                                <input
                                    v-model="kontrolPerPengajar[p.id].jamMasukManual"
                                    type="time"
                                    class="h-9 w-full rounded-lg border border-slate-200 bg-[#f4f7fe] px-2.5 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label class="mb-0.5 block text-[11px] font-semibold text-[#687d97]">
                                    Jam Pulang
                                </label>
                                <input
                                    v-model="kontrolPerPengajar[p.id].jamPulangManual"
                                    type="time"
                                    class="h-9 w-full rounded-lg border border-slate-200 bg-[#f4f7fe] px-2.5 text-xs font-semibold text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <input
                            v-model="kontrolPerPengajar[p.id].alasanTitipAbsen"
                            type="text"
                            placeholder="Alasan (misal: Tugas kantor / koreksi kendala HP)"
                            class="h-9 w-full rounded-lg border border-slate-200 bg-[#f4f7fe] px-2.5 text-xs text-[#1b2559] outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />

                        <button
                            type="button"
                            class="spark-tekan flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#075eff] text-xs font-bold text-white hover:bg-[#0048cb]"
                            @click="simpanTitipAbsenAdmin(p.id)"
                        >
                            <Save class="size-3.5" />
                            <span>Simpan Titip Absen</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </LayoutAdmin>
</template>
