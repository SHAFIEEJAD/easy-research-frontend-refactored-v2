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



#spt { text-align: start; white-space: pre-wrap; overflow-wrap: anywhere; }
#spt d { unicode-bidi: isolate; white-space: normal; }
.v-application bdi { overflow-wrap: anywhere; }
.report-count { color: #5e36af; font-size: 1.35em; font-variant-numeric: tabular-nums; }
.v-application input[dir], .v-application textarea[dir] { text-align: start !important; }
</style>
<script>
import AppHeader from "./components/General/AppHeader";
import AppFooter from "./components/General/AppFooter";
export default {
  components: {AppFooter, AppHeader},

}
</script>
