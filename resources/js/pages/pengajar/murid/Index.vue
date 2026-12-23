<script setup lang="ts">
import { Search } from '@lucide/vue';
import { computed, defineAsyncComponent } from 'vue';
import BarSimpanPenilaian from '@/components/repetitif/BarSimpanPenilaian.vue';
import KartuPenilaianMurid from '@/components/repetitif/KartuPenilaianMurid.vue';
import LayoutPengajar from '@/layouts/LayoutPengajar.vue';
import {
    usePenilaianMurid,
    type FilterTabMurid,
} from '@/pages/pengajar/murid/usePenilaianMurid';

const KameraLiveModal = defineAsyncComponent(
    () => import('@/components/widget/KameraLiveModal.vue'),
);

const {
    sesiPengajar,
    cariNama,
    tabAktif,
    modalCheckoutTerbuka,
    labelSekolahAktif,
    ringkasanKehadiran,
    muridTerfilter,
    ubahStatusMurid,
    ubahSkorMurid,
    ubahCatatanMurid,
    simpanPenilaianMurid,
    bukaKameraCheckout,
    selesaikanCheckout,
} = usePenilaianMurid();

const persenSelesai = computed(() => {
    if (ringkasanKehadiran.value.total === 0) return 0;
    return Math.round(
        (ringkasanKehadiran.value.dinilai / ringkasanKehadiran.value.total) * 100,
    );
});

const daftarTab = computed<{ nilai: FilterTabMurid; label: string }[]>(() => [
    { nilai: 'semua', label: `Semua (${ringkasanKehadiran.value.total})` },
    {
        nilai: 'belum',
        label: `Belum Dinilai (${Math.max(0, ringkasanKehadiran.value.total - ringkasanKehadiran.value.dinilai)})`,
    },
    { nilai: 'hadir', label: `Hadir (${ringkasanKehadiran.value.hadir})` },
    {
        nilai: 'izinSakit',
        label: `Izin / Sakit (${ringkasanKehadiran.value.izin + ringkasanKehadiran.value.sakit})`,
    },
]);
</script>

<template>
    <LayoutPengajar
        judul-header="Murid"
        @klik-fab-kamera="bukaKameraCheckout"
    >
        <div class="flex flex-col gap-4 pb-6">
            <!-- 1. Black Classroom Overview Header Card (Figma 401:537) -->
            <section
                class="relative overflow-hidden rounded-[24px] bg-black p-4 pt-6 text-white shadow-[0px_2px_8px_rgba(0,0,0,0.25)]"
            >
                <!-- Top Decorative Blue Lighting Arc -->
                <div
                    class="pointer-events-none absolute -top-2 -right-10 h-7 w-[120%] rounded-[28px] bg-gradient-to-b from-[#075eff] to-[#c3d8ff] blur-[32px]"
                />

                <div class="relative z-10 flex flex-col gap-3">
                    <div class="flex items-start justify-between gap-3">
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="size-1.5 rounded-full bg-white" />
                                <p class="truncate text-[11px] font-bold tracking-wide text-white uppercase">
                                    {{ labelSekolahAktif }}
                                </p>
                            </div>
                            <h1
                                class="mt-0.5 truncate text-[20px] leading-[26px] font-bold tracking-[-0.3px] text-white"
                            >
                                Daftar &amp; Penilaian Murid
                            </h1>
                        </div>
                        <div
                            class="flex size-[44px] shrink-0 items-center justify-center rounded-full bg-[#dbe1ff]/20"
                        >
                            <img
                                src="/images/figma/pgj-modul-book.svg"
                                alt=""
                                class="size-5 brightness-0 invert"
                            />
                        </div>
                    </div>

                    <!-- Progress Metrics Box (Figma 401:551 — Adaptif Light & Dark Mode) -->
                    <div
                        class="flex flex-col gap-2 rounded-[18px] bg-white/85 p-3 backdrop-blur-xs dark:border dark:border-slate-700/80 dark:bg-slate-900/90"
                    >
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[13px] font-semibold text-[#001b3b] dark:text-slate-100">
                                Penilaian Selesai
                            </span>
                            <span
                                class="rounded-full bg-[#dbe1ff] px-2.5 py-0.5 text-[11px] font-bold tracking-[0.66px] text-[#00164d] dark:bg-blue-500/20 dark:text-blue-200"
                            >
                                {{ ringkasanKehadiran.dinilai }} / {{ ringkasanKehadiran.total }}
                                Murid ({{ persenSelesai }}%)
                            </span>
                        </div>
                        <div class="h-[8px] w-full overflow-hidden rounded-full bg-[#dee8ff] dark:bg-slate-800">
                            <div
                                class="h-full rounded-full bg-gradient-to-r from-[#246df2] via-[#044bcd] to-[#02173e] transition-all duration-300 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600"
                                :style="{ width: `${persenSelesai}%` }"
                            />
                        </div>
                    </div>

                    <!-- 4 Quick Attendance Summary Counters (Figma 401:562 — Adaptif Light & Dark Mode) -->
                    <div class="grid grid-cols-4 gap-2 pt-0.5 text-center">
                        <div class="rounded-[16px] bg-[#dee8ff] p-2 dark:border dark:border-slate-700/70 dark:bg-slate-900/90">
                            <p class="text-[18px] leading-[22px] font-bold text-[#0048cb] dark:text-blue-400">
                                {{ ringkasanKehadiran.hadir }}
                            </p>
                            <p class="mt-0.5 text-[11px] font-bold tracking-[0.66px] text-black dark:text-slate-300">
                                Hadir
                            </p>
                        </div>
                        <div class="rounded-[16px] bg-[#dee8ff]/80 p-2 dark:border dark:border-slate-700/70 dark:bg-slate-900/80">
                            <p class="text-[18px] leading-[22px] font-bold text-[#001b3b] dark:text-slate-100">
                                {{ ringkasanKehadiran.izin }}
                            </p>
                            <p class="mt-0.5 text-[11px] font-bold tracking-[0.66px] text-black dark:text-slate-300">
                                Izin
                            </p>
                        </div>
                        <div class="rounded-[16px] bg-[#dee8ff]/80 p-2 dark:border dark:border-slate-700/70 dark:bg-slate-900/80">
                            <p class="text-[18px] leading-[22px] font-bold text-[#001b3b] dark:text-slate-100">
                                {{ ringkasanKehadiran.sakit }}
                            </p>
                            <p class="mt-0.5 text-[11px] font-bold tracking-[0.66px] text-black dark:text-slate-300">
                                Sakit
                            </p>
                        </div>
                        <div class="rounded-[16px] bg-[#dee8ff]/80 p-2 dark:border dark:border-slate-700/70 dark:bg-slate-900/80">
                            <p class="text-[18px] leading-[22px] font-bold text-black dark:text-rose-400">
                                {{ ringkasanKehadiran.alpha }}
                            </p>
                            <p class="mt-0.5 text-[11px] font-bold tracking-[0.66px] text-black dark:text-slate-300">
                                Alpha
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 2. Search Bar Glass & Filter Pills Ribbon (Figma 401:583) -->
            <div class="flex flex-col gap-2.5">
                <div
                    class="flex h-11 items-center gap-2.5 rounded-full bg-[#e2e2e2]/75 px-4 shadow-[0px_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md dark:bg-slate-900"
                >
                    <Search class="size-4 text-[#687d97]" />
                    <input
                        v-model="cariNama"
                        type="text"
                        placeholder="Cari nama murid..."
                        class="w-full bg-transparent text-[14px] text-[#001b3b] outline-none placeholder:text-[#687d97] dark:text-white"
                    />
                </div>

                <div class="flex gap-2 overflow-x-auto py-1">
                    <button
                        v-for="tab in daftarTab"
                        :key="tab.nilai"
                        type="button"
                        class="spark-tekan shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.55px] transition-all"
                        :class="
                            tabAktif === tab.nilai
                                ? 'bg-[#0048cb] text-white shadow-[0px_0px_6px_rgba(0,0,0,0.22)]'
                                : 'bg-white/80 text-[#687d97] shadow-[0px_0px_6px_rgba(0,0,0,0.12)] hover:bg-[#dee8ff] dark:bg-slate-900 dark:text-slate-300'
                        "
                        @click="tabAktif = tab.nilai"
                    >
                        {{ tab.label }}
                    </button>
                </div>
            </div>

            <!-- 3. Daftar KartuPenilaianMurid -->
            <div v-if="muridTerfilter.length > 0" class="flex flex-col gap-3.5">
                <KartuPenilaianMurid
                    v-for="item in muridTerfilter"
                    :key="item.id"
                    :penilaian="item"
                    @ubah-status="ubahStatusMurid"
                    @ubah-skor="ubahSkorMurid"
                    @ubah-catatan="ubahCatatanMurid"
                />
            </div>

            <div
                v-else
                class="rounded-[22px] bg-white p-8 text-center text-xs font-semibold text-[#687d97] shadow-xs dark:bg-slate-900 dark:text-slate-400"
            >
                Tidak ada murid yang cocok dengan filter pencarian.
            </div>
        </div>

        <BarSimpanPenilaian
            :jumlah-dinilai="ringkasanKehadiran.dinilai"
            :total-murid="ringkasanKehadiran.total"
            :sudah-disimpan="sesiPengajar.sudahSimpanPenilaian"
            @simpan="simpanPenilaianMurid"
            @buka-checkout="bukaKameraCheckout"
        />

        <KameraLiveModal
            :terbuka="modalCheckoutTerbuka"
            judul="Check-out / Absen Pulang (Live Camera)"
            deskripsi="Ambil foto diri langsung untuk menyelesaikan sesi mengajar hari ini."
            facing-mode-awal="user"
            @tutup="modalCheckoutTerbuka = false"
            @foto-tersimpan="selesaikanCheckout"
        />
    </LayoutPengajar>
</template>
