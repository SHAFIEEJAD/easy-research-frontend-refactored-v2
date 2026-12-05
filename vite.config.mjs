import vue from '@vitejs/plugin-vue2'
export default {plugins:[vue()],resolve:{alias:[{find:/^vue$/,replacement:'vue/dist/vue.runtime.esm.js'}],extensions:['.js','.vue','.json']},build:{assetsInlineLimit:0}}
