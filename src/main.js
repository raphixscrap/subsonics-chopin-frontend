/**
 * [Subsonics Chopin - Frontend] - Raphix - 07/2025
 * File: main.js
 * Description: Main entry point for the frontend application
 */

import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'

import "@/assets/Global.scss"

import App from './App.vue'
import router from './routes'
import { createPinia } from 'pinia'

let app = createApp(App)
let head = createHead({
    init: [{
        title: 'Subsonics',
        meta: [
            { name: 'description', content: 'Interface de gestion du Bot Discord Subsonics' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { name: "charset", content: "utf-8" },
        ]   
    }]
})
let pinia = createPinia()

app.component('Icon', FontAwesomeIcon)
library.add(fas, fab, far)

app.use(pinia)
app.use(head)
app.use(router)
app.mount('#app')