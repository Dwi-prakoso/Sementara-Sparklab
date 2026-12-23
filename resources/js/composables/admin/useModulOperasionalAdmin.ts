import { reactive, ref } from 'vue';
import { toast } from 'vue-sonner';
import { useStoreSparklab } from '@/composables/useStoreSparklab';

export interface PenugasanModulItem {
    id: string;
    pengajarId: string;
    namaPengajar: string;
    sekolahId: string;
    namaSekolah: string;
    judulMateri: string;
    namaModul: string;
    namaFileLampiran: string | null;
    jenisFileLampiran: 'pdf' | 'ppt' | null;
    urlFileLampiran: string | null;
    linkCanva: string | null;
    diperbaruiPada: string;
}

export interface KontrolKehadiranPengajar {
    stayKantor: boolean;
    titipAbsenAktif: boolean;
    jamMasukManual: string;
    jamPulangManual: string;
    alasanTitipAbsen: string;
}

const daftarPenugasanModul = ref<PenugasanModulItem[]>([
    {
        id: 'mod-1',
        pengajarId: 'pgj-1',
        namaPengajar: 'Muhammad Mahmood',
        sekolahId: 'sek-1',
        namaSekolah: 'SD Labschool Cibubur',
        judulMateri: 'Coding Scratch & AI Robotics',
        namaModul: 'Modul 4: Conditional Logic & Motor Sensors',
        namaFileLampiran: 'Modul-4-Scratch-Robotics.pdf',
        jenisFileLampiran: 'pdf',
        urlFileLampiran: null,
        linkCanva: 'https://www.canva.com/design/sparklab-modul-4',
        diperbaruiPada: 'Hari ini',
    },
    {
        id: 'mod-2',
        pengajarId: 'pgj-2',
        namaPengajar: 'Budi Santoso',
        sekolahId: 'sek-2',
        namaSekolah: 'SMP Harapan Bangsa',
        judulMateri: 'IoT Micro:bit & Smart Sensor',
        namaModul: 'Modul 6: Ultrasonic Distance & LED Matrix',
        namaFileLampiran: 'Slide-Microbit-M6.pptx',
        jenisFileLampiran: 'ppt',
        urlFileLampiran: null,
        linkCanva: null,
        diperbaruiPada: 'Hari ini',
    },
]);

const kontrolPerPengajar = reactive<Record<string, KontrolKehadiranPengajar>>({});
const tabAktifModul = ref<'modul' | 'kontrol'>('modul');

export function useModulOperasionalAdmin() {
    const { daftarPengajar, daftarSekolah, daftarAbsensi } = useStoreSparklab();

    // Inisialisasi state kontrol untuk setiap pengajar jika belum ada
    for (const p of daftarPengajar.value) {
        if (!kontrolPerPengajar[p.id]) {
            kontrolPerPengajar[p.id] = {
                stayKantor: false,
                titipAbsenAktif: false,
                jamMasukManual: '08:00',
                jamPulangManual: '16:00',
                alasanTitipAbsen: '',
            };
        }
    }

    const formModul = reactive({
        pengajarId: daftarPengajar.value[0]?.id ?? 'pgj-1',
        sekolahId: daftarSekolah.value[0]?.id ?? 'sek-1',
        judulMateri: '',
        namaModul: '',
        namaFileLampiran: '' as string,
        jenisFileLampiran: null as 'pdf' | 'ppt' | null,
        urlFileLampiran: null as string | null,
        linkCanva: '',
    });

    function pilihFileLampiran(event: Event): void {
        const target = event.target as HTMLInputElement;
        const file = target.files?.[0];
        if (!file) return;

        const namaLower = file.name.toLowerCase();
        if (namaLower.endsWith('.pdf')) {
            formModul.jenisFileLampiran = 'pdf';
        } else if (namaLower.endsWith('.ppt') || namaLower.endsWith('.pptx')) {
            formModul.jenisFileLampiran = 'ppt';
        } else {
            toast.warning('Format file harus PDF atau PPT/PPTX.');
            target.value = '';
            return;
        }

        formModul.namaFileLampiran = file.name;
        formModul.urlFileLampiran = URL.createObjectURL(file);
        toast.info(`File "${file.name}" siap dilampirkan.`);
    }

    function hapusLampiranForm(): void {
        formModul.namaFileLampiran = '';
        formModul.jenisFileLampiran = null;
        formModul.urlFileLampiran = null;
    }

    function simpanPenugasanModul(): void {
        if (!formModul.judulMateri.trim() || !formModul.namaModul.trim()) {
            toast.warning('Judul materi dan nama modul wajib diisi.');
            return;
        }

        const pengajar = daftarPengajar.value.find(
            (p) => p.id === formModul.pengajarId,
        );
        const sekolah = daftarSekolah.value.find(
            (s) => s.id === formModul.sekolahId,
        );
        if (!pengajar || !sekolah) return;

        const linkCanvaBersih = formModul.linkCanva.trim() || null;

        daftarPenugasanModul.value.unshift({
            id: `mod-${Date.now()}`,
            pengajarId: pengajar.id,
            namaPengajar: pengajar.nama,
            sekolahId: sekolah.id,
            namaSekolah: sekolah.nama,
            judulMateri: formModul.judulMateri.trim(),
            namaModul: formModul.namaModul.trim(),
            namaFileLampiran: formModul.namaFileLampiran || null,
            jenisFileLampiran: formModul.jenisFileLampiran,
            urlFileLampiran: formModul.urlFileLampiran,
            linkCanva: linkCanvaBersih,
            diperbaruiPada: 'Baru saja',
        });

        // Sinkronkan ke data sekolah agar kartu MODUL HARI INI di Pengajar langsung terupdate
        sekolah.materiAjar = formModul.judulMateri.trim();
        sekolah.modulAktif = formModul.namaModul.trim();

        formModul.judulMateri = '';
        formModul.namaModul = '';
        formModul.linkCanva = '';
        hapusLampiranForm();

        toast.success(
            `Modul untuk ${pengajar.nama} (${sekolah.nama}) tersimpan & disinkronkan.`,
        );
    }

    function hapusPenugasanModul(id: string): void {
        daftarPenugasanModul.value = daftarPenugasanModul.value.filter(
            (m) => m.id !== id,
        );
        toast.info('Penugasan modul dihapus.');
    }

    function toggleStayKantor(pengajarId: string): void {
        const state = kontrolPerPengajar[pengajarId];
        if (!state) return;
        state.stayKantor = !state.stayKantor;
        const pengajar = daftarPengajar.value.find((p) => p.id === pengajarId);
        toast.success(
            state.stayKantor
                ? `${pengajar?.nama ?? 'Pengajar'} ditandai Stay di Kantor (Office Only).`
                : `Mode Stay di Kantor untuk ${pengajar?.nama ?? 'Pengajar'} dinonaktifkan.`,
        );
    }

    function toggleTitipAbsen(pengajarId: string): void {
        const state = kontrolPerPengajar[pengajarId];
        if (!state) return;
        state.titipAbsenAktif = !state.titipAbsenAktif;
    }

    function simpanTitipAbsenAdmin(pengajarId: string): void {
        const state = kontrolPerPengajar[pengajarId];
        const pengajar = daftarPengajar.value.find((p) => p.id === pengajarId);
        if (!state || !pengajar) return;

        if (!state.alasanTitipAbsen.trim()) {
            toast.warning('Isi alasan singkat titip absen / koreksi Admin.');
            return;
        }

        const absenTerkini = daftarAbsensi.value.find(
            (a) => a.pengajarId === pengajarId,
        );
        if (absenTerkini) {
            absenTerkini.jamMasuk = state.jamMasukManual.replace(':', '.');
            absenTerkini.jamPulang = state.jamPulangManual.replace(':', '.');
            if (state.stayKantor) {
                absenTerkini.namaSekolah = 'Kantor Pusat SparkLab (Office Only)';
            }
        }

        toast.success(
            `Titip absen Admin untuk ${pengajar.nama} (${state.jamMasukManual} - ${state.jamPulangManual}) tersimpan.`,
        );
    }

    return {
        daftarPengajar,
        daftarSekolah,
        daftarPenugasanModul,
        kontrolPerPengajar,
        tabAktifModul,
        formModul,
        pilihFileLampiran,
        hapusLampiranForm,
        simpanPenugasanModul,
        hapusPenugasanModul,
        toggleStayKantor,
        toggleTitipAbsen,
        simpanTitipAbsenAdmin,
    };
}
