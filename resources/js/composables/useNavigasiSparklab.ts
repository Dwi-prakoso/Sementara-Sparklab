import { computed, ref } from 'vue';
import type { PeranPengguna } from '@/types/pengajar';

export type RuteSparklab =
    | '/masuk'
    | '/admin/dashboard'
    | '/admin/pengajar'
    | '/admin/murid'
    | '/admin/finance'
    | '/admin/modul'
    | '/pengajar/beranda'
    | '/pengajar/absensi'
    | '/pengajar/murid'
    | '/pengajar/riwayat'
    | '/pengajar/profil';

const daftarRuteValid: RuteSparklab[] = [
    '/masuk',
    '/admin/dashboard',
    '/admin/pengajar',
    '/admin/murid',
    '/admin/finance',
    '/admin/modul',
    '/pengajar/beranda',
    '/pengajar/absensi',
    '/pengajar/murid',
    '/pengajar/riwayat',
    '/pengajar/profil',
];

function bacaRuteAwal(): RuteSparklab {
    if (typeof window === 'undefined') return '/masuk';
    const hash = window.location.hash.replace(/^#/, '') as RuteSparklab;
    if (daftarRuteValid.includes(hash)) return hash;
    const path = window.location.pathname as RuteSparklab;
    if (daftarRuteValid.includes(path)) return path;
    return '/masuk';
}

const ruteAktif = ref<RuteSparklab>(bacaRuteAwal());
const modeStandalone = ref(true);

const penggunaAktif = ref<{
    peran: PeranPengguna;
    nama: string;
    email: string;
    pengajarId: string;
}>({
    peran: 'pengajar',
    nama: 'Muhammad Mahmood',
    email: 'muhammad.mahmood@sparklab.id',
    pengajarId: 'pgj-1',
});

if (typeof window !== 'undefined') {
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace(/^#/, '') as RuteSparklab;
        if (!hash) {
            ruteAktif.value = '/masuk';
            return;
        }
        if (daftarRuteValid.includes(hash)) {
            ruteAktif.value = hash;
        }
    });
}

export function useNavigasiSparklab() {
    function navigasiKe(tujuan: RuteSparklab): void {
        ruteAktif.value = tujuan;
        if (typeof window !== 'undefined' && modeStandalone.value) {
            window.location.hash = `#${tujuan}`;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    function masukBypass(peran: PeranPengguna, emailInput?: string): void {
        if (peran === 'admin') {
            penggunaAktif.value = {
                peran: 'admin',
                nama: 'Admin SparkLab',
                email: emailInput?.trim() || 'admin@sparklab.id',
                pengajarId: 'pgj-1',
            };
            navigasiKe('/admin/dashboard');
        } else {
            penggunaAktif.value = {
                peran: 'pengajar',
                nama: 'Muhammad Mahmood',
                email: emailInput?.trim() || 'muhammad.mahmood@sparklab.id',
                pengajarId: 'pgj-1',
            };
            navigasiKe('/pengajar/beranda');
        }
    }

    function keluarKeMasuk(): void {
        navigasiKe('/masuk');
    }

    const adalahAdmin = computed(() => ruteAktif.value.startsWith('/admin/'));
    const adalahPengajar = computed(() => ruteAktif.value.startsWith('/pengajar/'));

    return {
        ruteAktif,
        modeStandalone,
        penggunaAktif,
        adalahAdmin,
        adalahPengajar,
        navigasiKe,
        masukBypass,
        keluarKeMasuk,
    };
}
