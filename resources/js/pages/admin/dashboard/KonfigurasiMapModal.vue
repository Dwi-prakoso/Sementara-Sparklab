<script setup lang="ts">
import { MapPin, Save, X } from '@lucide/vue';
import { reactive, watch } from 'vue';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';

const props = defineProps<{
    terbuka: boolean;
    konfigurasi: KonfigurasiMap;
}>();

const emit = defineEmits<{
    tutup: [];
    simpan: [data: KonfigurasiMap];
}>();

const form = reactive<KonfigurasiMap>({ ...props.konfigurasi });

watch(
    () => props.terbuka,
    (buka) => {
        if (buka) {
            Object.assign(form, props.konfigurasi);
        }
    },
);

function simpanPerubahan(): void {
    emit('simpan', {
        ...form,
        latitudeKantor: Number(form.latitudeKantor),
        longitudeKantor: Number(form.longitudeKantor),
        radiusInsentifMeter: Math.max(50, Number(form.radiusInsentifMeter)),
        nominalInsentifStandar: Math.max(0, Number(form.nominalInsentifStandar)),
    });
}
</script>

<template>
    <Teleport to="body">
        <Transition name="spark-lipat">
            <div
                v-if="terbuka"
                class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-label="Konfigurasi Koordinat dan Radius Kantor"
            >
                <div
                    class="w-full max-w-lg overflow-hidden rounded-[26px] bg-white shadow-2xl dark:bg-slate-900"
                >
                    <div
                        class="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800"
                    >
                        <div class="flex items-center gap-2.5">
                            <div
                                class="flex size-10 items-center justify-center rounded-xl bg-[#075eff]/10 text-[#075eff]"
                            >
                                <MapPin class="size-5" />
                            </div>
                            <div>
                                <h3 class="text-base font-bold text-[#1b2559] dark:text-white">
                                    Konfigurasi Radius Kantor
                                </h3>
                                <p class="text-xs text-[#687d97] dark:text-slate-400">
                                    Atur titik koordinat kantor & batas meter insentif Open GPS.
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            class="spark-tekan flex size-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                            @click="emit('tutup')"
                        >
                            <X class="size-4" />
                        </button>
                    </div>

                    <form class="flex flex-col gap-4 p-6" @submit.prevent="simpanPerubahan">
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                Nama Kantor
                            </label>
                            <input
                                v-model="form.namaKantor"
                                type="text"
                                required
                                class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                        </div>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Latitude Kantor
                                </label>
                                <input
                                    v-model.number="form.latitudeKantor"
                                    type="number"
                                    min="-90"
                                    max="90"
                                    step="0.000001"
                                    required
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Longitude Kantor
                                </label>
                                <input
                                    v-model.number="form.longitudeKantor"
                                    type="number"
                                    min="-180"
                                    max="180"
                                    step="0.000001"
                                    required
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Radius Insentif (Meter)
                                </label>
                                <input
                                    v-model.number="form.radiusInsentifMeter"
                                    type="number"
                                    min="50"
                                    step="10"
                                    required
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label class="mb-1 block text-xs font-semibold text-[#1b2559] dark:text-slate-300">
                                    Nominal Insentif Standar (Rp)
                                </label>
                                <input
                                    v-model.number="form.nominalInsentifStandar"
                                    type="number"
                                    min="0"
                                    step="5000"
                                    required
                                    class="w-full rounded-xl border border-slate-200 bg-[#f4f7fe] px-3.5 py-2.5 text-sm text-[#1b2559] outline-none focus:border-[#075eff] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <p class="rounded-xl bg-[#f4f7fe] px-3 py-2 text-[11px] leading-relaxed text-[#475569] dark:bg-slate-800/80 dark:text-slate-300">
                            Perubahan <strong>Radius Insentif</strong> dan
                            <strong>Nominal Standar</strong> akan langsung menghitung ulang status
                            <em>Presensi Valid</em> serta <em>Estimasi Insentif</em> pada Dashboard.
                        </p>

                        <div class="mt-2 flex items-center justify-end gap-2">
                            <button
                                type="button"
                                class="spark-tekan cursor-pointer rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-[#1b2559] hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                                @click="emit('tutup')"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#075eff] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0048cb]"
                            >
                                <Save class="size-4" />
                                <span>Simpan Konfigurasi</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
