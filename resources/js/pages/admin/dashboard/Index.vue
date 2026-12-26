<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import LayoutAdmin from '@/layouts/LayoutAdmin.vue';
import { formatNominalFee, formatNominalPadat } from '@/lib/formatFee';
import { useDashboardAdmin } from '@/pages/admin/dashboard/useDashboardAdmin';

const PetaLokasiPengajar = defineAsyncComponent(
    () => import('@/components/widget/PetaLokasiPengajar.vue'),
);
const GrafikTrenKehadiran = defineAsyncComponent(
    () => import('@/components/widget/GrafikTrenKehadiran.vue'),
);
const GrafikTrenMurid = defineAsyncComponent(
    () => import('@/components/widget/GrafikTrenMurid.vue'),
);
const WidgetRingkasanAbsensi = defineAsyncComponent(
    () => import('@/components/widget/WidgetRingkasanAbsensi.vue'),
);
const TabelKaryawanExpand = defineAsyncComponent(
    () => import('@/components/widget/TabelKaryawanExpand.vue'),
);

const { navigasiKe } = useNavigasiSparklab();
const { daftarMurid } = useStoreSparklab();

const {
    konfigurasiMap,
    daftarPengajar,
    daftarAbsensi,
    trenKehadiran,
    trenKehadiranMurid,
    ringkasanDashboard,
    modeAktif,
    jumlahPresensiValid,
    totalInsentifHariIni,
    aktivitasTerbaru,
    toggleMode,
    bukaMonitoringPengajar,
} = useDashboardAdmin();

const isPetaExpanded = ref(false);
const isTrenExpanded = ref(false);

// Asymmetric Balanced Bento Grid (Referensi Gambar 4: kecil + lebar + card tindih)
const kelasKolomPeta = computed(() =>
    isPetaExpanded.value ? 'lg:col-span-12' : 'lg:col-span-3',
);

const kelasKolomTren = computed(() => {
    if (isPetaExpanded.value && isTrenExpanded.value) return 'lg:col-span-12';
    if (isPetaExpanded.value && !isTrenExpanded.value) return 'lg:col-span-7';
    if (!isPetaExpanded.value && isTrenExpanded.value) return 'lg:col-span-9';
    return 'lg:col-span-5';
});

const kelasKolomRingkasan = computed(() => {
    if (isTrenExpanded.value) return 'lg:col-span-12';
    if (isPetaExpanded.value) return 'lg:col-span-5';
    return 'lg:col-span-4';
});

const labelInsentifRingkas = computed(() =>
    formatNominalPadat(totalInsentifHariIni.value),
);
</script>

<template>
    <LayoutAdmin judul-halaman="Selamat Datang, Admin">
        <!-- Baris 1: 4 Kartu KPI Utama (Luar: Putih / Dark: Gelap; 2 Tengah: Hitam / Dark: Putih) -->
        <div class="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <!-- KPI 1: Pengajar Hadir -->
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

            <!-- KPI 2: Presensi Valid (Kartu Tengah: Hitam di Light, Putih di Dark) -->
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

            <!-- KPI 3: Murid Dipantau (Kartu Tengah: Hitam di Light, Putih di Dark) -->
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

            <!-- KPI 4: Estimasi Insentif -->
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

        <!-- Panel Inline Expand Karyawan -->
        <Transition name="spark-lipat">
            <div v-if="modeAktif === 'karyawan'" class="mb-5">
                <TabelKaryawanExpand
                    :daftar-pengajar="daftarPengajar"
                    @perkecil="toggleMode('karyawan')"
                />
            </div>
        </Transition>

        <!-- Asymmetric Balanced Bento Layout (Referensi Gambar 4) -->
        <div class="flex flex-col gap-5">
            <!-- Baris 2: Peta (3) | Tren Kehadiran Pengajar (5) | Ringkasan Absensi Card Tindih (4) -->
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

            <!-- Baris 3 (Asimetris Seimbang 5 + 7 seperti Referensi): Tren Kehadiran Murid (Line Gradient) | Aktivitas Terbaru -->
            <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div class="lg:col-span-5">
                    <GrafikTrenMurid
                        :data-tren="trenKehadiranMurid"
                        @buka-detail-murid="navigasiKe('/admin/murid')"
                    />
                </div>

                <section
                    class="spark-aktivitas-shadow flex flex-col justify-between rounded-[24px] bg-white p-5 sm:p-6 lg:col-span-7 dark:bg-slate-900"
                >
                    <div>
                        <div class="mb-4 flex items-center justify-between gap-3">
                            <div>
                                <h3
                                    class="text-lg font-bold tracking-[-0.2px] text-[#1b2559] sm:text-xl dark:text-white"
                                >
                                    Aktivitas Terbaru
                                </h3>
                                <p class="text-xs font-medium text-[#687d97] dark:text-slate-400">
                                    Ringkasan presensi &amp; insentif pengajar hari ini
                                </p>
                            </div>
                            <button
                                type="button"
                                class="spark-tekan shrink-0 cursor-pointer rounded-full bg-[#075eff] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0048cb]"
                                @click="bukaMonitoringPengajar"
                            >
                                Lihat Semua
                            </button>
                        </div>

                        <!-- Header Tabel Biru Pill -->
                        <div
                            class="mb-2 hidden grid-cols-12 items-center gap-3 rounded-[14px] bg-[#075eff] px-4 py-2.5 text-[11px] font-bold tracking-wide text-white uppercase md:grid"
                        >
                            <div class="col-span-3">Pengajar</div>
                            <div class="col-span-4">Sekolah / Lokasi</div>
                            <div class="col-span-2">GPS</div>
                            <div class="col-span-3 text-right">Insentif</div>
                        </div>

                        <!-- Baris Data -->
                        <div class="flex flex-col gap-2">
                            <div
                                v-for="(item, idx) in aktivitasTerbaru"
                                :key="item.id"
                                class="grid grid-cols-1 items-center gap-2 rounded-[14px] px-4 py-2.5 transition-colors hover:bg-[#e9edf7]/70 md:grid-cols-12 md:gap-3 dark:hover:bg-slate-800"
                                :class="
                                    idx % 2 === 0
                                        ? 'bg-[#f4f7fe] dark:bg-slate-800/70'
                                        : 'bg-white dark:bg-slate-900'
                                "
                            >
                                <div class="truncate text-xs font-bold text-[#1b2559] sm:text-sm md:col-span-3 dark:text-white">
                                    {{ item.namaPengajar }}
                                </div>
                                <div class="truncate text-xs font-medium text-[#1b2559]/85 md:col-span-4 dark:text-slate-300">
                                    {{ item.namaSekolah }}
                                </div>
                                <div class="flex items-center gap-1.5 md:col-span-2">
                                    <img
                                        :src="
                                            item.statusGps === 'Dalam Radius'
                                                ? '/images/figma/ikon-gps-valid.svg'
                                                : '/images/figma/ikon-gps-wrong.svg'
                                        "
                                        alt=""
                                        class="size-4 shrink-0"
                                    />
                                    <span
                                        class="text-xs font-semibold"
                                        :class="
                                            item.statusGps === 'Dalam Radius'
                                                ? 'text-[#005e33] dark:text-emerald-400'
                                                : 'text-[#a40000] dark:text-rose-400'
                                        "
                                    >
                                        {{ item.statusGps === 'Dalam Radius' ? 'Valid' : 'Luar' }}
                                    </span>
                                </div>
                                <div class="flex md:col-span-3 md:justify-end">
                                    <span
                                        class="inline-flex items-center justify-center rounded-[10px] px-2.5 py-1 text-[11px] font-bold whitespace-nowrap"
                                        :class="
                                            item.statusPerhitunganFee === 'pending'
                                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                : item.statusInsentif === 'Berinsentif'
                                                  ? 'bg-[#039202] text-white'
                                                  : 'bg-[#d30d0d] text-white'
                                        "
                                    >
                                        {{
                                            item.statusPerhitunganFee === 'pending'
                                                ? 'Menunggu check-out'
                                                : item.statusInsentif === 'Berinsentif'
                                                  ? formatNominalFee(item.nominalInsentif, item.statusPerhitunganFee)
                                                  : 'Rp 0'
                                        }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p class="mt-3 text-[11px] font-semibold text-[#687d97] dark:text-slate-400">
                        Menampilkan {{ aktivitasTerbaru.length }} dari
                        {{ ringkasanDashboard.totalPengajar }} pengajar &middot; Sinkron dengan Finance &amp; Monitoring
                    </p>
                </section>
            </div>
        </div>
    </LayoutAdmin>
</template>
