<script setup lang="ts">
import {
    ArrowLeft,
    Camera,
    CheckCircle2,
    KeyRound,
    LogOut,
    Mail,
    MapPin,
    Moon,
    Phone,
    RefreshCw,
    ShieldCheck,
    Sun,
    X,
} from '@lucide/vue';
import { onMounted, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useBerandaPengajar } from '@/composables/pengajar/useBerandaPengajar';
import { useAppearance } from '@/composables/useAppearance';
import { useNavigasiSparklab } from '@/composables/useNavigasiSparklab';
import { useStoreSparklab } from '@/composables/useStoreSparklab';
import LayoutPengajar from '@/layouts/LayoutPengajar.vue';
import { kompresFileGambar } from '@/lib/kompresFoto';

const { penggunaAktif, navigasiKe, masukBypass, keluarKeMasuk } = useNavigasiSparklab();
const { resolvedAppearance, updateAppearance } = useAppearance();
const { simulasiLokasi } = useBerandaPengajar();
const { fotoProfilPengajar, sesiPengajar, simpanFotoProfilPengajar } = useStoreSparklab();

const inputFotoProfilRef = ref<HTMLInputElement | null>(null);

async function tanganiUbahFotoProfil(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;
    try {
        const hasil = await kompresFileGambar(file, {
            lebarMaksimal: 400,
            tinggiMaksimal: 400,
            kualitasJpeg: 0.82,
        });
        simpanFotoProfilPengajar(hasil.dataUrl);
        toast.success(`Foto profil diperbarui (${hasil.estimasiKb} KB).`);
    } catch {
        toast.error('Gagal memproses file foto profil.');
    } finally {
        target.value = '';
    }
}

const statusIzinGps = ref<string>('Memeriksa...');
const statusIzinKamera = ref<string>('Memeriksa...');
const modalSandiTerbuka = ref(false);
const sandiLama = ref('');
const sandiBaru = ref('');
const konfirmasiSandi = ref('');

function terjemahkanIzin(state: PermissionState): string {
    if (state === 'granted') return 'Diizinkan';
    if (state === 'denied') return 'Ditolak';
    return 'Perlu Konfirmasi';
}

async function cekIzinPerangkat(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.permissions) {
        statusIzinGps.value = 'Tidak didukung browser';
        statusIzinKamera.value = 'Tidak didukung browser';
        return;
    }

    try {
        const gps = await navigator.permissions.query({
            name: 'geolocation' as PermissionName,
        });
        statusIzinGps.value = terjemahkanIzin(gps.state);
    } catch {
        statusIzinGps.value = 'Perlu Konfirmasi';
    }

    try {
        const kamera = await navigator.permissions.query({
            name: 'camera' as PermissionName,
        });
        statusIzinKamera.value = terjemahkanIzin(kamera.state);
    } catch {
        statusIzinKamera.value = 'Perlu Konfirmasi';
    }
}

function simpanKataSandi(): void {
    if (!sandiBaru.value || sandiBaru.value.length < 6) {
        toast.error('Kata sandi baru minimal 6 karakter.');
        return;
    }
    if (sandiBaru.value !== konfirmasiSandi.value) {
        toast.error('Konfirmasi kata sandi tidak cocok.');
        return;
    }
    modalSandiTerbuka.value = false;
    sandiLama.value = '';
    sandiBaru.value = '';
    konfirmasiSandi.value = '';
    toast.success('Kata sandi berhasil diperbarui (Simulasi Lokal).');
}

onMounted(() => {
    void cekIzinPerangkat();
});
</script>

<template>
    <LayoutPengajar
        judul-header="Profil"
        :tampilkan-bottom-nav="false"
        :tampilkan-header="false"
    >
        <div class="flex flex-col gap-4 pb-8">
            <!-- 1. Sub-navigation Breadcrumb (Figma 401:1071) -->
            <div class="flex items-center justify-between pt-1">
                <button
                    type="button"
                    class="spark-tekan inline-flex cursor-pointer items-center gap-1.5 text-[15px] font-medium tracking-[-0.16px] text-[#0048cb] hover:underline dark:text-blue-400"
                    @click="navigasiKe('/pengajar/beranda')"
                >
                    <ArrowLeft class="size-4" />
                    <span>Kembali ke Beranda</span>
                </button>
                <span
                    class="rounded-full bg-[#dee8ff] px-3 py-1 text-[11px] font-bold tracking-[0.55px] text-[#424656] uppercase dark:bg-slate-800 dark:text-slate-300"
                >
                    PROFIL GURU
                </span>
            </div>

            <!-- 2. Centered Profile Header Card (Figma 401:1079) -->
            <section
                class="relative flex flex-col items-center overflow-hidden rounded-[26px] bg-white/80 p-5 text-center shadow-[0px_2px_8px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:bg-slate-900"
            >
                <div
                    class="pointer-events-none absolute -right-10 -bottom-10 size-40 rounded-full bg-[#dee8ff]/60 blur-[40px]"
                />

                <!-- 96px Avatar Circle + Blue Camera Badge (Klik untuk ganti foto profil) -->
                <div class="relative mb-3">
                    <input
                        ref="inputFotoProfilRef"
                        type="file"
                        accept="image/*"
                        class="hidden"
                        @change="tanganiUbahFotoProfil"
                    />
                    <button
                        type="button"
                        class="spark-tekan group relative block cursor-pointer rounded-full focus:outline-none"
                        title="Klik untuk ganti foto profil"
                        aria-label="Ganti foto profil"
                        @click="inputFotoProfilRef?.click()"
                    >
                        <div
                            class="flex size-[96px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#075eff] to-[#0048cb] text-2xl font-bold text-white shadow-md ring-2 ring-transparent transition-all group-hover:ring-[#075eff]/50"
                        >
                            <img
                                v-if="fotoProfilPengajar"
                                :src="fotoProfilPengajar"
                                alt="Foto Profil Pengajar"
                                class="size-full object-cover"
                            />
                            <span v-else>{{ penggunaAktif.nama.slice(0, 2).toUpperCase() }}</span>
                        </div>
                        <span
                            class="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-full bg-[#0048cb] text-white shadow-md transition-transform group-hover:scale-110"
                        >
                            <Camera class="size-4" />
                        </span>
                    </button>
                </div>

                <h1 class="text-[20px] font-bold tracking-[-0.5px] text-[#001b3b] dark:text-white">
                    {{ penggunaAktif.nama }}
                </h1>

                <div class="mt-2 flex flex-col items-center gap-1.5">
                    <span
                        class="rounded-full bg-[#dee8ff] px-3 py-0.5 text-[12px] text-[#424656] dark:bg-slate-800 dark:text-slate-300"
                    >
                        SPARK-ID #EMP-001
                    </span>
                    <span
                        class="inline-flex items-center gap-1.5 rounded-full bg-[#8ef8b2] px-3 py-0.5 text-[12px] text-[#00210e]"
                    >
                        <span class="size-1.5 rounded-full bg-[#006236]" />
                        Senior Mentor Robotic &amp; Coding
                    </span>
                </div>

                <!-- Quick Contact Chips -->
                <div class="relative z-10 mt-3.5 flex w-full flex-col gap-1.5">
                    <div
                        class="flex items-center justify-center gap-2 rounded-[12px] bg-[#f0f3ff]/75 px-3 py-2 text-[13px] text-[#687d97] dark:bg-slate-800 dark:text-slate-300"
                    >
                        <Mail class="size-3.5 text-[#0048cb]" />
                        <span>{{ penggunaAktif.email }}</span>
                    </div>
                    <div
                        class="flex items-center justify-center gap-2 rounded-[12px] bg-[#f0f3ff]/75 px-3 py-2 text-[13px] text-[#687d97] dark:bg-slate-800 dark:text-slate-300"
                    >
                        <Phone class="size-3.5 text-[#0048cb]" />
                        <span>+62 812-8840-1101</span>
                    </div>
                </div>
            </section>

            <!-- 3. Personalisasi: Theme Switch Visual Preview Selector (Figma 401:1111) -->
            <section
                class="flex flex-col gap-3 rounded-[22px] bg-white/80 p-4 shadow-[0px_1px_4px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:bg-slate-900"
            >
                <div>
                    <p class="text-[11px] font-bold tracking-[0.55px] text-[#0048cb] uppercase">
                        PERSONALISASI
                    </p>
                    <h2 class="mt-0.5 text-[16px] font-bold tracking-[-0.16px] text-[#001b3b] dark:text-white">
                        Preferensi Tema Tampilan
                    </h2>
                    <p class="mt-0.5 text-[13px] leading-[18px] text-[#687d97] dark:text-slate-400">
                        Sesuaikan kenyamanan mata saat mengajar di luar ruangan atau malam hari.
                    </p>
                </div>

                <div class="grid grid-cols-2 gap-3 pt-1">
                    <!-- Light Mode Option Card -->
                    <button
                        type="button"
                        class="spark-tekan flex cursor-pointer flex-col gap-2 rounded-[12px] bg-white p-3 text-left transition-all dark:bg-slate-800"
                        :class="
                            resolvedAppearance === 'light'
                                ? 'ring-2 ring-[#0048cb] shadow-sm'
                                : 'border border-slate-200 dark:border-slate-700'
                        "
                        @click="updateAppearance('light')"
                    >
                        <div
                            class="flex h-[56px] w-full flex-col gap-1.5 rounded-[8px] bg-[#f4f8fe] p-2 shadow-inner"
                        >
                            <div class="h-2.5 w-12 rounded bg-[#0048cb]/30" />
                            <div class="h-2 w-20 rounded bg-[#dee8ff]" />
                            <div class="h-2 w-8 rounded bg-[#8ef8b2]" />
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#001b3b] dark:text-white">
                                <Sun class="size-4 text-amber-500" />
                                Light
                            </span>
                            <CheckCircle2
                                v-if="resolvedAppearance === 'light'"
                                class="size-4 text-[#0048cb]"
                            />
                        </div>
                    </button>

                    <!-- Dark Mode Option Card -->
                    <button
                        type="button"
                        class="spark-tekan flex cursor-pointer flex-col gap-2 rounded-[12px] bg-white p-3 text-left transition-all dark:bg-slate-800"
                        :class="
                            resolvedAppearance === 'dark'
                                ? 'ring-2 ring-[#0048cb] shadow-sm'
                                : 'border border-slate-200 dark:border-slate-700'
                        "
                        @click="updateAppearance('dark')"
                    >
                        <div
                            class="flex h-[56px] w-full flex-col gap-1.5 rounded-[8px] bg-[#0d1b2e] p-2 shadow-inner"
                        >
                            <div class="h-2.5 w-12 rounded bg-[#dbe1ff]/40" />
                            <div class="h-2 w-20 rounded bg-[#173154]" />
                            <div class="h-2 w-8 rounded bg-[#007e47]" />
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#001b3b] dark:text-white">
                                <Moon class="size-4 text-indigo-400" />
                                Dark
                            </span>
                            <CheckCircle2
                                v-if="resolvedAppearance === 'dark'"
                                class="size-4 text-[#0048cb]"
                            />
                        </div>
                    </button>
                </div>
            </section>

            <!-- 4. Pengaturan, Izin Perangkat & Pengujian GPS -->
            <section
                class="flex flex-col gap-3 rounded-[22px] bg-white/80 p-4 shadow-[0px_1px_4px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:bg-slate-900"
            >
                <div class="flex items-center justify-between">
                    <p class="text-[11px] font-bold tracking-[0.55px] text-[#687d97] uppercase">
                        PENGATURAN &amp; KEAMANAN
                    </p>
                    <button
                        type="button"
                        class="spark-tekan inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#0048cb] dark:text-blue-400"
                        @click="cekIzinPerangkat"
                    >
                        <RefreshCw class="size-3" />
                        <span>Cek Izin</span>
                    </button>
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <div
                        class="flex items-center justify-between rounded-2xl bg-[#f0f3ff] px-3 py-2.5 dark:bg-slate-800"
                    >
                        <span class="flex items-center gap-1.5 text-xs font-semibold">
                            <MapPin class="size-4 text-[#0048cb]" />
                            GPS
                        </span>
                        <span class="text-[11px] font-bold text-[#006236] dark:text-emerald-400">
                            {{ statusIzinGps }}
                        </span>
                    </div>
                    <div
                        class="flex items-center justify-between rounded-2xl bg-[#f0f3ff] px-3 py-2.5 dark:bg-slate-800"
                    >
                        <span class="flex items-center gap-1.5 text-xs font-semibold">
                            <Camera class="size-4 text-[#0048cb]" />
                            Kamera
                        </span>
                        <span class="text-[11px] font-bold text-[#006236] dark:text-emerald-400">
                            {{ statusIzinKamera }}
                        </span>
                    </div>
                </div>

                <!-- Utilitas Pengujian Simulasi Open GPS (dipindahkan dari Beranda agar Beranda 100% sesuai Figma) -->
                <div class="rounded-2xl border border-dashed border-[#0048cb]/25 bg-[#f0f3ff]/60 p-3 dark:bg-slate-800/60">
                    <p class="mb-2 text-[10px] font-bold tracking-wider text-[#687d97] uppercase">
                        Simulasi Open GPS (Khusus Pengujian Desktop)
                    </p>
                    <div class="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            class="spark-tekan cursor-pointer rounded-xl bg-white py-2 text-[11px] font-semibold text-[#006236] shadow-xs hover:bg-emerald-50 dark:bg-slate-900 dark:text-emerald-400"
                            @click="simulasiLokasi(true)"
                        >
                            Dalam Radius Kantor
                        </button>
                        <button
                            type="button"
                            class="spark-tekan cursor-pointer rounded-xl bg-white py-2 text-[11px] font-semibold text-rose-600 shadow-xs hover:bg-rose-50 dark:bg-slate-900 dark:text-rose-400"
                            @click="simulasiLokasi(false)"
                        >
                            Di Luar Radius
                        </button>
                    </div>
                    <button
                        type="button"
                        class="spark-tekan mt-2 flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-[11px] font-semibold transition-colors"
                        :class="
                            sesiPengajar.adaAbsensiKemarinTertunda
                                ? 'bg-amber-500 text-white'
                                : 'bg-white text-[#1b2559] hover:bg-amber-50 dark:bg-slate-900 dark:text-slate-200'
                        "
                        @click="sesiPengajar.adaAbsensiKemarinTertunda = !sesiPengajar.adaAbsensiKemarinTertunda"
                    >
                        <span>Simulasi Status Ke-4 (Lupa Check-out Kemarin)</span>
                        <span class="font-bold uppercase">
                            {{ sesiPengajar.adaAbsensiKemarinTertunda ? 'ON' : 'OFF' }}
                        </span>
                    </button>
                </div>

                <button
                    type="button"
                    class="spark-tekan flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#f0f3ff] px-4 py-3 text-xs font-bold text-[#001b3b] hover:bg-[#dee8ff] dark:bg-slate-800 dark:text-white"
                    @click="modalSandiTerbuka = true"
                >
                    <span class="flex items-center gap-2">
                        <KeyRound class="size-4 text-[#0048cb]" />
                        Ubah Kata Sandi
                    </span>
                    <span class="text-[#687d97]">Atur →</span>
                </button>

                <button
                    type="button"
                    class="spark-tekan flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#1b2559] px-4 py-3 text-xs font-bold text-white hover:bg-[#2b3674]"
                    @click="masukBypass('admin', 'admin@sparklab.id')"
                >
                    <span class="flex items-center gap-2">
                        <ShieldCheck class="size-4 text-blue-300" />
                        Beralih ke Client Admin (Bypass)
                    </span>
                    <span>→</span>
                </button>

                <button
                    type="button"
                    class="spark-tekan flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-rose-50 py-3 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-400"
                    @click="keluarKeMasuk"
                >
                    <LogOut class="size-4" />
                    <span>Keluar dari Akun Guru</span>
                </button>
            </section>
        </div>

        <!-- Modal Ubah Kata Sandi -->
        <Teleport to="body">
            <Transition name="spark-lipat">
                <div
                    v-if="modalSandiTerbuka"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        class="w-full max-w-md rounded-[24px] bg-white p-5 shadow-2xl dark:bg-slate-900"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="text-base font-bold text-[#001b3b] dark:text-white">
                                Ubah Kata Sandi
                            </h3>
                            <button
                                type="button"
                                class="flex size-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800"
                                @click="modalSandiTerbuka = false"
                            >
                                <X class="size-4" />
                            </button>
                        </div>

                        <form class="flex flex-col gap-3" @submit.prevent="simpanKataSandi">
                            <input
                                v-model="sandiLama"
                                type="password"
                                placeholder="Kata sandi saat ini"
                                class="rounded-xl border border-slate-200 bg-[#f0f3ff] px-3.5 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                            <input
                                v-model="sandiBaru"
                                type="password"
                                placeholder="Kata sandi baru (min. 6 karakter)"
                                class="rounded-xl border border-slate-200 bg-[#f0f3ff] px-3.5 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                            <input
                                v-model="konfirmasiSandi"
                                type="password"
                                placeholder="Konfirmasi kata sandi baru"
                                class="rounded-xl border border-slate-200 bg-[#f0f3ff] px-3.5 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                            <button
                                type="submit"
                                class="spark-tekan mt-2 cursor-pointer rounded-full bg-[#0048cb] py-2.5 text-sm font-bold text-white hover:bg-[#075eff]"
                            >
                                Simpan Kata Sandi
                            </button>
                        </form>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </LayoutPengajar>
</template>
