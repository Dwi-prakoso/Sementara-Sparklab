<script setup lang="ts">
import { Expand, LocateFixed, Minimize2, Search, X } from '@lucide/vue';
import { computed, ref, watch } from 'vue';
import type { CatatanAbsensiPengajar } from '@/types/absensi';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';

const props = withDefaults(
    defineProps<{
        daftarAbsensi: CatatanAbsensiPengajar[];
        konfigurasiMap: KonfigurasiMap;
        diperbesar?: boolean;
        fokusAbsensiId?: string | null;
        tampilkanTombolResize?: boolean;
        tampilkanTombolPopup?: boolean;
    }>(),
    {
        diperbesar: false,
        fokusAbsensiId: null,
        tampilkanTombolResize: true,
        tampilkanTombolPopup: true,
    },
);

const emit = defineEmits<{
    togglePerbesar: [];
}>();

const kataKunci = ref('');
const absensiTerpilihId = ref<string | null>(props.fokusAbsensiId ?? null);
const pinPernahDiklik = ref(Boolean(props.fokusAbsensiId));
const popupTerbuka = ref(false);

watch(
    () => props.fokusAbsensiId,
    (baru) => {
        if (baru) absensiTerpilihId.value = baru;
    },
);

const daftarTerfilter = computed(() => {
    const q = kataKunci.value.trim().toLowerCase();
    if (!q) return props.daftarAbsensi;
    return props.daftarAbsensi.filter(
        (item) =>
            item.namaPengajar.toLowerCase().includes(q) ||
            item.namaSekolah.toLowerCase().includes(q) ||
            item.kodePegawai.toLowerCase().includes(q) ||
            (item.koordinat.labelAlamat ?? '').toLowerCase().includes(q),
    );
});

watch(daftarTerfilter, (list) => {
    if (list.length > 0 && !list.some((a) => a.id === absensiTerpilihId.value)) {
        absensiTerpilihId.value = list[0].id;
    }
});

const absensiAktif = computed(() => {
    if (absensiTerpilihId.value) {
        const cocok = daftarTerfilter.value.find((a) => a.id === absensiTerpilihId.value);
        if (cocok) return cocok;
    }
    return daftarTerfilter.value[0] ?? null;
});

function posisiMarker(item: CatatanAbsensiPengajar, indeks: number): { left: string; top: string } {
    // Distribusi koordinat yang lega agar pin & label tidak saling menimpa
    const total = Math.max(1, daftarTerfilter.value.length);
    const sudut = ((indeks * 360) / total - 35) * (Math.PI / 180);
    const jarakRadialX = item.statusGps === 'Dalam Radius' ? 14 : 30;
    const jarakRadialY = item.statusGps === 'Dalam Radius' ? 16 : 28;

    const x = Math.max(12, Math.min(88, 50 + Math.cos(sudut) * jarakRadialX));
    const y = Math.max(18, Math.min(78, 50 + Math.sin(sudut) * jarakRadialY));

    return {
        left: `${x.toFixed(1)}%`,
        top: `${y.toFixed(1)}%`,
    };
}

function pilihPin(id: string): void {
    absensiTerpilihId.value = id;
    pinPernahDiklik.value = true;
}

function labelStatusPin(item: CatatanAbsensiPengajar): string {
    return item.statusGps === 'Dalam Radius'
        ? 'Dalam Radius Kantor'
        : `Mengajar · ${item.namaSekolah}`;
}
</script>

<template>
    <section
        class="spark-gradasi-biru spark-resize spark-hover-kartu spark-card-shadow flex h-full min-w-0 flex-col justify-between gap-3 rounded-[24px] p-4"
        :class="{ 'cursor-pointer': tampilkanTombolResize }"
        @click="tampilkanTombolResize && emit('togglePerbesar')"
    >
        <!-- Header Peta -->
        <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-2.5">
                <div
                    class="flex size-[38px] shrink-0 items-center justify-center rounded-[18px] bg-white shadow-xs"
                >
                    <img
                        src="/images/figma/ikon-lokasi-pengajar.svg"
                        alt=""
                        class="size-6 object-contain"
                    />
                </div>
                <div class="flex items-center gap-2">
                    <h3 class="text-base leading-tight font-semibold tracking-[-0.2px] text-[#e9e3ff] sm:text-lg">
                        Lokasi Pengajar
                    </h3>
                    <span
                        v-if="diperbesar"
                        class="hidden h-[26px] items-center rounded-[13px] bg-[#dde1e9] px-3 text-[12px] font-semibold text-black sm:inline-flex"
                    >
                        Lokasi Check-in/Check-out
                    </span>
                </div>
            </div>

            <!-- Kontrol Header (Mode Diperbesar & Tombol Popup Layar Penuh) -->
            <div class="flex flex-1 flex-wrap items-center justify-end gap-2">
                <!-- Search Pengajar / Sekolah (Aktif saat expanded) -->
                <div
                    v-if="diperbesar"
                    class="flex h-[40px] w-full items-center gap-2 rounded-[22px] bg-white px-4 shadow-xs sm:w-72 md:w-80"
                    @click.stop
                >
                    <Search class="size-4 shrink-0 text-[#1b2559]/60" />
                    <input
                        v-model="kataKunci"
                        type="text"
                        placeholder="cari pengajar/sekolah"
                        class="w-full bg-transparent text-[14px] font-semibold text-[#1b2559] outline-none placeholder:text-[#1b2559]/55"
                    />
                    <button
                        v-if="kataKunci"
                        type="button"
                        class="cursor-pointer text-[#687d97] hover:text-[#1b2559]"
                        aria-label="Hapus pencarian"
                        @click="kataKunci = ''"
                    >
                        <X class="size-3.5" />
                    </button>
                </div>

                <!-- Tombol Popup Layar Penuh (Hanya saat mode ringkas agar tidak dobel dengan Perkecil) -->
                <button
                    v-if="tampilkanTombolPopup && !diperbesar"
                    type="button"
                    class="spark-tekan flex size-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1b2559] shadow-xs transition-colors hover:bg-white"
                    title="Buka peta layar penuh"
                    aria-label="Buka peta layar penuh"
                    @click.stop="popupTerbuka = true"
                >
                    <Expand class="size-4" />
                </button>

                <!-- Tombol Perkecil (Mode Diperbesar) -->
                <button
                    v-if="diperbesar && tampilkanTombolResize"
                    type="button"
                    class="spark-tekan inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[20px] bg-[#111827] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-[#111827] dark:hover:bg-slate-200"
                    @click.stop="emit('togglePerbesar')"
                >
                    <Minimize2 class="size-3.5" />
                    <span>Perkecil peta</span>
                </button>
            </div>
        </div>

        <!-- Badge Realtime (Mode Ringkas) -->
        <div v-if="!diperbesar" class="flex items-center">
            <span
                class="inline-flex h-[26px] items-center rounded-[13px] bg-[#dde1e9] px-3 text-[12px] font-semibold text-black"
            >
                Lokasi Check-in/Check-out
            </span>
        </div>

        <!-- Viewport Peta Interaktif -->
        <div
            class="spark-resize relative w-full overflow-hidden rounded-[18px] border border-white/40 bg-[#e8f0fe] dark:bg-slate-900"
            :class="diperbesar ? 'h-[300px] sm:h-[340px]' : 'h-[176px]'"
        >
            <svg
                class="pointer-events-none absolute inset-0 size-full opacity-80 dark:opacity-35"
                viewBox="0 0 800 450"
                preserveAspectRatio="xMidYMid slice"
            >
                <rect width="800" height="450" fill="#eef4ff" />
                <path
                    d="M0 120 Q 220 90, 420 180 T 800 140"
                    fill="none"
                    stroke="#cbd5e1"
                    stroke-width="14"
                />
                <path
                    d="M150 0 Q 210 210, 120 450"
                    fill="none"
                    stroke="#cbd5e1"
                    stroke-width="10"
                />
                <path
                    d="M460 0 Q 410 240, 560 450"
                    fill="none"
                    stroke="#bfdbfe"
                    stroke-width="16"
                />
                <path
                    d="M0 320 Q 340 280, 800 350"
                    fill="none"
                    stroke="#e2e8f0"
                    stroke-width="12"
                />
                <rect x="60" y="45" width="110" height="60" rx="12" fill="#dcfce7" />
                <rect x="590" y="210" width="140" height="80" rx="14" fill="#dcfce7" />
            </svg>

            <!-- Lingkaran Radius Kantor Pusat -->
            <div
                class="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            >
                <div
                    class="flex size-28 items-center justify-center rounded-full border-2 border-dashed border-[#075eff]/60 bg-[#075eff]/10"
                >
                    <div
                        class="flex size-7 items-center justify-center rounded-full bg-[#075eff] text-white shadow-md"
                    >
                        <LocateFixed class="size-4" />
                    </div>
                </div>
                <span
                    v-if="diperbesar"
                    class="mt-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#1b2559] shadow-xs"
                >
                    Kantor · Radius {{ konfigurasiMap.radiusInsentifMeter }} m
                </span>
            </div>

            <!-- Marker Pin Pengajar + Label Keterangan -->
            <button
                v-for="(item, indeks) in daftarTerfilter"
                :key="item.id"
                type="button"
                class="spark-tekan group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:z-20 hover:scale-105"
                :class="absensiAktif?.id === item.id ? 'z-20' : 'z-10'"
                :style="posisiMarker(item, indeks)"
                @click.stop="pilihPin(item.id)"
            >
                <div class="flex flex-col items-center gap-1">
                    <!-- Badge Label Keterangan pada Pin (Di HP kecil 360px hanya pin aktif yang menampilkan label agar tidak menumpuk) -->
                    <span
                        v-if="diperbesar || absensiAktif?.id === item.id"
                        class="max-w-[165px] truncate rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm transition-all"
                        :class="[
                            item.statusGps === 'Dalam Radius'
                                ? 'bg-[#039202] text-white'
                                : 'bg-[#1b2559] text-white',
                            absensiAktif?.id === item.id ? 'inline-flex' : 'hidden sm:inline-flex',
                        ]"
                    >
                        {{ item.namaPengajar.split(' ')[0] }} ·
                        {{ item.statusGps === 'Dalam Radius' ? 'Radius Kantor' : item.namaSekolah }}
                    </span>

                    <div
                        class="flex size-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-md"
                        :class="[
                            item.statusGps === 'Dalam Radius' ? 'bg-[#039202]' : 'bg-[#d30d0d]',
                            absensiAktif?.id === item.id ? 'ring-4 ring-[#075eff]/45' : '',
                        ]"
                    >
                        {{ item.namaPengajar.slice(0, 2).toUpperCase() }}
                    </div>
                </div>
            </button>

            <!-- Empty Search Overlay -->
            <div
                v-if="daftarTerfilter.length === 0"
                class="absolute inset-0 z-20 flex items-center justify-center bg-white/75 backdrop-blur-xs"
            >
                <p class="rounded-full bg-[#1b2559] px-4 py-2 text-xs font-semibold text-white">
                    Tidak ada pengajar atau sekolah yang cocok dengan "{{ kataKunci }}".
                </p>
            </div>

            <!-- Info Bubble Lokasi Terpilih (Di peta kecil hanya tampil setelah pin diklik agar tidak menutupi peta) -->
            <div
                v-if="absensiAktif && (diperbesar || pinPernahDiklik)"
                class="absolute right-2.5 bottom-2.5 left-2.5 z-20 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#0f0f14]/90 px-3 py-2 text-white backdrop-blur-md sm:right-auto sm:max-w-md"
                @click.stop
            >
                <div class="min-w-0">
                    <p class="truncate text-[11px] font-bold">
                        {{ absensiAktif.namaPengajar }} ({{ absensiAktif.kodePegawai }})
                    </p>
                    <p class="truncate text-[10px] text-slate-300">
                        {{ labelStatusPin(absensiAktif) }} · {{ absensiAktif.jarakKantorMeter }} m
                    </p>
                </div>
                <span
                    class="rounded-full px-2 py-0.5 text-[10px] font-bold"
                    :class="
                        absensiAktif.statusGps === 'Dalam Radius'
                            ? 'bg-emerald-500/25 text-emerald-300'
                            : 'bg-rose-500/25 text-rose-300'
                    "
                >
                    {{ absensiAktif.statusGps }}
                </span>
            </div>
        </div>

        <!-- Tombol Lihat di Bawah (Mode Ringkas — @click.stop mencegah double-toggle dengan kartu) -->
        <button
            v-if="!diperbesar && tampilkanTombolResize"
            type="button"
            class="spark-tekan h-[34px] w-full cursor-pointer rounded-[20px] bg-[#111827] text-center text-[15px] font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-[#111827] dark:hover:bg-slate-200"
            @click.stop="emit('togglePerbesar')"
        >
            Lihat
        </button>

        <!-- Legenda Ringkas (Mode Diperbesar) -->
        <div
            v-else-if="diperbesar"
            class="flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold text-[#1b2559]"
        >
            <span>
                Menampilkan {{ daftarTerfilter.length }} pengajar · Klik pin untuk detail lokasi.
            </span>
            <div class="flex items-center gap-3 text-xs">
                <span class="inline-flex items-center gap-1.5">
                    <span class="size-2.5 rounded-full bg-[#039202]" />
                    Dalam Radius Kantor
                </span>
                <span class="inline-flex items-center gap-1.5">
                    <span class="size-2.5 rounded-full bg-[#d30d0d]" />
                    Mengajar di Sekolah
                </span>
            </div>
        </div>
    </section>

    <!-- Popup Modal Layar Penuh Peta Lokasi Pengajar -->
    <Teleport to="body">
        <Transition name="spark-lipat">
            <div
                v-if="popupTerbuka"
                class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-label="Peta Lokasi Pengajar Layar Penuh"
                @click.self="popupTerbuka = false"
            >
                <div
                    class="spark-gradasi-biru flex max-h-[92vh] w-full max-w-6xl flex-col gap-4 overflow-hidden rounded-[28px] p-5 shadow-2xl"
                >
                    <!-- Header Popup -->
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-2.5">
                            <div
                                class="flex size-10 items-center justify-center rounded-[14px] bg-white shadow-xs"
                            >
                                <img
                                    src="/images/figma/ikon-lokasi-pengajar.svg"
                                    alt=""
                                    class="size-6 object-contain"
                                />
                            </div>
                            <div>
                                <h3 class="text-xl font-semibold text-white">
                                    Peta Lokasi Pengajar (Layar Penuh)
                                </h3>
                                <p class="text-xs text-[#e9e3ff]">
                                    {{ konfigurasiMap.namaKantor }} · Radius
                                    {{ konfigurasiMap.radiusInsentifMeter }} m
                                </p>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            <div
                                class="flex h-[40px] w-64 items-center gap-2 rounded-full bg-white px-4 shadow-xs sm:w-80"
                            >
                                <Search class="size-4 text-[#1b2559]/60" />
                                <input
                                    v-model="kataKunci"
                                    type="text"
                                    placeholder="cari pengajar/sekolah"
                                    class="w-full bg-transparent text-sm font-semibold text-[#1b2559] outline-none placeholder:text-[#1b2559]/55"
                                />
                            </div>
                            <button
                                type="button"
                                class="spark-tekan inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#001200] px-5 text-sm font-semibold text-white hover:bg-slate-900"
                                @click="popupTerbuka = false"
                            >
                                <X class="size-4" />
                                <span>Tutup</span>
                            </button>
                        </div>
                    </div>

                    <!-- Viewport Peta Besar -->
                    <div
                        class="relative h-[58vh] min-h-[360px] w-full overflow-hidden rounded-[22px] border border-white/40 bg-[#e8f0fe] dark:bg-slate-900"
                    >
                        <svg
                            class="pointer-events-none absolute inset-0 size-full opacity-80 dark:opacity-35"
                            viewBox="0 0 800 450"
                            preserveAspectRatio="xMidYMid slice"
                        >
                            <rect width="800" height="450" fill="#eef4ff" />
                            <path
                                d="M0 120 Q 220 90, 420 180 T 800 140"
                                fill="none"
                                stroke="#cbd5e1"
                                stroke-width="14"
                            />
                            <path
                                d="M150 0 Q 210 210, 120 450"
                                fill="none"
                                stroke="#cbd5e1"
                                stroke-width="10"
                            />
                            <path
                                d="M460 0 Q 410 240, 560 450"
                                fill="none"
                                stroke="#bfdbfe"
                                stroke-width="16"
                            />
                            <path
                                d="M0 320 Q 340 280, 800 350"
                                fill="none"
                                stroke="#e2e8f0"
                                stroke-width="12"
                            />
                            <rect x="60" y="45" width="110" height="60" rx="12" fill="#dcfce7" />
                            <rect x="590" y="210" width="140" height="80" rx="14" fill="#dcfce7" />
                        </svg>

                        <div
                            class="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                        >
                            <div
                                class="flex size-44 items-center justify-center rounded-full border-2 border-dashed border-[#075eff]/60 bg-[#075eff]/10"
                            >
                                <div
                                    class="flex size-9 items-center justify-center rounded-full bg-[#075eff] text-white shadow-md"
                                >
                                    <LocateFixed class="size-5" />
                                </div>
                            </div>
                            <span
                                class="mt-1 rounded-full bg-white/95 px-3 py-0.5 text-xs font-bold text-[#1b2559] shadow-xs"
                            >
                                Kantor · Radius {{ konfigurasiMap.radiusInsentifMeter }} m
                            </span>
                        </div>

                        <button
                            v-for="(item, indeks) in daftarTerfilter"
                            :key="`popup-${item.id}`"
                            type="button"
                            class="spark-tekan absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:z-20 hover:scale-105"
                            :class="absensiAktif?.id === item.id ? 'z-20' : 'z-10'"
                            :style="posisiMarker(item, indeks)"
                            @click.stop="pilihPin(item.id)"
                        >
                            <div class="flex flex-col items-center gap-1">
                                <span
                                    class="max-w-[210px] truncate rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm"
                                    :class="
                                        item.statusGps === 'Dalam Radius'
                                            ? 'bg-[#039202] text-white'
                                            : 'bg-[#1b2559] text-white'
                                    "
                                >
                                    {{ item.namaPengajar }} ·
                                    {{
                                        item.statusGps === 'Dalam Radius'
                                            ? 'Radius Kantor'
                                            : item.namaSekolah
                                    }}
                                </span>
                                <div
                                    class="flex size-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-md"
                                    :class="[
                                        item.statusGps === 'Dalam Radius'
                                            ? 'bg-[#039202]'
                                            : 'bg-[#d30d0d]',
                                        absensiAktif?.id === item.id
                                            ? 'ring-4 ring-[#075eff]/45'
                                            : '',
                                    ]"
                                >
                                    {{ item.namaPengajar.slice(0, 2).toUpperCase() }}
                                </div>
                            </div>
                        </button>

                        <div
                            v-if="absensiAktif"
                            class="absolute right-4 bottom-4 left-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#0f0f14]/90 px-4 py-3 text-white backdrop-blur-md sm:right-auto sm:max-w-lg"
                        >
                            <div>
                                <p class="text-sm font-bold">
                                    {{ absensiAktif.namaPengajar }} ({{ absensiAktif.kodePegawai }})
                                </p>
                                <p class="text-xs text-slate-300">
                                    {{ labelStatusPin(absensiAktif) }} · Jarak
                                    {{ absensiAktif.jarakKantorMeter }} m dari kantor
                                </p>
                            </div>
                            <span
                                class="rounded-full px-3 py-1 text-xs font-bold"
                                :class="
                                    absensiAktif.statusGps === 'Dalam Radius'
                                        ? 'bg-emerald-500/25 text-emerald-300'
                                        : 'bg-rose-500/25 text-rose-300'
                                "
                            >
                                {{ absensiAktif.statusGps }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
