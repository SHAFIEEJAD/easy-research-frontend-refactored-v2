<template>
<v-container fluid class="footer">
  <v-row style="min-height: 15vh; background-color: #707070; ">
    <v-col
        align-self="center"
        align="center"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class=""
        style="box-sizing: border-box !important;  border-inline-end: white solid 0.2em !important;"
    >
    <p
        class="text-center text--white"
        style="margin-bottom: 0  !important; min-height: 36px !important; color: #fff; font-size: 1.5rem;">
      {{ $t('contact') }}
    </p>
    </v-col >

    <v-col
        align-self="start"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class="">
      <v-row>
        <v-col
            class="pa-0 mt-4"
            align="start"
            align-self="center"
            cols="6"
            sm="6"
            md="6"
            lg="6"
            offset="2"
        >
          <v-btn text>
                      <span :class="$vuetify.rtl ? 'me-2' : 'ms-2 order-1'"   style="font-size: 1rem; color: #fff; " >
            {{ $t('emailLink') }}
          </span>
            <v-img
                class=""
                width="20" max-width="20" height="20"
                max-height="20"
                :src="email">
            </v-img>
          </v-btn>
        </v-col>
        <v-col
            class="pa-0"
            align="start"
            align-self="center"
            cols="6"
            sm="6"
            md="6"
            lg="6"
            offset="2"

        >
          <v-btn text>
                      <span :class="$vuetify.rtl ? 'me-2' : 'ms-2 order-1'"   style="font-size: 1rem; color: #fff; " >
            {{ $t('facebook') }}
          </span>
            <v-img
                class=""
                width="20" max-width="20" height="20"
                max-height="20"
                :src="facebook">
            </v-img>
          </v-btn>
        </v-col>
        <v-col
            class="pa-0 mb-3"
            align="start"
            align-self="center"
            cols="6"
            sm="6"
            md="6"
            lg="6"
            offset="2"

        >
          <v-btn text>
                      <span :class="$vuetify.rtl ? 'me-2' : 'ms-2 order-1'"   style="font-size: 1rem; color: #fff; " >
            {{ $t('linkedin') }}
          </span>
            <v-img
                class=""
                width="20" max-width="20" height="20"
                max-height="20"
                :src="linkedin">
            </v-img>
          </v-btn>
        </v-col>

      </v-row>
    </v-col>

    <v-col
        align-self="center"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class="footer-border"
        color="">

      <v-img
          class="mx-auto "
          max-height="90%"
          max-width="65%"
          :src="logo">

      </v-img>

    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  name: "AppFooter",
  data: () => ({
    logo: new URL('../../assets/logo-white-original-copy.svg', import.meta.url).href,
    linkedin: new URL('../../assets/ln.png', import.meta.url).href,
    facebook: new URL('../../assets/fb.png', import.meta.url).href,
    email: new URL('../../assets/email.png', import.meta.url).href,
  }),

}
</script>

<style scoped>
html{
  position:relative;
  min-height: 100%;
}

.footer{
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height:100px;
  background:#ccc;
}
.footer-border{
  border-inline-start: white solid 0.2em;
}
</style>
