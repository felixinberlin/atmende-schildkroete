import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative Pfade: läuft auf GitHub Pages unter /atmende-schildkroete/ und auf jedem anderen Host.
export default defineConfig({ base: './', plugins: [react()] });
