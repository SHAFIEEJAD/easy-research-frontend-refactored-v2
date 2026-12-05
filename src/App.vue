<template>
  <v-app class="fonty app-bg">

    <AppHeader></AppHeader>

    <router-view />

    <AppFooter></AppFooter>

  </v-app>
</template>

<style lang="scss">

.fonty{
  font-family: 'Behiej', serif !important;
}

.app-bg{
  //background: rgb(94,54,175);
  //background: linear-gradient(175deg, rgba(94,54,175,0.7346288857339811) 1%, rgba(65,195,254,0.5469538157059699) 37%, rgba(255,255,255,1) 66%);
}

.transparent-bg{
  background-color: transparent;
}



</style>
<script>
import AppHeader from "./components/General/AppHeader";
import AppFooter from "./components/General/AppFooter";
export default {
  components: {AppFooter, AppHeader},

}
</script>
