import {client} from './api/repository'
import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import vuetify from './plugins/vuetify' // path to vuetify export
import i18n from "./i18n";


// import api from './api/repository';

import "./assets/main.scss";


// const lang = localStorage.getItem('lang') || 'en';

Vue.config.productionTip = false;

Vue.prototype.$translate=client.translate
Vue.config.ignoredElements=['sr','d']
Vue.component('GlossaryText',{
  props:['result'],
  render(h){
    if(!this.result.article) return h('span',[this.$t('noAbstract')])
    const terms=new Map((this.result.terms||[]).map(t=>[t.word,t.translation]))
    const parts=this.result.article.split(/([\p{L}\p{M}]+)/u)
    return h('span',parts.map(word=>{
      const translation=terms.get(word.normalize('NFC').toLowerCase())
      return translation ? h('sr',{attrs:{tabindex:0}},[word,h('d',{attrs:{lang:'ar',dir:'rtl'}},[String(translation)])]) : word
    }))
  }
})
new Vue({
  i18n,
  router,
  store,
  render: (h) => h(App),
  vuetify
}).$mount("#app");
