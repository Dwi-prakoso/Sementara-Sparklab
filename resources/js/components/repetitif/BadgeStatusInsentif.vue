<script setup lang="ts">
import { computed } from 'vue';
import type { StatusInsentif } from '@/types/absensi';

const props = withDefaults(
    defineProps<{
        status: StatusInsentif;
        varian?: 'admin' | 'pengajar';
    }>(),
    {
        varian: 'pengajar',
    },
);

const adalahBerinsentif = computed(() => props.status === 'Berinsentif');

const kelasBadge = computed(() => {
    if (props.varian === 'admin') {
        return adalahBerinsentif.value
            ? 'bg-[#039202] text-white'
            : 'bg-[#ce0000] text-white';
    }
    return adalahBerinsentif.value
        ? 'bg-[#8ef8b2] text-[#00210e] dark:bg-emerald-500/25 dark:text-emerald-200'
        : 'bg-rose-100 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200';
});

const labelTeks = computed(() => {
    if (props.varian === 'admin' && !adalahBerinsentif.value) {
        return 'Tanpa insentif';
    }
    return props.status;
});
</script>

<template>
    <span
        class="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap transition-colors"
        :class="[
            varian === 'admin'
                ? 'rounded-[10px] px-3 py-1.5 text-xs sm:text-sm'
                : 'rounded-full px-2.5 py-1 text-[11px] tracking-wide shadow-xs',
            kelasBadge,
        ]"
    >
        <span
            v-if="varian === 'pengajar'"
            class="size-1.5 rounded-full"
            :class="
                adalahBerinsentif
                    ? 'bg-[#006236] dark:bg-emerald-300'
                    : 'bg-rose-600 dark:bg-rose-300'
            "
        />
        {{ labelTeks }}
    </span>
</template>
