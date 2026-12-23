<script setup lang="ts">
import { RefreshCw } from '@lucide/vue';
import { computed, defineAsyncComponent, onMounted } from 'vue';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import LayoutPengajar from '@/layouts/LayoutPengajar.vue';
import { formatJarakMeter } from '@/lib/hitungRadius';
import { useBerandaPengajar } from '@/pages/pengajar/beranda/useBerandaPengajar';

const KalenderBulanan = defineAsyncComponent(
    () => import('@/components/widget/KalenderBulanan.vue'),
);
const KameraLiveModal = defineAsyncComponent(
    () => import('@/components/widget/KameraLiveModal.vue'),
);

const { navigasiKe } = useNavigasiSparklab();
const { daftarPenilaian } = useStoreSparklab();

const {
    konfigurasiMap,
    daftarRiwayat,
    sesiPengajar,
    penggunaAktif,
    sekolahAktif,
    estimasiInsentifHariIni,
    sedangMembacaGps,
    pesanGps,
    kalenderTerbuka,
    modalKameraTerbuka,
    bacaOpenGps,
    simpanFotoDokumentasiCepat,
    bukaHalamanAbsensi,
} = useBerandaPengajar();

onMounted(() => {
    if (!sesiPengajar.value.koordinatTerkini) {
        bacaOpenGps(false);
    }
});

// Tanggal hari ini & strip jadwal mingguan 7 hari dinamis (berdasarkan tanggal sistem)
const hariIniDate = new Date();
const tanggalHariIniLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
}).format(hariIniDate);

const jadwalMingguan = computed(() => {
    const namaHariSingkat = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];
    const sekarang = new Date();
    const indeksHari = sekarang.getDay(); // 0 = Min, 1 = Sen ...
    const selisihKeSenin = indeksHari === 0 ? -6 : 1 - indeksHari;
    const senin = new Date(sekarang);
    senin.setDate(sekarang.getDate() + selisihKeSenin);

    const daftarTanggalRiwayat = new Set(daftarRiwayat.value.map((r) => r.tanggal));

    return Array.from({ length: 7 }, (_, i) => {
        const tgl = new Date(senin);
        tgl.setDate(senin.getDate() + i);
        const yyyy = tgl.getFullYear();
        const mm = String(tgl.getMonth() + 1).padStart(2, '0');
        const dd = String(tgl.getDate()).padStart(2, '0');
        const iso = `${yyyy}-${mm}-${dd}`;
        const adalahHariIni =
            tgl.getDate() === sekarang.getDate() &&
            tgl.getMonth() === sekarang.getMonth() &&
            tgl.getFullYear() === sekarang.getFullYear();

        return {
            hari: namaHariSingkat[tgl.getDay()],
            tanggal: tgl.getDate(),
            iso,
            status: adalahHariIni
                ? 'today'
                : daftarTanggalRiwayat.has(iso)
                  ? 'valid'
                  : 'idle',
            aktif: adalahHariIni,
        };
    });
});

const labelJamSesiAktif = computed(() => {
    if (sesiPengajar.value.jamMasuk && sesiPengajar.value.jamPulang) {
        return `${sesiPengajar.value.jamMasuk} - ${sesiPengajar.value.jamPulang} WIB`;
    }
    if (sesiPengajar.value.jamMasuk) {
        return `Masuk ${sesiPengajar.value.jamMasuk} WIB`;
    }
    return 'Sesuai Jadwal Sesi';
});

const jumlahSisaDokumentasi = computed(() => {
    let sisa = 0;
    if (!sesiPengajar.value.dokumentasi.fotoKegiatanBelajar) sisa += 1;
    if (!sesiPengajar.value.dokumentasi.fotoLokasiSekolah) sisa += 1;
    return sisa;
});

const jumlahMuridSekolahAktif = computed(
    () =>
        daftarPenilaian.value.filter(
            (p) => p.sekolahId === sesiPengajar.value.sekolahUtamaId,
        ).length,
);

const jumlahMuridDinilai = computed(
    () =>
        daftarPenilaian.value.filter(
            (p) =>
                p.sekolahId === sesiPengajar.value.sekolahUtamaId &&
                p.sudahDinilai,
        ).length,
);

const totalPendapatanBulanIni = computed(() =>
    daftarRiwayat.value.reduce((acc, r) => acc + r.nominal, 0),
);
</script>

<template>
    <LayoutPengajar
        judul-header="Beranda"
        @klik-fab-kamera="modalKameraTerbuka = true"
    >
        <div class="flex flex-col gap-4">
            <!-- 1. Sapaan & Badge Status Sesi (Figma 401:9) -->
            <section class="flex items-center justify-between gap-3">
                <div class="min-w-0">
                    <h1
                        class="truncate text-[26px] leading-[32px] font-bold tracking-[-0.65px] text-[#001b3b] dark:text-white"
                    >
                        Halo, {{ penggunaAktif.nama.split(' ')[0] }}!
                    </h1>
                    <p class="text-[13px] leading-[18px] text-[#687d97] dark:text-slate-400">
                        {{ tanggalHariIniLabel }}
                    </p>
                </div>

                <div
                    class="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md"
                    :class="
                        sesiPengajar.sudahCheckOut
                            ? 'bg-[#8ef8b2]/80 text-[#00210e]'
                            : sesiPengajar.sudahCheckIn
                              ? 'bg-[#dee8ff] text-[#0048cb]'
                              : 'bg-[#ffddba]/80 text-[#2b1700]'
                    "
                >
                    <span
                        class="size-2 rounded-full"
                        :class="
                            sesiPengajar.sudahCheckOut
                                ? 'bg-[#006236]'
                                : sesiPengajar.sudahCheckIn
                                  ? 'bg-[#0048cb]'
                                  : 'bg-[#875200]'
                        "
                    />
                    <span class="text-[11px] font-bold tracking-[0.55px] uppercase">
                        {{
                            sesiPengajar.sudahCheckOut
                                ? 'SESI SELESAI'
                                : sesiPengajar.sudahCheckIn
                                  ? 'SEDANG MENGAJAR'
                                  : 'SESI BELUM DIMULAI'
                        }}
                    </span>
                </div>
            </section>

            <!-- 2. Strip Jadwal Mingguan 7 Hari <-> Kalender Bulanan Inline UI Resize (Figma 401:19 & 540:1847) -->
            <section class="spark-resize flex flex-col gap-1.5">
                <div class="flex items-center justify-between">
                    <span
                        class="text-[11px] font-bold tracking-[0.55px] text-[#687d97] uppercase dark:text-slate-400"
                    >
                        RIWAYAT MINGGU INI
                    </span>
                    <button
                        type="button"
                        class="spark-tekan inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold tracking-[0.66px] text-[#0048cb] uppercase hover:underline dark:text-blue-400"
                        @click="kalenderTerbuka = !kalenderTerbuka"
                    >
                        <span>{{ kalenderTerbuka ? 'TUTUP KALENDER' : 'BULAN INI' }}</span>
                        <img
                            src="/images/figma/pgj-arrow-right.svg"
                            alt=""
                            class="size-4 object-contain transition-transform duration-300"
                            :class="{ 'rotate-90': kalenderTerbuka }"
                        />
                    </button>
                </div>

                <!-- Transisi Inline Expand/Collapse (Mendorong kartu Estimasi Insentif di bawahnya) -->
                <Transition name="spark-lipat" mode="out-in">
                    <div
                        v-if="!kalenderTerbuka"
                        key="strip-mingguan"
                        class="grid grid-cols-7 gap-1.5 py-1 transition-all duration-300"
                    >
                        <div
                            v-for="item in jadwalMingguan"
                            :key="item.iso"
                            class="flex h-[58px] flex-col items-center justify-center gap-0.5 rounded-[12px] transition-all"
                            :class="
                                item.aktif
                                    ? 'scale-105 bg-[#0048cb] text-white shadow-[0px_8px_12px_rgba(0,72,203,0.32)]'
                                    : 'bg-[#f0f3ff]/85 text-[#001b3b] backdrop-blur-md dark:bg-slate-800/80 dark:text-slate-200'
                            "
                        >
                            <span
                                class="text-[10px] font-bold tracking-[0.6px]"
                                :class="item.aktif ? 'text-[#dbe1ff]' : 'text-[#687d97]'"
                            >
                                {{ item.hari }}
                            </span>
                            <span class="text-[14px] leading-tight font-bold">
                                {{ item.tanggal }}
                            </span>
                            <span
                                class="rounded-full"
                                :class="
                                    item.aktif
                                        ? 'size-1.5 bg-[#8ef8b2] shadow-[0px_0px_6px_#8ef8b2]'
                                        : item.status === 'valid'
                                          ? 'size-1 bg-[#006236]'
                                          : 'size-1 bg-[#c3c5d9]'
                                "
                            />
                        </div>
                    </div>

                    <div v-else key="kalender-bulanan-inline" class="pt-1 transition-all duration-300">
                        <KalenderBulanan
                            :riwayat="daftarRiwayat"
                            :tampilkan-tombol-perkecil="false"
                            @perkecil="kalenderTerbuka = false"
                        />
                    </div>
                </Transition>
            </section>

            <!-- 3. Hero Card Estimasi Insentif Hari Ini — Bersih 100% Sesuai Figma (401:114) -->
            <section
                class="spark-pengajar-hero relative overflow-hidden rounded-[26px] border border-white p-6 text-white"
            >
                <!-- Specular Glare Overlays -->
                <div
                    class="pointer-events-none absolute -top-10 -right-10 size-44 rounded-full bg-white/20 blur-[40px]"
                />
                <div
                    class="pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-full bg-[#dbe1ff]/25 blur-[64px]"
                />

                <div class="relative z-10 flex flex-col">
                    <div class="flex items-center justify-between gap-2">
                        <span
                            class="text-[11px] font-bold tracking-[0.55px] text-[#eeefff] uppercase opacity-90"
                        >
                            ESTIMASI INSENTIF HARI INI
                        </span>
                        <span
                            class="rounded-full bg-white/25 px-2.5 py-0.5 text-[11px] font-normal tracking-[0.66px] text-white backdrop-blur-md"
                        >
                            {{
                                sesiPengajar.sudahCheckOut
                                    ? 'Terhitung Sistem'
                                    : sesiPengajar.statusInsentif === 'Berinsentif'
                                      ? 'Menunggu Check-out'
                                      : 'Non-Insentif'
                            }}
                        </span>
                    </div>

                    <p
                        class="mt-2.5 text-[32px] leading-[38px] font-bold drop-shadow-[0px_1px_1px_rgba(0,0,0,0.08)]"
                    >
                        Rp {{ estimasiInsentifHariIni.toLocaleString('id-ID') }}
                    </p>

                    <div class="mt-4 border-t border-white/20 pt-3.5">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex min-w-0 items-center gap-1.5">
                                <img
                                    src="/images/figma/pgj-modul-book.svg"
                                    alt=""
                                    class="size-3.5 shrink-0 brightness-0 invert"
                                />
                                <p class="truncate text-[13px] font-medium text-white">
                                    {{ sekolahAktif?.nama ?? 'SD Labschool Cibubur' }}
                                </p>
                            </div>
                            <span class="shrink-0 text-[10px] font-light text-white/90">
                                {{ labelJamSesiAktif }}
                            </span>
                        </div>
                        <p class="mt-1 text-[11px] leading-[16px] font-light text-white/80">
                            Pilih sekolah dulu untuk mulai check-in dan kunci radius lokasi.
                        </p>
                    </div>
                </div>
            </section>

            <!-- 4. Dua Tombol Besar Bulat (Absensi & Dokumentasi — Figma 401:139) -->
            <section class="grid grid-cols-2 gap-3 pt-1">
                <button
                    type="button"
                    class="spark-hover-kartu spark-tekan flex cursor-pointer flex-col items-center rounded-[24px] bg-white/90 p-4 text-center shadow-[0px_8px_24px_rgba(0,72,203,0.1)] backdrop-blur-xl dark:bg-slate-900/90"
                    @click="bukaHalamanAbsensi"
                >
                    <div
                        class="spark-pengajar-orb-biru flex size-[72px] items-center justify-center rounded-full"
                    >
                        <img
                            src="/images/figma/pgj-absensi-orb.svg"
                            alt=""
                            class="size-7 object-contain"
                        />
                    </div>
                    <p
                        class="mt-3 text-[16px] leading-[22px] font-bold tracking-[-0.16px] text-[#001b3b] dark:text-white"
                    >
                        Absensi
                    </p>
                    <p class="mt-0.5 text-[12px] font-light text-[#687d97] dark:text-slate-400">
                        Presensi Masuk
                    </p>
                </button>

                <button
                    type="button"
                    class="spark-hover-kartu spark-tekan flex cursor-pointer flex-col items-center rounded-[24px] bg-white/90 p-4 text-center shadow-[0px_8px_24px_rgba(252,178,89,0.14)] backdrop-blur-xl dark:bg-slate-900/90"
                    @click="modalKameraTerbuka = true"
                >
                    <div
                        class="spark-pengajar-orb-oranye relative flex size-[72px] items-center justify-center rounded-full"
                    >
                        <img
                            src="/images/figma/pgj-dok-orb.svg"
                            alt=""
                            class="size-7 object-contain"
                        />
                        <span
                            v-if="jumlahSisaDokumentasi > 0"
                            class="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#dc6262] text-[10px] font-bold text-white shadow-xs"
                        >
                            {{ jumlahSisaDokumentasi }}
                        </span>
                    </div>
                    <p
                        class="mt-3 text-[16px] leading-[22px] font-bold tracking-[-0.16px] text-[#001b3b] dark:text-white"
                    >
                        Dokumentasi
                    </p>
                    <p class="mt-0.5 text-[12px] font-light text-[#687d97] dark:text-slate-400">
                        Foto Kegiatan
                    </p>
                </button>
            </section>

            <!-- 5. Banner Status Jarak GPS ke Radius Kantor (Figma 401:182) -->
            <section
                class="flex items-center justify-between gap-3 rounded-[16px] bg-[#dee8ff]/60 p-3.5 backdrop-blur-md dark:bg-slate-800/80"
            >
                <div class="flex items-center gap-3">
                    <div
                        class="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0048cb]/10"
                    >
                        <img
                            src="/images/figma/pgj-gps-pin.svg"
                            alt=""
                            class="size-4 object-contain"
                        />
                    </div>
                    <p class="text-[13px] leading-[17px] text-[#001b3b] dark:text-slate-200">
                        <template v-if="sesiPengajar.jarakKantorMeter !== null">
                            Anda berada dalam jarak
                            <strong class="font-semibold text-[#0048cb] dark:text-blue-400">
                                {{ formatJarakMeter(sesiPengajar.jarakKantorMeter) }}
                            </strong>
                            dari {{ konfigurasiMap.namaKantor }} (radius
                            {{ konfigurasiMap.radiusInsentifMeter }} m).
                            {{
                                sesiPengajar.statusInsentif === 'Berinsentif'
                                    ? 'Presensi berinsentif siap dibuka.'
                                    : 'Presensi tetap dibuka (Non-Insentif).'
                            }}
                        </template>
                        <template v-else-if="pesanGps">
                            {{ pesanGps }}
                        </template>
                        <template v-else>
                            Membaca koordinat Open GPS untuk validasi radius kantor ({{
                                konfigurasiMap.radiusInsentifMeter
                            }}
                            m)...
                        </template>
                    </p>
                </div>

                <button
                    type="button"
                    class="spark-tekan flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/70 text-[#0048cb] hover:bg-white dark:bg-slate-700 dark:text-blue-300"
                    title="Segarkan lokasi GPS"
                    @click="bacaOpenGps(true)"
                >
                    <RefreshCw class="size-4" :class="{ 'animate-spin': sedangMembacaGps }" />
                </button>
            </section>

            <!-- 6. Grid 4 Kartu Ringkasan Hari Ini (Figma 401:188) -->
            <section class="flex flex-col gap-2.5">
                <div class="flex items-center justify-between">
                    <span
                        class="text-[11px] font-bold tracking-[0.55px] text-[#687d97] uppercase dark:text-slate-400"
                    >
                        RINGKASAN HARI INI
                    </span>
                    <button
                        type="button"
                        class="spark-tekan inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold tracking-[0.66px] text-[#0048cb] hover:underline dark:text-blue-400"
                        @click="navigasiKe('/pengajar/riwayat')"
                    >
                        <span>Semua Metrik</span>
                        <img
                            src="/images/figma/pgj-arrow-up-circle.svg"
                            alt=""
                            class="size-4 object-contain"
                        />
                    </button>
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <!-- Card 1: Status Hari Ini -->
                    <button
                        type="button"
                        class="spark-hover-kartu flex h-[112px] cursor-pointer flex-col justify-between rounded-[18px] bg-white/85 p-4 text-left shadow-[0px_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md dark:bg-slate-900"
                        @click="bukaHalamanAbsensi"
                    >
                        <div class="flex w-full items-center justify-between">
                            <span class="text-[10px] font-light text-[#687d97]">
                                Status Hari Ini
                            </span>
                            <img
                                src="/images/figma/pgj-arrow-right-circle.svg"
                                alt=""
                                class="size-4"
                            />
                        </div>
                        <div>
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
                                :class="
                                    sesiPengajar.sudahCheckIn
                                        ? 'bg-[#8ef8b2] text-[#00210e]'
                                        : 'bg-[#ffddba] text-[#2b1700]'
                                "
                            >
                                <span
                                    class="size-1.5 rounded-full"
                                    :class="
                                        sesiPengajar.sudahCheckIn ? 'bg-[#006236]' : 'bg-[#875200]'
                                    "
                                />
                                {{ sesiPengajar.sudahCheckIn ? 'CHECK-IN AKTIF' : 'BELUM CHECK-IN' }}
                            </span>
                            <p class="mt-1 truncate text-[13px] font-semibold text-[#001b3b] dark:text-white">
                                {{
                                    sesiPengajar.sudahCheckOut
                                        ? 'Sesi Selesai'
                                        : sesiPengajar.sudahCheckIn
                                          ? 'Sedang Mengajar'
                                          : 'Menunggu Jam Masuk'
                                }}
                            </p>
                        </div>
                    </button>

                    <!-- Card 2: Jam Masuk -->
                    <div
                        class="flex h-[112px] flex-col justify-between rounded-[18px] bg-white/85 p-4 shadow-[0px_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md dark:bg-slate-900"
                    >
                        <div class="flex w-full items-center justify-between">
                            <span class="text-[10px] font-light text-[#687d97]">Jam Masuk</span>
                        </div>
                        <div>
                            <p class="text-[18px] leading-[22px] font-bold text-[#001b3b] dark:text-white">
                                {{ sesiPengajar.jamMasuk ? `${sesiPengajar.jamMasuk} WIB` : 'Belum Check-in' }}
                            </p>
                            <p class="mt-0.5 text-[10px] font-light text-[#687d97]">
                                {{
                                    sesiPengajar.jamMasuk
                                        ? 'Tercatat via Live Camera'
                                        : 'Target Check-in Tepat'
                                }}
                            </p>
                        </div>
                    </div>

                    <!-- Card 3: Kehadiran Murid -->
                    <button
                        type="button"
                        class="spark-hover-kartu flex h-[112px] cursor-pointer flex-col justify-between rounded-[18px] bg-white/85 p-4 text-left shadow-[0px_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md dark:bg-slate-900"
                        @click="navigasiKe('/pengajar/murid')"
                    >
                        <div class="flex w-full items-center justify-between">
                            <span class="text-[10px] font-light text-[#687d97]">
                                Kehadiran Murid
                            </span>
                            <img
                                src="/images/figma/pgj-arrow-right-circle.svg"
                                alt=""
                                class="size-4"
                            />
                        </div>
                        <div>
                            <p class="text-[18px] leading-[22px] font-bold text-[#0048cb] dark:text-blue-400">
                                {{ jumlahMuridDinilai }} / {{ jumlahMuridSekolahAktif }} Murid
                            </p>
                            <p class="mt-0.5 text-[10px] font-light text-[#687d97]">
                                Siap dinilai setelah sesi
                            </p>
                        </div>
                    </button>

                    <!-- Card 4: Pendapatan Bulan Ini -->
                    <button
                        type="button"
                        class="spark-hover-kartu flex h-[112px] cursor-pointer flex-col justify-between rounded-[18px] bg-white/85 p-4 text-left shadow-[0px_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md dark:bg-slate-900"
                        @click="navigasiKe('/pengajar/riwayat')"
                    >
                        <div class="flex w-full items-center justify-between">
                            <span class="text-[10px] font-light text-[#687d97]">
                                Pendapatan Bulan Ini
                            </span>
                        </div>
                        <div>
                            <p class="text-[18px] leading-[22px] font-bold text-[#001b3b] dark:text-white">
                                Rp {{ totalPendapatanBulanIni.toLocaleString('id-ID') }}
                            </p>
                            <p class="mt-0.5 text-[11px] font-medium text-[#006236] dark:text-emerald-400">
                                Terhitung sistem
                            </p>
                        </div>
                    </button>
                </div>
            </section>

            <!-- 7. Kartu Modul Hari Ini (Figma 401:255) -->
            <button
                type="button"
                class="spark-hover-kartu spark-tekan flex w-full cursor-pointer items-center justify-between gap-3 rounded-[24px] bg-white/90 p-4 text-left shadow-[0px_4px_8px_rgba(0,0,0,0.1)] backdrop-blur-md dark:bg-slate-900"
                @click="bukaHalamanAbsensi"
            >
                <div class="flex min-w-0 items-center gap-3">
                    <div
                        class="flex size-[48px] shrink-0 items-center justify-center rounded-[16px] bg-[#dee8ff] dark:bg-slate-800"
                    >
                        <img
                            src="/images/figma/pgj-modul-book.svg"
                            alt=""
                            class="size-6 object-contain"
                        />
                    </div>
                    <div class="min-w-0">
                        <p class="text-[10px] font-bold tracking-[0.5px] text-[#0048cb] uppercase dark:text-blue-400">
                            MODUL HARI INI
                        </p>
                        <p class="truncate text-[14px] leading-[20px] font-bold text-[#001b3b] dark:text-white">
                            {{ sekolahAktif?.materiAjar ?? 'Coding Scratch & AI Robotics' }}
                        </p>
                        <p class="truncate text-[10px] font-light text-[#687d97] dark:text-slate-400">
                            {{ sekolahAktif?.modulAktif ?? 'Modul 4: Conditional Logic & Motor Sensors' }}
                        </p>
                    </div>
                </div>
                <img
                    src="/images/figma/pgj-arrow-right-circle.svg"
                    alt=""
                    class="size-6 shrink-0 opacity-75"
                />
            </button>
        </div>

        <!-- Modal Kamera Dokumentasi (Mendukung Live Camera & Pilih File khusus Dokumentasi) -->
        <KameraLiveModal
            :terbuka="modalKameraTerbuka"
            judul="Dokumentasi Kegiatan"
            deskripsi="Ambil foto langsung atau pilih gambar dokumentasi kegiatan dari perangkat."
            facing-mode-awal="environment"
            :izinkan-upload-file="true"
            @tutup="modalKameraTerbuka = false"
            @foto-tersimpan="simpanFotoDokumentasiCepat"
        />
    </LayoutPengajar>
</template>
