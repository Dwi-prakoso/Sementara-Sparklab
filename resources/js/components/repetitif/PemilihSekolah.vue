<script setup lang="ts">
import {
    Bike,
    Building2,
    Bus,
    Car,
    ChevronDown,
    Plus,
    School,
    Search,
    X,
} from '@lucide/vue';
import { computed, ref } from 'vue';
import type { JenisKegiatanAbsensi } from '@/types/absensi';
import type { ModaTransportasi, Sekolah } from '@/types/pengajar';

const props = withDefaults(
    defineProps<{
        daftarSekolah: Sekolah[];
        jenisKegiatan?: JenisKegiatanAbsensi;
        sekolahUtamaId: string;
        sekolahKeduaId: string | null;
        modaTransportasi: ModaTransportasi;
        padaLatarBiru?: boolean;
    }>(),
    {
        jenisKegiatan: 'school_visit',
        padaLatarBiru: false,
    },
);

const emit = defineEmits<{
    'update:jenisKegiatan': [jenis: JenisKegiatanAbsensi];
    'update:sekolahUtamaId': [id: string];
    'update:sekolahKeduaId': [id: string | null];
    'update:modaTransportasi': [moda: ModaTransportasi];
}>();

const dropdownTerbuka = ref(false);
const kataKunciSekolah = ref('');
const tampilSekolahKedua = ref(Boolean(props.sekolahKeduaId));

const sekolahUtamaAktif = computed(
    () =>
        props.daftarSekolah.find((s) => s.id === props.sekolahUtamaId) ??
        props.daftarSekolah[0],
);

const sekolahTerfilter = computed(() => {
    const q = kataKunciSekolah.value.trim().toLowerCase();
    if (!q) return props.daftarSekolah;
    return props.daftarSekolah.filter(
        (s) =>
            s.nama.toLowerCase().includes(q) ||
            s.alamat.toLowerCase().includes(q),
    );
});

const opsiSekolahKedua = computed(() =>
    props.daftarSekolah.filter((s) => s.id !== props.sekolahUtamaId),
);

function pilihSekolahUtama(id: string): void {
    emit('update:sekolahUtamaId', id);
    if (props.sekolahKeduaId === id) {
        emit('update:sekolahKeduaId', null);
    }
    dropdownTerbuka.value = false;
    kataKunciSekolah.value = '';
}

function aktifkanSekolahKedua(): void {
    tampilSekolahKedua.value = true;
    const kandidat = opsiSekolahKedua.value[0];
    if (kandidat && !props.sekolahKeduaId) {
        emit('update:sekolahKeduaId', kandidat.id);
    }
}

function hapusSekolahKedua(): void {
    tampilSekolahKedua.value = false;
    emit('update:sekolahKeduaId', null);
}

const opsiTransportasi: { nilai: ModaTransportasi; label: string; ikon: typeof Bike }[] = [
    { nilai: 'Motor', label: 'Motor', ikon: Bike },
    { nilai: 'Publik', label: 'Publik', ikon: Bus },
    { nilai: 'Mobil', label: 'Mobil', ikon: Car },
];
</script>

<template>
    <div class="flex flex-col gap-4">
        <!-- Pemilih Jenis Kegiatan (Card-Toggle Nyaman & Lega — Tidak Tipis/Kecil) -->
        <div class="flex flex-col gap-2">
            <label
                class="text-[11px] font-bold tracking-[0.55px] uppercase"
                :class="padaLatarBiru ? 'text-white' : 'text-[#687d97] dark:text-slate-400'"
            >
                Jenis Kegiatan Hari Ini
            </label>
            <div class="grid grid-cols-2 gap-2.5">
                <button
                    type="button"
                    class="spark-tekan flex min-h-[72px] cursor-pointer flex-col items-start justify-center gap-1 rounded-[16px] p-3.5 text-left transition-all"
                    :class="
                        jenisKegiatan === 'school_visit'
                            ? 'bg-white text-[#001b3b] ring-2 ring-white shadow-md dark:bg-slate-900 dark:text-white'
                            : 'bg-white/20 text-white hover:bg-white/30'
                    "
                    @click="emit('update:jenisKegiatan', 'school_visit')"
                >
                    <div class="flex items-center gap-2">
                        <span
                            class="flex size-7 items-center justify-center rounded-lg"
                            :class="
                                jenisKegiatan === 'school_visit'
                                    ? 'bg-[#e8f0ff] text-[#0048cb]'
                                    : 'bg-white/20 text-white'
                            "
                        >
                            <School class="size-4" />
                        </span>
                        <span class="text-xs font-bold sm:text-sm">Mengajar Sekolah</span>
                    </div>
                    <p
                        class="text-[11px] leading-snug"
                        :class="
                            jenisKegiatan === 'school_visit'
                                ? 'text-[#687d97] dark:text-slate-400'
                                : 'text-white/80'
                        "
                    >
                        Pilih sekolah &amp; nilai murid
                    </p>
                </button>

                <button
                    type="button"
                    class="spark-tekan flex min-h-[72px] cursor-pointer flex-col items-start justify-center gap-1 rounded-[16px] p-3.5 text-left transition-all"
                    :class="
                        jenisKegiatan === 'office_only'
                            ? 'bg-white text-[#001b3b] ring-2 ring-white shadow-md dark:bg-slate-900 dark:text-white'
                            : 'bg-white/20 text-white hover:bg-white/30'
                    "
                    @click="emit('update:jenisKegiatan', 'office_only')"
                >
                    <div class="flex items-center gap-2">
                        <span
                            class="flex size-7 items-center justify-center rounded-lg"
                            :class="
                                jenisKegiatan === 'office_only'
                                    ? 'bg-[#e8f0ff] text-[#0048cb]'
                                    : 'bg-white/20 text-white'
                            "
                        >
                            <Building2 class="size-4" />
                        </span>
                        <span class="text-xs font-bold sm:text-sm">Di Kantor Saja</span>
                    </div>
                    <p
                        class="text-[11px] leading-snug"
                        :class="
                            jenisKegiatan === 'office_only'
                                ? 'text-[#687d97] dark:text-slate-400'
                                : 'text-white/80'
                        "
                    >
                        Check-out langsung di kantor
                    </p>
                </button>
            </div>
        </div>

        <!-- Info Ringkas Mode Kantor (Sembunyikan Pilihan Sekolah) -->
        <div
            v-if="jenisKegiatan === 'office_only'"
            class="flex items-start gap-3 rounded-[16px] bg-white/95 p-3.5 text-[#001b3b] shadow-xs dark:bg-slate-900 dark:text-slate-100"
        >
            <div
                class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-400"
            >
                <Building2 class="size-4" />
            </div>
            <div class="min-w-0">
                <p class="text-xs font-bold">Mode Di Kantor Saja (Office Only)</p>
                <p class="mt-0.5 text-[11px] leading-relaxed text-[#687d97] dark:text-slate-400">
                    Pilihan sekolah &amp; 2 foto kegiatan sekolah tidak diwajibkan. Setelah Check-in,
                    Anda dapat langsung melakukan Check-out kantor tanpa menilai murid.
                </p>
            </div>
        </div>

        <!-- Searchable Dropdown Sekolah Utama (Hanya untuk Mengajar ke Sekolah) -->
        <div v-else class="flex flex-col gap-2">
            <label
                class="text-[11px] font-bold tracking-[0.55px] uppercase"
                :class="padaLatarBiru ? 'text-white' : 'text-[#687d97] dark:text-slate-400'"
            >
                Sekolah Penugasan (Maks. 2 Sekolah)
            </label>

            <div class="relative">
                <button
                    type="button"
                    class="spark-tekan flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-[14px] bg-[#f0f3ff] px-4 py-3 text-left text-sm font-semibold text-[#001b3b] transition-colors hover:bg-[#e5ecff] dark:bg-slate-800 dark:text-white"
                    @click="dropdownTerbuka = !dropdownTerbuka"
                >
                    <span class="truncate">{{ sekolahUtamaAktif?.nama ?? 'Pilih Sekolah' }}</span>
                    <ChevronDown
                        class="size-4 shrink-0 text-[#0048cb] transition-transform duration-200 dark:text-blue-400"
                        :class="{ 'rotate-180': dropdownTerbuka }"
                    />
                </button>

                <Transition name="spark-lipat">
                    <div
                        v-if="dropdownTerbuka"
                        class="mt-1.5 overflow-hidden rounded-[14px] border border-[#0048cb]/15 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900"
                    >
                        <div class="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5 dark:border-slate-800">
                            <Search class="size-4 text-[#687d97]" />
                            <input
                                v-model="kataKunciSekolah"
                                type="text"
                                placeholder="Ketik Nama Sekolah..."
                                class="w-full bg-transparent text-xs text-[#001b3b] outline-none placeholder:text-[#687d97] dark:text-white"
                            />
                        </div>
                        <div class="max-h-44 overflow-y-auto">
                            <button
                                v-for="sek in sekolahTerfilter"
                                :key="sek.id"
                                type="button"
                                class="flex w-full cursor-pointer flex-col px-3.5 py-2.5 text-left transition-colors hover:bg-[#f0f3ff] dark:hover:bg-slate-800"
                                :class="{
                                    'bg-[#f0f3ff] font-semibold text-[#0048cb] dark:bg-slate-800 dark:text-blue-400':
                                        sek.id === sekolahUtamaId,
                                }"
                                @click="pilihSekolahUtama(sek.id)"
                            >
                                <span class="text-xs font-semibold">{{ sek.nama }}</span>
                                <span class="text-[10px] text-[#687d97] dark:text-slate-400">
                                    {{ sek.alamat }}
                                </span>
                            </button>
                            <p
                                v-if="sekolahTerfilter.length === 0"
                                class="px-3.5 py-3 text-center text-xs text-[#687d97]"
                            >
                                Sekolah tidak ditemukan.
                            </p>
                        </div>
                    </div>
                </Transition>
            </div>

            <!-- Tombol Tambah Sekolah Kedua (Opsional — Tinggi Nyaman) -->
            <button
                v-if="!tampilSekolahKedua"
                type="button"
                class="spark-tekan flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#060606] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600"
                @click="aktifkanSekolahKedua"
            >
                <Plus class="size-4" />
                <span>Tambah Sekolah Kedua (Opsional)</span>
            </button>

            <!-- Pemilih Sekolah Kedua -->
            <Transition name="spark-lipat">
                <div
                    v-if="tampilSekolahKedua"
                    class="flex items-center gap-2 rounded-[14px] border border-[#0048cb]/20 bg-[#f0f3ff]/85 p-2.5 dark:border-slate-700 dark:bg-slate-800/80"
                >
                    <select
                        :value="sekolahKeduaId ?? ''"
                        class="h-10 w-full rounded-xl bg-white px-3 text-xs font-semibold text-[#001b3b] outline-none dark:bg-slate-900 dark:text-white"
                        @change="
                            emit(
                                'update:sekolahKeduaId',
                                ($event.target as HTMLSelectElement).value || null,
                            )
                        "
                    >
                        <option value="">Pilih sekolah kedua...</option>
                        <option
                            v-for="sek in opsiSekolahKedua"
                            :key="sek.id"
                            :value="sek.id"
                        >
                            {{ sek.nama }}
                        </option>
                    </select>
                    <button
                        type="button"
                        class="spark-tekan flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-300"
                        title="Hapus sekolah kedua"
                        @click="hapusSekolahKedua"
                    >
                        <X class="size-4" />
                    </button>
                </div>
            </Transition>
        </div>

        <!-- Moda Transportasi (Memengaruhi Insentif) -->
        <div class="flex flex-col gap-2">
            <label
                class="text-[11px] font-bold tracking-[0.55px] uppercase"
                :class="padaLatarBiru ? 'text-white' : 'text-[#687d97] dark:text-slate-400'"
            >
                Transportasi
            </label>
            <div class="grid grid-cols-3 gap-2">
                <button
                    v-for="opsi in opsiTransportasi"
                    :key="opsi.nilai"
                    type="button"
                    class="spark-tekan flex min-h-[54px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[14px] py-2.5 text-xs font-bold tracking-wide transition-all"
                    :class="
                        modaTransportasi === opsi.nilai
                            ? 'spark-gradasi-oranye text-white shadow-sm'
                            : 'bg-[#f0f3ff] text-[#687d97] hover:bg-[#e5ecff] dark:bg-slate-800 dark:text-slate-300'
                    "
                    @click="emit('update:modaTransportasi', opsi.nilai)"
                >
                    <component :is="opsi.ikon" class="size-4" />
                    <span>{{ opsi.label }}</span>
                </button>
            </div>
        </div>
    </div>
</template>
