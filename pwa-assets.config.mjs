import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'
export default defineConfig({ preset: { ...minimal2023Preset, maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#FF4F1A' } }, apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#FF4F1A' } } }, images: ['public/icon.svg'] })
