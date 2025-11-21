import VueKonva from 'vue-konva'

export default defineNuxtPlugin((nuxtApp) => {
    if (process.client) {
        nuxtApp.vueApp.use(VueKonva)
    }
})