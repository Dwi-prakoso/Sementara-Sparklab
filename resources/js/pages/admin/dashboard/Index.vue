<script setup lang="ts">
import { ArrowRight, BookOpen, Building2 } from '@lucide/vue';
import { computed, defineAsyncComponent, ref } from 'vue';
import { useModulOperasionalAdmin } from '@/composables/admin/useModulOperasionalAdmin';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';
import KonfigurasiMapModal from '@/pages/admin/dashboard/KonfigurasiMapModal.vue';
import { useDashboardAdmin } from '@/pages/admin/dashboard/useDashboardAdmin';

// Semua widget WAJIB lazy-load pakai defineAsyncComponent
const PetaLokasiPengajar = defineAsyncComponent(
    () => import('@/components/widget/PetaLokasiPengajar.vue'),
);
const GrafikTrenKehadiran = defineAsyncComponent(
    () => import('@/components/widget/GrafikTrenKehadiran.vue'),
);
const WidgetRingkasanAbsensi = defineAsyncComponent(
    () => import('@/components/widget/WidgetRingkasanAbsensi.vue'),
);
const TabelKaryawanExpand = defineAsyncComponent(
    () => import('@/components/widget/TabelKaryawanExpand.vue'),
);

const { navigasiKe } = useNavigasiSparklab();
const { daftarMurid } = useStoreSparklab();
const { tabAktifModul } = useModulOperasionalAdmin();

function bukaShortcutModul(tab: 'modul' | 'kontrol'): void {
    tabAktifModul.value = tab;
    navigasiKe('/admin/modul');
}

const {
    konfigurasiMap,
    daftarPengajar,
    daftarAbsensi,
    trenKehadiran,
    ringkasanDashboard,
    modeAktif,
    modalKonfigurasiTerbuka,
    jumlahPresensiValid,
    totalInsentifHariIni,
    aktivitasTerbaru,
    toggleMode,
    bukaKonfigurasiMap,
    tutupKonfigurasiMap,
    perbaruiKonfigurasiMap,
    bukaMonitoringPengajar,
} = useDashboardAdmin();

const isPetaExpanded = ref(false);
const isTrenExpanded = ref(false);

const kelasKolomPeta = computed(() =>
    isPetaExpanded.value ? 'lg:col-span-12' : 'lg:col-span-3',
);

const kelasKolomTren = computed(() => {
    if (isPetaExpanded.value && isTrenExpanded.value) return 'lg:col-span-12';
    if (isPetaExpanded.value && !isTrenExpanded.value) return 'lg:col-span-6';
    if (!isPetaExpanded.value && isTrenExpanded.value) return 'lg:col-span-9';
    return 'lg:col-span-4';
});

const kelasKolomRingkasan = computed(() => {
    if (isTrenExpanded.value) return 'lg:col-span-12';
    if (isPetaExpanded.value) return 'lg:col-span-6';
    return 'lg:col-span-5';
});

const labelInsentifRingkas = computed(() => {
    const nilai = totalInsentifHariIni.value;
    if (nilai >= 1_000_000) {
        return `${(nilai / 1_000_000).toFixed(2).replace('.', ',')} Jt`;
    }
    if (nilai >= 1_000) {
        return `${Math.round(nilai / 1_000)} Rb`;
    }
    return `Rp${nilai}`;
});

function formatRupiahPadat(nominal: number): string {
    return `Rp${nominal.toLocaleString('id-ID')}`;
}
</script>

<template>
    <LayoutAdmin judul-halaman="Selamat Datang, Admin">
        <!-- Shortcut Operasional Ringkas (Sebelum 4 Kartu KPI) -->
        <div class="mb-4 flex flex-wrap items-center gap-2.5">
            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#1b2559] shadow-xs ring-1 ring-slate-200/70 transition-all hover:bg-[#075eff] hover:text-white hover:ring-[#075eff] dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-[#075eff] dark:hover:text-white"
                @click="bukaShortcutModul('modul')"
            >
                <BookOpen class="size-3.5 shrink-0" />
                <span>Kelola Modul (PDF/PPT/Canva)</span>
                <ArrowRight class="size-3.5 opacity-70" />
            </button>

            <button
                type="button"
                class="spark-tekan inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#1b2559] shadow-xs ring-1 ring-slate-200/70 transition-all hover:bg-[#111827] hover:text-white hover:ring-[#111827] dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-white dark:hover:text-[#111827]"
                @click="bukaShortcutModul('kontrol')"
            >
                <Building2 class="size-3.5 shrink-0" />
                <span>Stay Kantor &amp; Titip Absen</span>
                <ArrowRight class="size-3.5 opacity-70" />
            </button>
        </div>

        <!-- Baris 1: 4 Kartu KPI (Luar: Putih / Dark: Gelap; 2 Tengah: Hitam / Dark: Putih) -->
        <div class="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <!-- KPI 1: Pengajar Hadir (Kartu Luar: Putih di Light Mode, Gelap di Dark Mode) -->
            <div
                role="button"
                tabindex="0"
                class="spark-kpi-card spark-hover-kartu relative flex min-h-[168px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-white p-4 sm:p-5 dark:border dark:border-slate-800 dark:bg-slate-900"
                @click="toggleMode('karyawan')"
                @keydown.enter="toggleMode('karyawan')"
            >
                <div class="flex items-center gap-2.5">
                    <div class="relative size-8 shrink-0 sm:size-9 dark:brightness-0 dark:invert">
                        <img
                            src="/images/figma/ikon-pengajar-hadir.svg"
                            alt=""
                            class="absolute inset-0 size-full"
                        />
                        <img
                            src="/images/figma/ikon-pengajar-g4.svg"
                            alt=""
                            class="absolute inset-[54.71%_4.17%_16.67%_69.46%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-pengajar-g5.svg"
                            alt=""
                            class="absolute top-[16.67%] right-[45.83%] bottom-1/2 left-[20.83%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-pengajar-g6.svg"
                            alt=""
                            class="absolute top-[16.67%] right-[20.83%] bottom-1/2 left-[56.96%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-pengajar-g7.svg"
                            alt=""
                            class="absolute inset-[54.17%_29.17%_16.67%_4.17%] size-auto max-h-full max-w-full"
                        />
                    </div>
                    <h2 class="truncate text-base font-semibold text-[#2b3674] sm:text-[17px] dark:text-white">
                        Pengajar Hadir
                    </h2>
                </div>

                <div>
                    <p
                        class="text-3xl leading-tight font-semibold tracking-[-0.5px] text-[#075eff] sm:text-4xl dark:text-blue-400"
                    >
                        {{ ringkasanDashboard.hadir }}/{{ ringkasanDashboard.totalPengajar }}
                    </p>
                    <p class="mt-0.5 truncate text-xs font-semibold text-[#000000]/55 sm:text-[13px] dark:text-slate-300">
                        Pengajar aktif hadir hari ini
                    </p>
                </div>

                <div class="flex justify-end">
                    <button
                        type="button"
                        class="spark-tekan h-7 cursor-pointer rounded-full bg-[#075eff] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb]"
                        @click.stop="toggleMode('karyawan')"
                    >
                        {{ modeAktif === 'karyawan' ? 'Perkecil' : 'Lihat Detail' }}
                    </button>
                </div>
            </div>

            <!-- KPI 2: Presensi Valid (Kartu Tengah: Hitam di Light Mode, Putih di Dark Mode) -->
            <div
                role="button"
                tabindex="0"
                class="spark-hover-kartu relative flex min-h-[168px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#111827] p-4 text-white shadow-[0px_8px_24px_rgba(15,23,42,0.18)] sm:p-5 dark:bg-white dark:text-[#111827]"
                @click="bukaMonitoringPengajar"
                @keydown.enter="bukaMonitoringPengajar"
            >
                <div
                    class="pointer-events-none absolute -right-10 -bottom-10 size-36 rounded-full bg-[#075eff]/25 blur-2xl dark:bg-[#075eff]/15"
                />

                <div class="relative z-10 flex items-center gap-2.5">
                    <img
                        src="/images/figma/ikon-presensi-valid.svg"
                        alt=""
                        class="size-8 shrink-0 object-contain sm:size-9"
                    />
                    <h2 class="truncate text-base font-semibold text-white sm:text-[17px] dark:text-[#2b3674]">
                        Presensi Valid
                    </h2>
                </div>

                <div class="relative z-10">
                    <p
                        class="text-3xl leading-tight font-semibold tracking-[-0.5px] text-white sm:text-4xl dark:text-[#090909]"
                    >
                        {{ jumlahPresensiValid }}
                    </p>
                    <p class="mt-0.5 truncate text-xs font-semibold text-slate-300 sm:text-[13px] dark:text-[#000000]/60">
                        Tervalidasi radius &le; {{ konfigurasiMap.radiusInsentifMeter }} m
                    </p>
                </div>

                <div class="relative z-10 flex justify-end">
                    <button
                        type="button"
                        class="spark-tekan h-7 cursor-pointer rounded-full bg-[#075eff] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb]"
                        @click.stop="bukaMonitoringPengajar"
                    >
                        Lihat Detail
                    </button>
                </div>
            </div>

            <!-- KPI 3: Murid Dipantau (Kartu Tengah: Hitam di Light Mode, Putih di Dark Mode) -->
            <div
                role="button"
                tabindex="0"
                class="spark-hover-kartu relative flex min-h-[168px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#111827] p-4 text-white shadow-[0px_8px_24px_rgba(15,23,42,0.18)] sm:p-5 dark:bg-white dark:text-[#111827]"
                @click="navigasiKe('/admin/murid')"
                @keydown.enter="navigasiKe('/admin/murid')"
            >
                <div
                    class="pointer-events-none absolute -right-10 -bottom-10 size-36 rounded-full bg-[#075eff]/25 blur-2xl dark:bg-[#075eff]/15"
                />

                <div class="relative z-10 flex items-center gap-2.5">
                    <div class="relative size-8 shrink-0 sm:size-9">
                        <img
                            src="/images/figma/ikon-pengajar-hadir.svg"
                            alt=""
                            class="absolute inset-0 size-full"
                        />
                        <img
                            src="/images/figma/ikon-murid-g8.svg"
                            alt=""
                            class="absolute inset-[54.71%_4.17%_16.67%_69.46%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-murid-g9.svg"
                            alt=""
                            class="absolute top-[16.67%] right-[45.83%] bottom-1/2 left-[20.83%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-murid-g10.svg"
                            alt=""
                            class="absolute top-[16.67%] right-[20.83%] bottom-1/2 left-[56.96%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-murid-g11.svg"
                            alt=""
                            class="absolute inset-[54.17%_29.17%_16.67%_4.17%] size-auto max-h-full max-w-full"
                        />
                    </div>
                    <h2 class="truncate text-base font-semibold text-white sm:text-[17px] dark:text-[#2b3674]">
                        Murid Dipantau
                    </h2>
                </div>

                <div class="relative z-10">
                    <p
                        class="text-3xl leading-tight font-semibold tracking-[-0.5px] text-white sm:text-4xl dark:text-[#090909]"
                    >
                        {{ daftarMurid.length }}
                    </p>
                    <p class="mt-0.5 truncate text-xs font-semibold text-slate-300 sm:text-[13px] dark:text-[#000000]/60">
                        Penilaian aktif seluruh sekolah
                    </p>
                </div>

                <div class="relative z-10 flex justify-end">
                    <button
                        type="button"
                        class="spark-tekan h-7 cursor-pointer rounded-full bg-[#075eff] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb]"
                        @click.stop="navigasiKe('/admin/murid')"
                    >
                        Lihat Detail
                    </button>
                </div>
            </div>

            <!-- KPI 4: Estimasi Insentif (Kartu Luar: Putih di Light Mode, Gelap di Dark Mode) -->
            <div
                role="button"
                tabindex="0"
                class="spark-kpi-card spark-hover-kartu relative flex min-h-[168px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-white p-4 sm:p-5 dark:border dark:border-slate-800 dark:bg-slate-900"
                @click="navigasiKe('/admin/finance')"
                @keydown.enter="navigasiKe('/admin/finance')"
            >
                <div class="flex items-center gap-2.5">
                    <div class="relative size-8 shrink-0 sm:size-9 dark:brightness-0 dark:invert">
                        <img
                            src="/images/figma/ikon-wallet.svg"
                            alt=""
                            class="absolute inset-[12.68%_10%_12.5%_10%] size-auto max-h-full max-w-full"
                        />
                        <img
                            src="/images/figma/ikon-wallet-clasp.svg"
                            alt=""
                            class="absolute top-[47.5%] right-[7.5%] bottom-1/4 left-[60%] size-auto max-h-full max-w-full"
                        />
                    </div>
                    <h2 class="truncate text-base font-semibold text-[#2b3674] sm:text-[17px] dark:text-white">
                        Estimasi Insentif
                    </h2>
                </div>

                <div>
                    <p
                        class="text-3xl leading-tight font-semibold tracking-[-0.5px] text-[#075eff] sm:text-4xl dark:text-blue-400"
                    >
                        {{ labelInsentifRingkas }}
                    </p>
                    <p class="mt-0.5 truncate text-xs font-semibold text-[#000000]/55 sm:text-[13px] dark:text-slate-300">
                        Insentif akumulasi hari ini
                    </p>
                </div>

                <div class="flex justify-end">
                    <button
                        type="button"
                        class="spark-tekan relative h-7 cursor-pointer overflow-hidden rounded-full bg-[#075eff] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb]"
                        @click.stop="navigasiKe('/admin/finance')"
                    >
                        Lihat Detail
                    </button>
                </div>
            </div>
        </div>

        <!-- Panel Inline Expand Karyawan (Mendorong konten di bawahnya tanpa menyembunyikan widget lain) -->
        <Transition name="spark-lipat">
            <div v-if="modeAktif === 'karyawan'" class="mb-6">
                <TabelKaryawanExpand
                    :daftar-pengajar="daftarPengajar"
                    @perkecil="toggleMode('karyawan')"
                />
            </div>
        </Transition>

        <!-- Baris 2 & 3 Selalu Tampil & Scrollable Alami: Grid 12-Kolom Independen -->
        <div class="flex flex-col gap-6">
            <!-- Baris 2: Lokasi Pengajar | Tren Kehadiran | Ringkasan Absensi -->
            <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div class="spark-resize" :class="kelasKolomPeta">
                    <PetaLokasiPengajar
                        :daftar-absensi="daftarAbsensi"
                        :konfigurasi-map="konfigurasiMap"
                        :diperbesar="isPetaExpanded"
                        @toggle-perbesar="isPetaExpanded = !isPetaExpanded"
                    />
                </div>
                <div class="spark-resize" :class="kelasKolomTren">
                    <GrafikTrenKehadiran
                        :data-tren="trenKehadiran"
                        :diperbesar="isTrenExpanded"
                        @toggle-perbesar="isTrenExpanded = !isTrenExpanded"
                    />
                </div>
                <div class="spark-resize" :class="kelasKolomRingkasan">
                    <WidgetRingkasanAbsensi
                        :total-pengajar="ringkasanDashboard.totalPengajar"
                        :hadir="ringkasanDashboard.hadir"
                        :izin="ringkasanDashboard.izin"
                        :sakit="ringkasanDashboard.sakit"
                        :alpha="ringkasanDashboard.alpha"
                        :rata-rata-rating="ringkasanDashboard.rataRataRating"
                        @lihat-selengkapnya="bukaMonitoringPengajar"
                    />
                </div>
            </div>

            <!-- Baris 3: Aktivitas Terbaru (Selalu terlihat di bawah) -->
            <section
                class="spark-aktivitas-shadow rounded-[28px] bg-white p-5 sm:p-6 dark:bg-slate-900"
            >
                <!-- Header Tengah dengan Ikon Clipboard Figma -->
                <div class="mb-5 flex flex-col items-center text-center">
                    <div class="flex items-center gap-3">
                        <div class="relative size-9 shrink-0">
                            <img
                                src="/images/figma/ikon-clipboard.svg"
                                alt=""
                                class="absolute inset-[8.33%_16.67%] size-auto max-h-full max-w-full"
                            />
                            <img
                                src="/images/figma/ikon-clipboard-check.svg"
                                alt=""
                                class="absolute inset-[36.11%_55.56%_20.83%_30.56%] size-auto max-h-full max-w-full"
                            />
                            <img
                                src="/images/figma/ikon-clipboard-lines.svg"
                                alt=""
                                class="absolute top-[41.67%] right-[30.56%] bottom-1/4 left-[58.33%] size-auto max-h-full max-w-full"
                            />
                        </div>
                        <h3
                            class="text-xl font-semibold tracking-[-0.3px] text-[#1b2559] sm:text-2xl dark:text-white"
                        >
                            Aktivitas Terbaru
                        </h3>
                    </div>
                    <p class="mt-0.5 text-xs font-semibold text-[#1b2559]/75 sm:text-sm dark:text-slate-400">
                        Ringkasan presensi dan insentif pengajar hari ini
                    </p>
                </div>

                <!-- Header Tabel Biru Pill -->
                <div
                    class="mb-2 hidden grid-cols-12 items-center gap-4 rounded-[16px] bg-[#075eff] px-5 py-2.5 text-xs font-semibold text-white sm:text-sm md:grid"
                >
                    <div class="col-span-3">PENGAJAR</div>
                    <div class="col-span-4">SEKOLAH</div>
                    <div class="col-span-3">GPS</div>
                    <div class="col-span-2 text-right">INSENTIF</div>
                </div>

                <!-- Baris Data Bergantian (#f4f7fe / white) -->
                <div class="flex flex-col gap-2">
                    <div
                        v-for="(item, idx) in aktivitasTerbaru"
                        :key="item.id"
                        class="grid grid-cols-1 items-center gap-2 rounded-[14px] px-4 py-3 transition-colors hover:bg-[#e9edf7]/70 md:grid-cols-12 md:gap-4 md:px-5 dark:hover:bg-slate-800"
                        :class="
                            idx % 2 === 0
                                ? 'bg-[#f4f7fe] dark:bg-slate-800/70'
                                : 'bg-white dark:bg-slate-900'
                        "
                    >
                        <div class="truncate text-sm font-semibold text-[#1b2559] md:col-span-3 dark:text-white">
                            {{ item.namaPengajar }}
                        </div>
                        <div class="truncate text-sm font-semibold text-[#1b2559]/90 md:col-span-4 dark:text-slate-300">
                            {{ item.namaSekolah }}
                        </div>
                        <div class="flex items-center gap-2 md:col-span-3">
                            <img
                                :src="
                                    item.statusGps === 'Dalam Radius'
                                        ? '/images/figma/ikon-gps-valid.svg'
                                        : '/images/figma/ikon-gps-wrong.svg'
                                "
                                alt=""
                                class="size-5 shrink-0"
                            />
                            <span
                                class="text-sm font-semibold"
                                :class="
                                    item.statusGps === 'Dalam Radius'
                                        ? 'text-[#005e33] dark:text-emerald-400'
                                        : 'text-[#a40000] dark:text-rose-400'
                                "
                            >
                                {{
                                    item.statusGps === 'Dalam Radius'
                                        ? 'Valid'
                                        : 'Di luar radius'
                                }}
                            </span>
                        </div>
                        <div class="flex md:col-span-2 md:justify-end">
                            <span
                                class="inline-flex items-center justify-center rounded-[10px] px-3 py-1 text-xs font-semibold whitespace-nowrap text-white sm:text-sm"
                                :class="
                                    item.statusInsentif === 'Berinsentif'
                                        ? 'bg-[#039202]'
                                        : 'bg-[#d30d0d]'
                                "
                            >
                                {{
                                    item.statusInsentif === 'Berinsentif'
                                        ? formatRupiahPadat(item.nominalInsentif)
                                        : 'Tanpa insentif'
                                }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Footer Tabel -->
                <div
                    class="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row"
                >
                    <p class="text-xs font-semibold text-[#1b2559] sm:text-sm dark:text-slate-300">
                        Menampilkan {{ aktivitasTerbaru.length }} dari
                        {{ ringkasanDashboard.totalPengajar }} pengajar · Data contoh
                    </p>
                    <button
                        type="button"
                        class="spark-tekan h-10 w-full cursor-pointer rounded-full bg-[#075eff] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb] sm:w-auto sm:text-sm"
                        @click="bukaMonitoringPengajar"
                    >
                        Lihat Selengkapnya
                    </button>
                </div>
            </section>
        </div>

        <!-- Modal Konfigurasi Koordinat & Radius Kantor -->
        <KonfigurasiMapModal
            :terbuka="modalKonfigurasiTerbuka"
            :konfigurasi="konfigurasiMap"
            @tutup="tutupKonfigurasiMap"
            @simpan="perbaruiKonfigurasiMap"
        />
    </LayoutAdmin>
</template>
