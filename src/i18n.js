import Vue from 'vue'
import vuetify from './plugins/vuetify'
import ar from './assets/i18n/ar.json'
import en from './assets/i18n/en.json'

const language = Vue.observable({locale:'ar'})
const translate = key => (language.locale==='en'?en:ar)[key]
function select(locale) {
  const rtl = locale !== 'en'
  language.locale = rtl ? 'ar' : 'en'
  document.documentElement.lang = language.locale
  document.documentElement.dir = rtl ? 'rtl' : 'ltr'
  vuetify.preset.rtl = rtl
  vuetify.framework.rtl = rtl
  vuetify.framework.lang.current = language.locale
  try { localStorage.setItem('lang', language.locale) } catch {}
}
let saved
try { saved = localStorage.getItem('lang') } catch {}
select(saved)
Vue.prototype.$t = translate
Vue.prototype.$error = error => translate(error.key || 'failed')
Vue.prototype.$language = select
export default language
