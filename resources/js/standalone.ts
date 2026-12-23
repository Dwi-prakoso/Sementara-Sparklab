import '../css/app.css';
import { createApp } from 'vue';
import { initializeTheme } from '@/composables/useAppearance';
import StandaloneApp from './StandaloneApp.vue';

initializeTheme();
createApp(StandaloneApp).mount('#app');
