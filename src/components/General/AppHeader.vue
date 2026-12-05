<template>

  <div id="nav">
    <v-app-bar app :color="bg" :class="navbarShadow" fixed>

      <v-toolbar-items class="hidden-sm-and-down">
        <v-btn text :to="{name:'Home', hash:'#start'}">
          <v-icon small left>fa-home</v-icon>
          {{ $t('navHome') }}
        </v-btn>
        <v-btn text :to="{name:'Home', hash:'#mission'}">
          <v-icon small left>fa-bullseye</v-icon>
          {{ $t('navMission') }}

        </v-btn>
        <v-btn text :to="{name:'Home', hash:'#reports'}">
          <v-icon small left>fa-chart-bar</v-icon>
          {{ $t('navReports') }}

        </v-btn>
        <v-btn :to="{name:'Home', hash:'#donate'}" text>
          <v-icon small left>fa-donate</v-icon>
          {{ $t('navDonate') }}
        </v-btn>
        <v-btn text>
          <v-icon small left>fa-language</v-icon>
          <v-menu
              transition="slide-x-transition"
              bottom
              :right="$vuetify.rtl"
              :left="!$vuetify.rtl"
          >
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                  text
                  depressed
                  v-bind="attrs"
                  v-on="on"
              >
                {{ $t('Language') }}
              </v-btn>
            </template>

            <v-list>
              <v-list-item @click="$language('en')">
                <v-list-item-title>English</v-list-item-title>
              </v-list-item>
              <v-list-item @click="$language('ar')">
                <v-list-item-title>عربي</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>

        </v-btn>
        <v-btn v-if="!authenticated" to="/login" color="primary">
          <v-icon small left>fa-user-plus</v-icon>
          {{ $t('navSignUp') }}
        </v-btn>

        <v-btn v-if="authenticated" @click="logout" color="primary">
          <v-icon small left>fa-sign-out-alt</v-icon>
          {{ $t('navLogOut') }}
        </v-btn>

      </v-toolbar-items>

      <span class="hidden-md-and-up">
        <v-btn @click.stop="drawer = !drawer">
          {{ $t('Menu') }}
        </v-btn>
      </span>

      <v-spacer :style="{ order: $vuetify.rtl ? 0 : -1 }"></v-spacer>


      <v-toolbar-title :style="{ order: $vuetify.rtl ? 0 : -2 }">
        <v-img
            class="mx-3 mx-md-1"
            max-height="90%"
            max-width="65%"
            :src="logo">

        </v-img>
      </v-toolbar-title>

    </v-app-bar>

    <v-navigation-drawer
    v-model="drawer"
    fixed
    temporary
    :right="$vuetify.rtl"
    >

    <v-list>
      <v-list-item @click="drawer=false" v-for="(key,hash) in {start:'navHome',mission:'navMission',reports:'navReports',donate:'navDonate'}" :key="hash" :to="'/#'+hash">{{ $t(key) }}</v-list-item>
      <v-list-item @click="$language($vuetify.rtl ? 'en' : 'ar'); drawer=false">{{ $vuetify.rtl ? 'English' : 'العربية' }}</v-list-item>
      <v-list-item v-if="authenticated" @click="drawer=false; logout()">{{ $t('navLogOut') }}</v-list-item>
      <v-list-item v-else @click="drawer=false" to="/login">{{ $t('navSignUp') }}</v-list-item>
      </v-list>
    </v-navigation-drawer>

  </div>

</template>

<script>
import  { mapGetters } from "vuex";

export default {
  name: "AppHeader",
  data: function () {
    return {
      drawer:false,
      bg:'transparent with-initial-shadow',
      navbarShadow:'no-shadow',
      logo: new URL('../../assets/logo-white.svg', import.meta.url).href,

    }
  },
  mounted() {
    window.onscroll = () => {
      this.changeColor();
    };
  },
  computed:{
    ...mapGetters( {
      authenticated:'authenticated'
    }),
  },
  methods: {
    changeColor() {
      if (
          document.body.scrollTop > 100 ||
          document.documentElement.scrollTop > 100
      ) {
        //change the required logo image
        this.navbarShadow = "";
        this.bg = 'white';
        this.logo = new URL('../../assets/logo.svg', import.meta.url).href;

      } else {
        this.logo = new URL('../../assets/logo-white.svg', import.meta.url).href;
        this.navbarShadow = "no-shadow"
        this.bg = 'transparent with-initial-shadow';
      }
    },
    async logout(){

      try {
        await this.$store.dispatch('logout');
        await this.$router.push({name: 'Home'});
      } catch (error){
        console.log("Logout Error:");
        if (!error._isRouter) alert(this.$error(error));
      }

    },
  }
  
}
</script>

<style scoped lang="scss">

.no-shadow{
  //box-shadow: 0 0 0 0 , 0 0 0 0 , 0 0 0 0 !important;
  box-shadow: 15px 15px #5e36af, 10px 10px 8px #5e36af, 15px 15px 8px #5e36af;

}
.with-initial-shadow{
  //background-image: linear-gradient(to top, #e0e0e0, #d1d5e9, #b7cdf3, #8dc7fa, #41c3fe);

}
.invert-img {
  -webkit-filter: invert(1);
  filter: invert(1);
}

</style>
