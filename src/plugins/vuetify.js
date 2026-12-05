// src/plugins/vuetify.js
import '@fortawesome/fontawesome-free/css/all.css'

import '@mdi/font/css/materialdesignicons.css'
import Vue from 'vue'
import Vuetify from 'vuetify'
import 'vuetify/dist/vuetify.min.css'

Vue.use(Vuetify)

import ar from 'vuetify/lib/locale/ar'
const opts = {
    lang:{locales:{ar}},
    rtl: true,

}

export default new Vuetify(opts)
