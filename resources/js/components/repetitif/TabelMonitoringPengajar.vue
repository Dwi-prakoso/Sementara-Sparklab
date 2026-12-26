<script setup lang="ts">
import {
    Building2,
    Camera,
    ChevronDown,
    ChevronUp,
    Clock,
    History,
    ImageOff,
    MapPin,
} from '@lucide/vue';
import { ref } from 'vue';
import BadgeStatusInsentif from '@/components/repetitif/BadgeStatusInsentif.vue';
import { formatNominalFee } from '@/lib/formatFee';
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
    koreksiJam: [absensi: CatatanAbsensiPengajar];
}>();

const barisTerbuka = ref<Record<string, boolean>>({});

function toggleDetail(id: string): void {
    barisTerbuka.value = {
        ...barisTerbuka.value,
        [id]: !barisTerbuka.value[id],
    };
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
                    Klik Detail untuk melihat 4 foto presensi, rincian 3 komponen fee, &amp;
                    riwayat audit koreksi.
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
                Klik <strong>Detail</strong> untuk memeriksa 4 foto, rincian fee, &amp; audit
                koreksi; klik <strong>Koreksi</strong> untuk penyesuaian jam.
            </p>
            <span
                class="inline-flex shrink-0 items-center rounded-full bg-[#f4f7fe] px-3 py-1 text-xs font-semibold text-[#1b2559] dark:bg-slate-800 dark:text-slate-200"
            >
                {{ daftarAbsensi.length }} pengajar
            </span>
        </div>

        <!-- Header Kolom Desktop -->
        <div
            class="mb-3 hidden items-center gap-3 rounded-[14px] bg-[#f4f7fe] px-5 py-3 text-xs font-semibold text-[#687d97] lg:grid lg:grid-cols-[1.5fr_1.6fr_0.65fr_0.65fr_1.35fr_1.35fr_1fr_0.55fr_1.45fr] dark:bg-slate-800/80 dark:text-slate-300"
        >
            <div>Pengajar</div>
            <div>Sekolah / Lokasi</div>
            <div class="text-center">Masuk</div>
            <div class="text-center">Pulang</div>
            <div>GPS &amp; Fee</div>
            <div class="pr-4">Insentif</div>
            <div class="text-center">Peta</div>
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

        <!-- Daftar Baris -->
        <div v-else class="flex flex-col gap-3">
            <div
                v-for="item in daftarAbsensi"
                :key="item.id"
                class="spark-resize overflow-hidden rounded-[18px] border border-transparent bg-[#f4f7fe] hover:border-[#075eff]/25 dark:bg-slate-800/70"
            >
                <!-- Ringkasan Baris -->
                <div
                    class="grid grid-cols-1 items-center gap-3 p-4 lg:grid-cols-[1.5fr_1.6fr_0.65fr_0.65fr_1.35fr_1.35fr_1fr_0.55fr_1.45fr] lg:px-5"
                >
                    <!-- Pengajar -->
                    <div class="flex items-center justify-between lg:block">
                        <div class="min-w-0">
                            <p class="truncate text-sm font-semibold text-[#1b2559] dark:text-white">
                                {{ item.namaPengajar }}
                            </p>
                            <div class="mt-0.5 flex flex-wrap items-center gap-1.5">
                                <span class="text-xs font-medium text-[#687d97] dark:text-slate-400">
                                    {{ item.kodePegawai }}
                                </span>
                                <span
                                    v-if="item.jenisKegiatan === 'office_only'"
                                    class="inline-flex items-center gap-0.5 rounded-full bg-[#e8f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
                                >
                                    <Building2 class="size-2.5" />
                                    Office Only
                                </span>
                            </div>
                        </div>
                        <div class="lg:hidden">
                            <BadgeStatusInsentif :status="item.statusInsentif" varian="admin" />
                        </div>
                    </div>

                    <!-- Sekolah -->
                    <div class="min-w-0">
                        <p class="truncate text-sm font-medium text-[#1b2559] dark:text-slate-100">
                            {{ item.namaSekolah }}
                        </p>
                        <p class="truncate text-xs text-[#687d97] dark:text-slate-400">
                            {{ item.kelas }}
                            <span v-if="item.namaSekolahKedua">
                                &middot; + {{ item.namaSekolahKedua }}
                            </span>
                        </p>
                    </div>

                    <!-- Jam Masuk -->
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

                    <!-- Jam Pulang -->
                    <div class="hidden text-center lg:block">
                        <span class="text-sm font-semibold text-[#1b2559] dark:text-white">
                            {{ item.jamPulang ?? '-' }}
                        </span>
                    </div>

                    <!-- GPS & Fee (Anti-Crash fee: null) -->
                    <div>
                        <div
                            class="inline-flex items-center gap-1.5 text-xs font-semibold"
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
                                class="size-4 shrink-0"
                            />
                            <span>{{ item.statusGps }}</span>
                        </div>
                        <p class="mt-0.5 text-[11px] font-semibold text-[#707eae] dark:text-slate-400">
                            {{ formatNominalFee(item.nominalInsentif, item.statusPerhitunganFee) }}
                        </p>
                    </div>

                    <!-- Insentif -->
                    <div class="hidden pr-4 lg:block">
                        <BadgeStatusInsentif :status="item.statusInsentif" varian="admin" />
                    </div>

                    <!-- Lihat Lokasi -->
                    <div class="flex items-center justify-between lg:justify-center">
                        <button
                            type="button"
                            class="spark-tekan inline-flex cursor-pointer items-center gap-1 text-xs font-semibold whitespace-nowrap text-[#075eff] hover:underline dark:text-blue-400"
                            @click="emit('lihatLokasi', item)"
                        >
                            <MapPin class="size-3.5 shrink-0" />
                            <span>Lokasi</span>
                        </button>
                        <span class="text-xs font-semibold text-[#1b2559] lg:hidden dark:text-slate-200">
                            {{ item.jumlahMuridDinilai }} murid dinilai
                        </span>
                    </div>

                    <!-- Murid -->
                    <div class="hidden text-center text-sm font-semibold text-[#1b2559] lg:block dark:text-white">
                        {{ item.jumlahMuridDinilai }}
                    </div>

                    <!-- Tombol Aksi: Koreksi Jam + Detail -->
                    <div class="flex flex-wrap items-center justify-end gap-1.5">
                        <button
                            type="button"
                            class="spark-tekan inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#1b2559] hover:border-[#075eff] hover:text-[#075eff] lg:flex-initial dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            title="Koreksi jam masuk/pulang absensi"
                            @click="emit('koreksiJam', item)"
                        >
                            <Clock class="size-3.5 shrink-0" />
                            <span>Koreksi</span>
                        </button>

                        <button
                            type="button"
                            class="spark-tekan inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl px-3 text-xs font-semibold text-white transition-colors lg:flex-initial"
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

                <!-- Drawer Detail: 3 Komponen Fee + 4 Foto Presensi + Riwayat Audit Koreksi (Baca-Saja) -->
                <Transition name="spark-lipat">
                    <div
                        v-if="barisTerbuka[item.id]"
                        class="flex flex-col gap-4 border-t border-slate-200/70 bg-[#fafcfe] p-4 dark:border-slate-700 dark:bg-slate-900/70"
                    >
                        <!-- 1. Rincian 3 Komponen Fee -->
                        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <p class="text-sm font-bold text-[#1b2559] dark:text-white">
                                Dokumentasi &amp; Rincian Fee &middot; {{ item.namaPengajar }}
                            </p>
                            <div
                                v-if="item.rincianFee"
                                class="flex flex-wrap items-center gap-2 text-[11px] font-semibold"
                            >
                                <span class="rounded-full bg-white px-2.5 py-1 text-[#1b2559] shadow-2xs dark:bg-slate-800 dark:text-slate-200">
                                    Mengajar: {{ formatNominalFee(item.rincianFee.mengajar) }}
                                </span>
                                <span class="rounded-full bg-white px-2.5 py-1 text-[#1b2559] shadow-2xs dark:bg-slate-800 dark:text-slate-200">
                                    Durasi: {{ formatNominalFee(item.rincianFee.durasi) }}
                                </span>
                                <span class="rounded-full bg-white px-2.5 py-1 text-[#1b2559] shadow-2xs dark:bg-slate-800 dark:text-slate-200">
                                    Transport: {{ formatNominalFee(item.rincianFee.transport) }}
                                </span>
                                <span class="rounded-full bg-[#e8f0ff] px-2.5 py-1 font-bold text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300">
                                    Total: {{ formatNominalFee(item.nominalInsentif, item.statusPerhitunganFee) }}
                                </span>
                            </div>
                            <span
                                v-else
                                class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                            >
                                {{ formatNominalFee(item.nominalInsentif, item.statusPerhitunganFee) }}
                            </span>
                        </div>

                        <!-- 2. 4 Slot Foto Presensi (Dengan Fallback Retensi > 6 Bulan) -->
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <!-- Foto Masuk -->
                            <div class="flex flex-col gap-1.5">
                                <div class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800">
                                    <div
                                        v-if="item.dokumentasi.fotoKedaluwarsa"
                                        class="flex size-full flex-col items-center justify-center gap-1.5 p-3 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400"
                                    >
                                        <ImageOff class="size-5 text-slate-400" />
                                        <span>Foto sudah dihapus otomatis (&gt; 6 bulan)</span>
                                    </div>
                                    <img
                                        v-else-if="item.dokumentasi.fotoMasuk"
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

                            <!-- Foto Pulang -->
                            <div class="flex flex-col gap-1.5">
                                <div class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800">
                                    <div
                                        v-if="item.dokumentasi.fotoKedaluwarsa"
                                        class="flex size-full flex-col items-center justify-center gap-1.5 p-3 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400"
                                    >
                                        <ImageOff class="size-5 text-slate-400" />
                                        <span>Foto sudah dihapus otomatis (&gt; 6 bulan)</span>
                                    </div>
                                    <img
                                        v-else-if="item.dokumentasi.fotoPulang"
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

                            <!-- Kegiatan Belajar -->
                            <div class="flex flex-col gap-1.5">
                                <div class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800">
                                    <div
                                        v-if="item.dokumentasi.fotoKedaluwarsa"
                                        class="flex size-full flex-col items-center justify-center gap-1.5 p-3 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400"
                                    >
                                        <ImageOff class="size-5 text-slate-400" />
                                        <span>Foto sudah dihapus otomatis (&gt; 6 bulan)</span>
                                    </div>
                                    <img
                                        v-else-if="item.dokumentasi.fotoKegiatanBelajar"
                                        :src="item.dokumentasi.fotoKegiatanBelajar"
                                        :alt="`Kegiatan belajar ${item.namaSekolah}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 p-2 text-center text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        <span>
                                            {{
                                                item.jenisKegiatan === 'office_only'
                                                    ? 'Opsional (Office Only)'
                                                    : 'Belum diunggah'
                                            }}
                                        </span>
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Kegiatan belajar
                                </p>
                            </div>

                            <!-- Lokasi Sekolah -->
                            <div class="flex flex-col gap-1.5">
                                <div class="relative aspect-video overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800">
                                    <div
                                        v-if="item.dokumentasi.fotoKedaluwarsa"
                                        class="flex size-full flex-col items-center justify-center gap-1.5 p-3 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400"
                                    >
                                        <ImageOff class="size-5 text-slate-400" />
                                        <span>Foto sudah dihapus otomatis (&gt; 6 bulan)</span>
                                    </div>
                                    <img
                                        v-else-if="item.dokumentasi.fotoLokasiSekolah"
                                        :src="item.dokumentasi.fotoLokasiSekolah"
                                        :alt="`Lokasi sekolah ${item.namaSekolah}`"
                                        class="size-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    <div
                                        v-else
                                        class="flex size-full flex-col items-center justify-center gap-1 p-2 text-center text-xs text-slate-500"
                                    >
                                        <Camera class="size-5" />
                                        <span>
                                            {{
                                                item.jenisKegiatan === 'office_only'
                                                    ? 'Opsional (Office Only)'
                                                    : 'Belum diunggah'
                                            }}
                                        </span>
                                    </div>
                                </div>
                                <p class="text-xs font-semibold text-[#1b2559] dark:text-slate-200">
                                    Lokasi sekolah
                                </p>
                            </div>
                        </div>

                        <!-- 3. Panel Riwayat Audit Koreksi (Baca-Saja per Absensi) -->
                        <div
                            class="rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5 text-xs font-bold text-[#1b2559] dark:text-white">
                                    <History class="size-4 text-[#075eff]" />
                                    <span>Riwayat Audit Koreksi (Baca-Saja)</span>
                                </div>
                                <span class="text-[11px] font-semibold text-[#687d97]">
                                    {{ item.riwayatKoreksi?.length ?? 0 }} catatan
                                </span>
                            </div>

                            <div
                                v-if="item.riwayatKoreksi && item.riwayatKoreksi.length > 0"
                                class="flex flex-col gap-2"
                            >
                                <div
                                    v-for="log in item.riwayatKoreksi"
                                    :key="log.id"
                                    class="rounded-xl bg-[#f4f7fe] p-3 text-xs dark:bg-slate-800/70"
                                >
                                    <div class="flex flex-wrap items-center justify-between gap-1">
                                        <span class="font-bold text-[#1b2559] dark:text-white">
                                            {{ log.namaAdmin }}
                                        </span>
                                        <span class="text-[11px] text-[#687d97] dark:text-slate-400">
                                            {{ log.waktuKoreksi }}
                                        </span>
                                    </div>
                                    <p class="mt-1 text-[#1b2559]/85 dark:text-slate-300">
                                        <strong>Alasan:</strong> {{ log.alasan }}
                                    </p>
                                    <div class="mt-1.5 flex flex-wrap gap-3 text-[11px] text-[#687d97] dark:text-slate-400">
                                        <span>
                                            Jam: <strong>{{ log.jamMasukSebelum ?? '-' }}–{{ log.jamPulangSebelum ?? '-' }}</strong>
                                            &rarr;
                                            <strong class="text-[#075eff] dark:text-blue-400">{{ log.jamMasukSesudah }}–{{ log.jamPulangSesudah }}</strong>
                                        </span>
                                        <span>
                                            Fee: <strong>{{ formatNominalFee(log.feeSebelum) }}</strong>
                                            &rarr;
                                            <strong class="text-[#006236] dark:text-emerald-400">{{ formatNominalFee(log.feeSesudah) }}</strong>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p v-else class="text-xs text-[#687d97] dark:text-slate-400">
                                Belum ada koreksi jam pada catatan absensi ini.
                            </p>
                        </div>
                    </div>
                </Transition>
            </div>
        </div>
    </div>
</template>
