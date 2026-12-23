<script setup lang="ts">
import { Camera, ChevronDown, ChevronUp, MapPin } from '@lucide/vue';
import { ref } from 'vue';
import BadgeStatusInsentif from '@/components/repetitif/BadgeStatusInsentif.vue';
import type { CatatanAbsensiPengajar } from '@/types/absensi';

withDefaults(
    defineProps<{
        daftarAbsensi: CatatanAbsensiPengajar[];
        tampilkanHeader?: boolean;
    }>(),
    {
        tampilkanHeader: true,
    },
);

const emit = defineEmits<{
    lihatLokasi: [absensi: CatatanAbsensiPengajar];
}>();

// Mendukung buka beberapa baris dokumentasi bersamaan sesuai manifest
const barisTerbuka = ref<Record<string, boolean>>({});

function toggleDetail(id: string): void {
    barisTerbuka.value = {
        ...barisTerbuka.value,
        [id]: !barisTerbuka.value[id],
    };
}

function formatRupiah(nominal: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(nominal);
}
</script>

<template>
    <div
        class="spark-aktivitas-shadow rounded-[24px] bg-white p-3.5 sm:p-5 dark:bg-slate-900"
    >
        <div
            v-if="tampilkanHeader"
            class="mb-3.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
        >
            <div>
                <h2 class="text-lg font-semibold text-[#1b2559] sm:text-xl dark:text-white">
                    Monitoring Absensi Pengajar
                </h2>
                <p class="text-xs text-[#687d97] dark:text-slate-400">
                    Klik Detail untuk membuka 4 foto dokumentasi; beberapa baris dapat dibuka
                    bersamaan.
                </p>
            </div>
            <span
                class="inline-flex w-fit items-center rounded-full bg-[#f4f7fe] px-3 py-1 text-xs font-semibold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
            >
                {{ daftarAbsensi.length }} pengajar ditampilkan
            </span>
        </div>
        <div v-else class="mb-3 flex items-center justify-between gap-2">
            <p class="text-xs text-[#687d97] dark:text-slate-400">
                Klik <strong>Detail</strong> untuk memeriksa 4 foto dokumentasi presensi.
            </p>
            <span
                class="inline-flex shrink-0 items-center rounded-full bg-[#f4f7fe] px-3 py-1 text-xs font-semibold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
            >
                {{ daftarAbsensi.length }} pengajar
            </span>
        </div>

        <!-- Header Kolom Desktop (Proporsi lega antara Insentif & Lokasi) -->
        <div
            class="mb-3 hidden items-center gap-4 rounded-[14px] bg-[#f4f7fe] px-5 py-3 text-xs font-semibold text-[#687d97] lg:grid lg:grid-cols-[1.6fr_1.7fr_0.7fr_0.7fr_1.4fr_1.6fr_1.2fr_0.6fr_1fr] dark:bg-slate-800/80 dark:text-slate-300"
        >
            <div>Pengajar</div>
            <div>Sekolah</div>
            <div class="text-center">Masuk</div>
            <div class="text-center">Pulang</div>
            <div>GPS</div>
            <div class="pr-6">Insentif</div>
            <div class="pl-2 text-center">Lokasi</div>
            <div class="text-center">Murid</div>
            <div class="text-right">Aksi</div>
        </div>

        <!-- Empty State -->
        <div
            v-if="daftarAbsensi.length === 0"
            class="rounded-[18px] border border-dashed border-slate-200 bg-[#fafcfe] px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-800/40"
        >
            <p class="text-sm font-medium text-[#1b2559] dark:text-slate-200">
                Tidak ada data absensi yang cocok dengan filter saat ini.
            </p>
        </div>

        <!-- Daftar Baris (Desktop Table / Mobile Card) -->
        <div v-else class="flex flex-col gap-3">
            <div
                v-for="item in daftarAbsensi"
                :key="item.id"
                class="spark-resize overflow-hidden rounded-[18px] border border-transparent bg-[#f4f7fe] hover:border-[#075eff]/25 dark:bg-slate-800/70"
            >
                <!-- Ringkasan Baris -->
                <div
                    class="grid grid-cols-1 items-center gap-3 p-4 lg:grid-cols-[1.6fr_1.7fr_0.7fr_0.7fr_1.4fr_1.6fr_1.2fr_0.6fr_1fr] lg:gap-4 lg:px-5"
                >
                    <!-- Pengajar -->
                    <div class="flex items-center justify-between lg:block">
                        <div>
                            <p class="text-sm font-semibold text-[#1b2559] sm:text-base dark:text-white">
                                {{ item.namaPengajar }}
                            </p>
                            <p class="text-xs font-medium text-[#687d97] dark:text-slate-400">
                                {{ item.kodePegawai }}
                            </p>
                        </div>
                        <div class="lg:hidden">
                            <BadgeStatusInsentif :status="item.statusInsentif" varian="admin" />
                        </div>
                    </div>

                    <!-- Sekolah -->
                    <div>
                        <p class="text-sm font-medium text-[#1b2559] dark:text-slate-100">
                            {{ item.namaSekolah }}
                        </p>
                        <p class="text-xs text-[#687d97] dark:text-slate-400">
                            {{ item.kelas }}
                            <span v-if="item.namaSekolahKedua">
                                · + {{ item.namaSekolahKedua }}
                            </span>
                        </p>
                    </div>

                    <!-- Jam Masuk (Desktop & Mobile) -->
                    <div class="flex items-center gap-4 lg:block lg:text-center">
                        <div>
                            <span class="text-[11px] text-[#687d97] lg:hidden">Masuk: </span>
                            <span class="text-sm font-semibold text-[#1b2559] dark:text-white">
                                {{ item.jamMasuk ?? '-' }}
                            </span>
                        </div>
                        <div class="lg:hidden">
                            <span class="text-[11px] text-[#687d97]">Pulang: </span>
                            <span class="text-sm font-semibold text-[#1b2559] dark:text-white">
                                {{ item.jamPulang ?? '-' }}
                            </span>
                        </div>
                    </div>

                    <!-- Jam Pulang (Desktop) -->
                    <div class="hidden text-center lg:block">
                        <span class="text-sm font-semibold text-[#1b2559] dark:text-white">
                            {{ item.jamPulang ?? '-' }}
                        </span>
                    </div>

                    <!-- GPS -->
                    <div>
                        <div
                            class="inline-flex items-center gap-1.5 text-xs font-semibold sm:text-sm"
                            :class="
                                item.statusGps === 'Dalam Radius'
                                    ? 'text-[#005e33] dark:text-emerald-400'
                                    : 'text-[#a40000] dark:text-rose-400'
                            "
                        >
                            <img
                                :src="
                                    item.statusGps === 'Dalam Radius'
                                        ? '/images/figma/ikon-gps-valid.svg'
                                        : '/images/figma/ikon-gps-wrong.svg'
                                "
                                alt=""
                                class="size-5 shrink-0"
                            />
                            <span>{{ item.statusGps }}</span>
                        </div>
                        <p class="text-[11px] text-[#707eae] dark:text-slate-400">
                            {{ formatRupiah(item.nominalInsentif) }}
                        </p>
                    </div>

                    <!-- Insentif (Desktop — pr-6 agar lega dan tidak menempel ke Lokasi) -->
                    <div class="hidden pr-6 lg:block">
                        <BadgeStatusInsentif :status="item.statusInsentif" varian="admin" />
                    </div>

                    <!-- Lihat Lokasi -->
                    <div class="flex items-center justify-between lg:justify-center lg:pl-2">
                        <button
                            type="button"
                            class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-[#075eff] hover:underline sm:text-sm dark:text-blue-400"
                            @click="emit('lihatLokasi', item)"
                        >
                            <MapPin class="size-3.5 shrink-0" />
                            Lihat lokasi
                        </button>
                        <span class="text-xs font-semibold text-[#1b2559] lg:hidden dark:text-slate-200">
                            {{ item.jumlahMuridDinilai }} murid dinilai
                        </span>
                    </div>

                    <!-- Murid (Desktop) -->
                    <div class="hidden text-center text-sm font-semibold text-[#1b2559] lg:block dark:text-white">
                        {{ item.jumlahMuridDinilai }}
                    </div>

                    <!-- Tombol Detail / Tutup -->
                    <div class="flex justify-end">
                        <button
                            type="button"
                            class="spark-tekan inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-[19px] px-4 py-2 text-xs font-semibold text-white transition-colors sm:text-sm lg:w-auto"
                            :class="
                                barisTerbuka[item.id]
                                    ? 'bg-[#1b2559] hover:bg-[#1b2559]/90 dark:bg-slate-700'
                                    : 'bg-[#075eff] hover:bg-[#0048cb]'
                            "
                            @click="toggleDetail(item.id)"
                        >
                            <span>{{ barisTerbuka[item.id] ? 'Tutup' : 'Detail' }}</span>
                            <ChevronUp v-if="barisTerbuka[item.id]" class="size-3.5" />
                            <ChevronDown v-else class="size-3.5" />
                        </button>
                    </div>
                </div>

                <!-- Drawer 4 Foto Dokumentasi (Expand/Collapse) -->
                <Transition name="spark-lipat">
                    <div
                        v-if="barisTerbuka[item.id]"
                        class="border-t border-slate-200/70 bg-[#fafcfe] p-4 dark:border-slate-700 dark:bg-slate-900/70"
                    >
                        <div class="mb-3 flex items-center justify-between">
                            <p class="text-sm font-semibold text-[#1b2559] dark:text-white">
                                Dokumentasi &middot; {{ item.namaPengajar }}
                            </p>
                            <span class="text-[11px] font-medium text-[#687d97] dark:text-slate-400">
                                4 Foto Presensi
                            </span>
                        </div>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <!-- 1. Foto Masuk -->
                            <div class="flex flex-col gap-1.5">
                                <div
                                    class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800"
                                >
                                    <img
                                        v-if="item.dokumentasi.fotoMasuk"
                                        :src="item.dokumentasi.fotoMasuk"
                                        :alt="`Foto masuk ${item.namaPengajar}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        Belum ada foto
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Foto masuk &middot; {{ item.dokumentasi.waktuFotoMasuk ?? '-' }}
                                </p>
                            </div>

                            <!-- 2. Foto Pulang -->
                            <div class="flex flex-col gap-1.5">
                                <div
                                    class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800"
                                >
                                    <img
                                        v-if="item.dokumentasi.fotoPulang"
                                        :src="item.dokumentasi.fotoPulang"
                                        :alt="`Foto pulang ${item.namaPengajar}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        Belum check-out
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Foto pulang &middot; {{ item.dokumentasi.waktuFotoPulang ?? '-' }}
                                </p>
                            </div>

                            <!-- 3. Kegiatan Belajar -->
                            <div class="flex flex-col gap-1.5">
                                <div
                                    class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800"
                                >
                                    <img
                                        v-if="item.dokumentasi.fotoKegiatanBelajar"
                                        :src="item.dokumentasi.fotoKegiatanBelajar"
                                        :alt="`Kegiatan belajar ${item.namaSekolah}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        Belum ada foto
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Kegiatan belajar
                                </p>
                            </div>

                            <!-- 4. Lokasi Sekolah -->
                            <div class="flex flex-col gap-1.5">
                                <div
                                    class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800"
                                >
                                    <img
                                        v-if="item.dokumentasi.fotoLokasiSekolah"
                                        :src="item.dokumentasi.fotoLokasiSekolah"
                                        :alt="`Lokasi sekolah ${item.namaSekolah}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        Belum ada foto
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Lokasi sekolah
                                </p>
                            </div>
                        </div>
                    </div>
                </Transition>
            </div>
        </div>
    </div>
</template>
