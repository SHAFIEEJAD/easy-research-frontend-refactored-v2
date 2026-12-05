import Vue from 'vue'
import Vuex from 'vuex'
import {client} from '../api/repository'
Vue.use(Vuex)
export default new Vuex.Store({
  state:{user:null,searchResult:[],translatedSpecificArticle:null},
  getters:{authenticated:s=>Boolean(s.user)},
  actions:{
    async signup({state},fields){state.user=await client.register(fields)},
    async login({state},fields){state.user=await client.login(fields)},
    async logout({state}){
      if(client.signedIn()) await client.logout()
      state.user=null
      state.searchResult=[]
      state.translatedSpecificArticle=null
    }
  }
})
