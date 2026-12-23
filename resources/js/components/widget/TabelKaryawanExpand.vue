<script setup lang="ts">
import { Minimize2, Search } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { Pengajar } from '@/types/pengajar';

const props = defineProps<{
    daftarPengajar: Pengajar[];
}>();

const emit = defineEmits<{
    perkecil: [];
}>();

const cari = ref('');

const pengajarTerfilter = computed(() => {
    const q = cari.value.trim().toLowerCase();
    if (!q) return props.daftarPengajar;
    return props.daftarPengajar.filter(
        (p) =>
            p.nama.toLowerCase().includes(q) ||
            p.kodePegawai.toLowerCase().includes(q) ||
            p.email.toLowerCase().includes(q),
    );
});
</script>

<template>
    <section
        class="spark-resize rounded-[28px] bg-white p-5 shadow-[0px_8px_28px_rgba(13,38,82,0.08)] sm:p-6 dark:bg-slate-900"
    >
        <!-- Header -->
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
                <h3 class="text-xl font-semibold text-[#1b2559] sm:text-2xl dark:text-white">
                    Karyawan / Pengajar
                </h3>
                <p class="text-xs text-[#687d97] sm:text-sm dark:text-slate-400">
                    {{ daftarPengajar.length }} pengajar aktif terdata &middot; Geser tabel untuk melihat
                    seluruh data.
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <div
                    class="flex items-center gap-2 rounded-full border border-slate-200 bg-[#f4f7fe] px-3.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                    <Search class="size-4 text-[#687d97]" />
                    <input
                        v-model="cari"
                        type="text"
                        placeholder="Cari nama / ID..."
                        class="w-36 bg-transparent text-xs text-[#1b2559] outline-none sm:w-48 dark:text-white"
                    />
                </div>
                <button
                    type="button"
                    class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1b2559] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1b2559]/90 sm:text-sm"
                    @click="emit('perkecil')"
                >
                    <Minimize2 class="size-3.5" />
                    Kembali &middot; Perkecil
                </button>
            </div>
        </div>

        <!-- Tabel Scrollable -->
        <div class="max-h-96 overflow-auto rounded-[18px] border border-slate-100 dark:border-slate-800">
            <table class="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead class="sticky top-0 bg-[#f4f7fe] text-xs font-semibold text-[#687d97] dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                        <th class="px-4 py-3">ID</th>
                        <th class="px-4 py-3">Nama</th>
                        <th class="px-4 py-3">Email</th>
                        <th class="px-4 py-3">Status</th>
                        <th class="px-4 py-3 text-right">Presensi Bulan Ini</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr
                        v-for="p in pengajarTerfilter"
                        :key="p.id"
                        class="transition-colors hover:bg-[#f4f7fe]/70 dark:hover:bg-slate-800/60"
                    >
                        <td class="px-4 py-3 font-semibold text-[#1b2559] dark:text-white">
                            {{ p.kodePegawai }}
                        </td>
                        <td class="px-4 py-3 font-semibold text-[#1b2559] dark:text-white">
                            {{ p.nama }}
                        </td>
                        <td class="px-4 py-3 text-xs text-[#687d97] dark:text-slate-400">
                            {{ p.email }}
                        </td>
                        <td class="px-4 py-3">
                            <span
                                class="inline-flex rounded-full bg-[#e5f3eb] px-2.5 py-0.5 text-xs font-semibold text-[#008c26] dark:bg-emerald-500/20 dark:text-emerald-300"
                            >
                                {{ p.statusAktif }}
                            </span>
                        </td>
                        <td class="px-4 py-3 text-right font-semibold text-[#1b2559] dark:text-slate-200">
                            {{ p.presensiBulanIni }}/{{ p.targetHariBulanIni }} hari
                        </td>
                    </tr>
                    <tr v-if="pengajarTerfilter.length === 0">
                        <td
                            colspan="5"
                            class="px-4 py-10 text-center text-xs font-semibold text-[#687d97] dark:text-slate-400"
                        >
                            Tidak ada pengajar yang cocok dengan pencarian "{{ cari }}".
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
</template>
