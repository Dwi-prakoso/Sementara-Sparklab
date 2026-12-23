<script setup lang="ts">
import { Bike, BookOpen, Bus, Car, ChevronDown, Plus, Search, X } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { ModaTransportasi, Sekolah } from '@/types/pengajar';

const props = withDefaults(
    defineProps<{
        daftarSekolah: Sekolah[];
        sekolahUtamaId: string;
        sekolahKeduaId: string | null;
        modaTransportasi: ModaTransportasi;
        padaLatarBiru?: boolean;
    }>(),
    {
        padaLatarBiru: false,
    },
);

const emit = defineEmits<{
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
            s.materiAjar.toLowerCase().includes(q),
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
        <!-- Searchable Dropdown Sekolah Utama -->
        <div class="flex flex-col gap-2">
            <label
                class="text-[11px] font-bold tracking-[0.55px] uppercase"
                :class="padaLatarBiru ? 'text-white' : 'text-[#687d97] dark:text-slate-400'"
            >
                Sekolah Penugasan
            </label>

            <div class="relative">
                <button
                    type="button"
                    class="spark-tekan flex w-full cursor-pointer items-center justify-between rounded-[14px] bg-[#f0f3ff] px-4 py-3 text-left text-sm font-semibold text-[#001b3b] transition-colors hover:bg-[#e5ecff] dark:bg-slate-800 dark:text-white"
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
                        <div class="flex items-center gap-2 border-b border-slate-100 px-3 py-2 dark:border-slate-800">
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
                                    {{ sek.materiAjar }}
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

            <!-- Tombol Tambah Sekolah Kedua (Opsional) -->
            <button
                v-if="!tampilSekolahKedua"
                type="button"
                class="spark-tekan flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#060606] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600"
                @click="aktifkanSekolahKedua"
            >
                <Plus class="size-3.5" />
                <span>Tambah Sekolah Kedua (Opsional)</span>
            </button>

            <!-- Pemilih Sekolah Kedua -->
            <Transition name="spark-lipat">
                <div
                    v-if="tampilSekolahKedua"
                    class="flex items-center gap-2 rounded-[12px] border border-[#0048cb]/20 bg-[#f0f3ff]/70 p-2.5 dark:border-slate-700 dark:bg-slate-800/70"
                >
                    <select
                        :value="sekolahKeduaId ?? ''"
                        class="w-full rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#001b3b] outline-none dark:bg-slate-900 dark:text-white"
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
                        class="spark-tekan flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-300"
                        title="Hapus sekolah kedua"
                        @click="hapusSekolahKedua"
                    >
                        <X class="size-4" />
                    </button>
                </div>
            </Transition>
        </div>

        <!-- Materi Ajar & Modul Otomatis -->
        <div
            v-if="sekolahUtamaAktif"
            class="flex items-center gap-3 rounded-[14px] bg-[#f0f3ff] p-3 dark:bg-slate-800"
        >
            <div
                class="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#0048cb]/10 text-[#0048cb] dark:bg-blue-500/20 dark:text-blue-300"
            >
                <BookOpen class="size-4" />
            </div>
            <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-[#001b3b] dark:text-white">
                    {{ sekolahUtamaAktif.materiAjar }}
                </p>
                <p class="truncate text-[11px] text-[#687d97] dark:text-slate-400">
                    {{ sekolahUtamaAktif.modulAktif }}
                </p>
            </div>
        </div>

        <!-- Moda Transportasi -->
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
                    class="spark-tekan flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[12px] py-2.5 text-[11px] font-bold tracking-wide transition-all"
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
