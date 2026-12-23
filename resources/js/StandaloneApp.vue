<script setup lang="ts">
import { computed, defineAsyncComponent, watchEffect } from 'vue';
import { Toaster } from '@/components/ui/sonner';
import { useNavigasiSparklab, type RuteSparklab } from '@/composables/useNavigasiSparklab';
import Masuk from '@/pages/auth/Masuk.vue';

const DashboardAdmin = defineAsyncComponent(
    () => import('@/pages/admin/dashboard/Index.vue'),
);
const MonitoringPengajarAdmin = defineAsyncComponent(
    () => import('@/pages/admin/pengajar/Index.vue'),
);
const PenilaianMuridAdmin = defineAsyncComponent(
    () => import('@/pages/admin/murid/Index.vue'),
);
const FinanceAdmin = defineAsyncComponent(
    () => import('@/pages/admin/finance/Index.vue'),
);
const ModulOperasionalAdmin = defineAsyncComponent(
    () => import('@/pages/admin/modul/Index.vue'),
);
const BerandaPengajar = defineAsyncComponent(
    () => import('@/pages/pengajar/beranda/Index.vue'),
);
const AbsensiPengajar = defineAsyncComponent(
    () => import('@/pages/pengajar/absensi/Index.vue'),
);
const MuridPengajar = defineAsyncComponent(
    () => import('@/pages/pengajar/murid/Index.vue'),
);
const RiwayatPengajar = defineAsyncComponent(
    () => import('@/pages/pengajar/riwayat/Index.vue'),
);
const ProfilPengajar = defineAsyncComponent(
    () => import('@/pages/pengajar/profil/Index.vue'),
);

const { ruteAktif } = useNavigasiSparklab();

const petaHalaman: Record<RuteSparklab, unknown> = {
    '/masuk': Masuk,
    '/admin/dashboard': DashboardAdmin,
    '/admin/pengajar': MonitoringPengajarAdmin,
    '/admin/murid': PenilaianMuridAdmin,
    '/admin/finance': FinanceAdmin,
    '/admin/modul': ModulOperasionalAdmin,
    '/pengajar/beranda': BerandaPengajar,
    '/pengajar/absensi': AbsensiPengajar,
    '/pengajar/murid': MuridPengajar,
    '/pengajar/riwayat': RiwayatPengajar,
    '/pengajar/profil': ProfilPengajar,
};

const judulRute: Record<RuteSparklab, string> = {
    '/masuk': 'Masuk · SparkLab',
    '/admin/dashboard': 'Dashboard Admin · SparkLab',
    '/admin/pengajar': 'Monitoring Pengajar · SparkLab',
    '/admin/murid': 'Penilaian Murid · SparkLab',
    '/admin/finance': 'Finance & Insentif · SparkLab',
    '/admin/modul': 'Modul & Operasional · SparkLab',
    '/pengajar/beranda': 'Beranda Pengajar · SparkLab',
    '/pengajar/absensi': 'Absensi & Check-in · SparkLab',
    '/pengajar/murid': 'Daftar & Penilaian Murid · SparkLab',
    '/pengajar/riwayat': 'Riwayat & Kehadiran · SparkLab',
    '/pengajar/profil': 'Profil & Preferensi · SparkLab',
};

const komponenAktif = computed(() => petaHalaman[ruteAktif.value] ?? Masuk);

watchEffect(() => {
    if (typeof document !== 'undefined') {
        document.title = judulRute[ruteAktif.value] ?? 'SparkLab';
    }
});
</script>

<template>
    <component :is="komponenAktif" />
    <Toaster position="top-center" rich-colors />
</template>
