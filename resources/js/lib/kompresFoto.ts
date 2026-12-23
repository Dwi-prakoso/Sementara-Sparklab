export interface OpsiKompresFoto {
    lebarMaksimal?: number;
    tinggiMaksimal?: number;
    kualitasJpeg?: number;
    cerminHorizontal?: boolean;
}

export interface HasilKompresFoto {
    dataUrl: string;
    lebar: number;
    tinggi: number;
    estimasiKb: number;
}

/**
 * Menangkap frame langsung dari elemen <video> live camera dan mengompresnya via Canvas API.
 * Tidak menerima input file / galeri (wajib live camera only).
 */
export function tangkapDanKompresFoto(
    elemenVideo: HTMLVideoElement,
    opsi: OpsiKompresFoto = {},
): HasilKompresFoto {
    const {
        lebarMaksimal = 960,
        tinggiMaksimal = 720,
        kualitasJpeg = 0.78,
        cerminHorizontal = false,
    } = opsi;

    const lebarAsli = elemenVideo.videoWidth || 640;
    const tinggiAsli = elemenVideo.videoHeight || 480;

    const rasio = Math.min(
        1,
        lebarMaksimal / lebarAsli,
        tinggiMaksimal / tinggiAsli,
    );
    const lebarTarget = Math.max(1, Math.round(lebarAsli * rasio));
    const tinggiTarget = Math.max(1, Math.round(tinggiAsli * rasio));

    const kanvas = document.createElement('canvas');
    kanvas.width = lebarTarget;
    kanvas.height = tinggiTarget;

    const konteks = kanvas.getContext('2d');
    if (!konteks) {
        throw new Error('Gagal menginisialisasi Canvas 2D untuk kompresi foto.');
    }

    if (cerminHorizontal) {
        konteks.translate(lebarTarget, 0);
        konteks.scale(-1, 1);
    }

    konteks.drawImage(elemenVideo, 0, 0, lebarTarget, tinggiTarget);

    const dataUrl = kanvas.toDataURL('image/jpeg', kualitasJpeg);
    const estimasiKb = Math.round((dataUrl.length * 3) / 4 / 1024);

    return {
        dataUrl,
        lebar: lebarTarget,
        tinggi: tinggiTarget,
        estimasiKb,
    };
}

/**
 * Mengompres File gambar (khusus dokumentasi kegiatan & foto profil — BUKAN untuk Check-in/Check-out).
 */
export function kompresFileGambar(
    file: File,
    opsi: OpsiKompresFoto = {},
): Promise<HasilKompresFoto> {
    const {
        lebarMaksimal = 960,
        tinggiMaksimal = 720,
        kualitasJpeg = 0.78,
    } = opsi;

    return new Promise((resolve, reject) => {
        const urlSementara = URL.createObjectURL(file);
        const gambar = new Image();

        gambar.onload = () => {
            try {
                const rasio = Math.min(
                    1,
                    lebarMaksimal / (gambar.naturalWidth || 640),
                    tinggiMaksimal / (gambar.naturalHeight || 480),
                );
                const lebarTarget = Math.max(
                    1,
                    Math.round((gambar.naturalWidth || 640) * rasio),
                );
                const tinggiTarget = Math.max(
                    1,
                    Math.round((gambar.naturalHeight || 480) * rasio),
                );

                const kanvas = document.createElement('canvas');
                kanvas.width = lebarTarget;
                kanvas.height = tinggiTarget;

                const konteks = kanvas.getContext('2d');
                if (!konteks) {
                    URL.revokeObjectURL(urlSementara);
                    reject(new Error('Gagal menginisialisasi Canvas 2D.'));
                    return;
                }

                konteks.drawImage(gambar, 0, 0, lebarTarget, tinggiTarget);
                const dataUrl = kanvas.toDataURL('image/jpeg', kualitasJpeg);
                const estimasiKb = Math.round((dataUrl.length * 3) / 4 / 1024);

                URL.revokeObjectURL(urlSementara);
                resolve({
                    dataUrl,
                    lebar: lebarTarget,
                    tinggi: tinggiTarget,
                    estimasiKb,
                });
            } catch (error) {
                URL.revokeObjectURL(urlSementara);
                reject(error);
            }
        };

        gambar.onerror = () => {
            URL.revokeObjectURL(urlSementara);
            reject(new Error('File gambar tidak dapat dibaca.'));
        };

        gambar.src = urlSementara;
    });
}
