<template>
  <v-main style="overflow: hidden; position: relative">

    <div
    style="height: 100%; width: 100%; opacity: 0.4;
    content: ' ';
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    background-color: #5e36af;"
    :style="{
      background: 'url(' + bg02 + ')',
      backgroundOrigin: 'border-box',
      backgroundRepeat: 'repeat',
    }"
    ></div>
    <v-container class="pa-0 mt-0"
                 style="position: relative;"
                 fluid>


      <!-- Intro Row -->
      <v-row id="start" no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mt-16 transparent-body" >

        <v-col
            order="last"
            order-lg="first"
            order-md="first"
            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="6"
            lg="6"
        >
          <h1

              class="text-center header-2-text" style="color: #5e36af">
            المفردات الجديدة و صعوبات اللغة لن تشكل لك عائقا بعد اليوم في البحث العلمي و قراءة المنشورات العلمية بلغات أخرى!
          </h1>
          <h2 class="mt-2 mb-5 text-center text--secondary" style="color: #41c3fe">
            استخدم easy research للحصول على ترجمة فورية أثناء قرائتك لأي بحث علمي
          </h2>

          <v-text-field
              style="width: 70%;"
              class="mx-auto"
              label="أدخل عنوان الورقة البحثية أو الموضوع أو اسم المؤلف"
              placeholder=""
              v-model="searchQuery"
              @keyup.enter="search"
              filled
              rounded
              dense
          ></v-text-field>

          <h2
              class="text-center header-3-text" >
            لم تجد ما تبحث عنه؟ قم
            <router-link tag="a" :to="{name: 'SpecificArticleForm'}" style="color: #41c3fe;">بترجمة مقالة خارجية</router-link>
          </h2>

        </v-col>
        <div
            style="height: 2px !important; min-width: 90% !important; background-color: black !important;"
            class="d-md-none d-lg-none d-xl-none my-12 mx-0"
            inset
        ></div>
        <v-col
            order="first"
            order-lg="last"
            order-md="last"
            class="transparent-body "
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >

          <v-img
              class="float-lg-left float-md-left mx-auto ml-lg-10"
              width="70%"
              :src="bg_01">
          </v-img>

        </v-col>




      </v-row>

      <!-- Divider -->
      <div
          id="mission"
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>

      <!-- Vision Row -->
      <v-row  no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0" >

        <v-col
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="float-lg-right float-md-right mx-auto mr-lg-10"
              width="70%"
              :src="bg_02">
          </v-img>

        </v-col>

        <v-col class=" pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="6"
               lg="6"
        >
          <h1 class="text-center header-2-text">
            خدمتنا تهدف الى تمكين المتعلمين الذين لم تسنح لهم الفرصة لاتقان اللغات الأجنبية من حقهم في مواصلة التعلم و تجاوز هذه الصعوبة
          </h1>

        </v-col>


      </v-row>

      <!-- Divider -->
      <div
          id="reports"
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>

      <!-- Statistics Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0" >

        <v-col class="align-content-center pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="4"
               lg="4"
        >

          <h1 class="mt-5 mb-5 header-text text-center" style="color: #5e36af">
            عدد المستخدمين
          </h1>
          <h2 class="mt-5 mb-5 header-2-text text-center">
            65464
          </h2>

        </v-col>

        <v-col
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="align-center mx-auto"
              width="70%"
              :src="bg_03">
          </v-img>

        </v-col>

        <v-col class=" pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="4"
               lg="4"
        >

          <h1 class="mt-5 mb-5 header-text text-center" style="color: #5e36af">
            عدد المنشورات
          </h1>
          <h2 class="mt-5 mb-5 header-2-text  text-center">
            65465041
          </h2>

        </v-col>


      </v-row>

      <!-- Divider -->
      <div
          id="donate"
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset

      ></div>

      <!-- Donate Row -->
      <v-row no-gutters
             style="min-height: 85vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mb-10" >

        <v-col
            align="center"
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="float-lg-right float-md-right mx-auto mr-lg-10"
              width="70%"
              :src="bg_04">
          </v-img>

        </v-col>

        <v-col
            align="center"
            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="6"
            lg="6"
        >
          <h1 class="header-text mt-5 mb-5 text-center">
            تبرع لتدعم حق التعليم
          </h1>

          <v-row>

            <v-col
                align="center"
                class="header-2-text pt-0"
                align-self="center"
                cols="12"
                sm="12"
                md="6"
                lg="6"
            >
              <v-btn
                  class="ma-2 header-text"
                  x-large
                  color="indigo darken-3"
                  outlined
                  rounded
                  width="160"
                  height="60"
              >
                <span class="ml-2" >
                  Patreon
                </span>
                <v-img
                    class="mx-auto"
                    max-width="32"
                    max-height="32"
                    :src="patreon">
                </v-img>

              </v-btn>
            </v-col>

            <v-col
                align="center"
                class="header-2-text pt-0"
                align-self="center"
                cols="12"
                sm="12"
                md="6"
                lg="6"
            >
              <v-btn
                  class="ma-2 header-text"
                  x-large
                  color="indigo darken-3"
                  outlined
                  rounded
                  width="160"
                  height="60"
              >
                <span >
                  Paypal
                </span>
                <v-img
                    class="mx-auto"
                    max-width="32"
                    max-height="32"
                    :src="paypal">
                </v-img>

              </v-btn>

            </v-col>

          </v-row>
        </v-col>


      </v-row>


    </v-container>

  </v-main>
</template>

<style lang="scss">


.home {
  background-image: url('/src/assets/bg02.png') !important;
  background-repeat: repeat !important;
}

h1{
  font-family: 'Behiej' !important;
}
  #wrapper{
    position: relative;
    margin: 0 !important;
    width: 100% !important;
    height: 40em;
  }

  .transparent-body{
    background-color: transparent !important;
  }

.header-text{
  font-size: 4em;
}

.header-2-text{
  font-size: 2.5em;
}

</style>

<script>

// import repository from "../api/repository";

export default {
  name:"Home",
  data: () => ({
    loading: false,
    selection: 1,
    bg_01: new URL('../assets/01.png', import.meta.url).href,
    bg_02: new URL('../assets/02.png', import.meta.url).href,
    bg_03: new URL('../assets/03.png', import.meta.url).href,
    bg_04: new URL('../assets/04.png', import.meta.url).href,
    bg01: new URL('../assets/bg01.png', import.meta.url).href,
    bg02: new URL('../assets/bg02.png', import.meta.url).href,
    patreon: new URL('../assets/patreon.svg', import.meta.url).href,
    paypal: new URL('../assets/paypal.svg', import.meta.url).href,
    searchQuery:'',
  }),

  methods: {
    async search(){
      if (!this.searchQuery.trim()) return;

      await this.$router.push({name:'ArticleSearchResult', params: { query: this.searchQuery }});

    },


    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },
  },

  computed: {
    displayClass() {
      let classString = ''
      switch (this.$vuetify.breakpoint.name) {
        case 'xs':
          classString = 'headline'
          break
        case 'sm':
          classString = 'display-1'
          break
        case 'md':
          classString = 'display-2'
          break
        case 'lg':
          classString = 'display-3'
          break
        case 'xl':
          classString = 'display-4'
          break
      }
      return classString
    }
  },

}
</script>
