// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/tailwindcss', 'shadcn-nuxt'],
  tailwindcss: {
    exposeConfig: true,
    viewer: true,
  },
  shadcn: {
    componentDir: '@/components/ui'
  },
  build: {
    transpile: ['vue-konva', 'konva']
  }
})