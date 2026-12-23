import type { StatusGps, StatusInsentif } from '@/types/absensi';
import type { KonfigurasiMap } from '@/types/konfigurasiMap';

const RADIUS_BUMI_METER = 6_371_000;

function derajatKeRadian(derajat: number): number {
    return (derajat * Math.PI) / 180;
}

/**
 * Menghitung jarak antara dua koordinat GPS menggunakan rumus Haversine (dalam meter).
 */
export function hitungJarakKantor(
    latUser: number,
    lngUser: number,
    latKantor: number,
    lngKantor: number,
): number {
    const deltaLat = derajatKeRadian(latKantor - latUser);
    const deltaLng = derajatKeRadian(lngKantor - lngUser);

    const a =
        Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
        Math.cos(derajatKeRadian(latUser)) *
            Math.cos(derajatKeRadian(latKantor)) *
            Math.sin(deltaLng / 2) *
            Math.sin(deltaLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(RADIUS_BUMI_METER * c);
}

export interface HasilEvaluasiRadius {
    jarakMeter: number;
    dalamRadius: boolean;
    statusGps: StatusGps;
    statusInsentif: StatusInsentif;
    labelJarak: string;
}

/**
 * Menentukan status GPS dan label insentif berdasarkan jarak user ke koordinat kantor.
 * Sesuai aturan Open GPS: user tetap diizinkan check-in meski di luar radius.
 */
export function evaluasiRadiusKantor(
    latUser: number,
    lngUser: number,
    konfigurasi: KonfigurasiMap,
): HasilEvaluasiRadius {
    const jarakMeter = hitungJarakKantor(
        latUser,
        lngUser,
        konfigurasi.latitudeKantor,
        konfigurasi.longitudeKantor,
    );
    const dalamRadius = jarakMeter <= konfigurasi.radiusInsentifMeter;

    return {
        jarakMeter,
        dalamRadius,
        statusGps: dalamRadius ? 'Dalam Radius' : 'Di Luar Radius',
        statusInsentif: dalamRadius ? 'Berinsentif' : 'Non-Insentif',
        labelJarak: formatJarakMeter(jarakMeter),
    };
}

export function formatJarakMeter(meter: number): string {
    if (meter < 1000) {
        return `${meter} m`;
    }
    return `${(meter / 1000).toFixed(2)} km`;
}
