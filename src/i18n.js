import Vue from 'vue'
import ar from './assets/i18n/ar.json'
import en from './assets/i18n/en.json'
const language = Vue.observable({locale:localStorage.lang==='en'?'en':'ar'})
Vue.prototype.$t = key => (language.locale==='en'?en:ar)[key] || ar[key] || key
Vue.prototype.$language = locale => { language.locale=localStorage.lang=locale }
export default language
