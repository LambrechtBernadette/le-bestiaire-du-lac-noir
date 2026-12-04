import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import { useBestiaryStore } from './stores/bestiary.js'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
//Au premier appel, Pinia crée le store. Aux appels suivants, Pinia redonne le même store. Les composants partagent donc la même liste de créatures.

useBestiaryStore()
app.use(router)
app.mount('#app')
