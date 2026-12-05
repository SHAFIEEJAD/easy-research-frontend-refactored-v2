<template>
  <v-main style="overflow: hidden; position: relative">

    <div
        style="height: 100%; width: 100%; opacity: 0.2;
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
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mt-16 transparent-body" >

        <v-col

            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >
          <h1
              class="text-center header-2-text" style="color: #5e36af">
            {{ $t('join') }}
          </h1>

          <h2
              class="text-center header-3-text" >
            {{ $t('noAccount') }}
            <router-link tag="a" :to="{name: 'SignUp'}" style="color: #41c3fe;">{{ $t('register') }}</router-link>
          </h2>

        </v-col>

        <v-col
            order="first"
            order-lg="last"
            order-md="last"
            class="transparent-body "
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >

            <v-form ref="form"
                @submit.prevent="login"
                style="max-width: 80%; width: 60% !important; min-width: 60%; margin: 0 auto !important;"
                ref="form"
                v-model="valid"
                lazy-validation
            >
              <v-alert
                  v-if="error"
                  type="error">
                {{ $error(error) }}
              </v-alert>

              <v-text-field
                  dir="ltr" v-model="user.email"
                  :rules="emailRules"
                  :label="$t('formEmail')"
                  required
              ></v-text-field>

              <v-text-field
                  dir="ltr" v-model="user.password"
                  :label="$t('formPassword')"
                  :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="nameRules"
                  :type="show1 ? 'text' : 'password'"

                  counter
                  @click:append="show1 = !show1"
              ></v-text-field>


<!--
                  :disabled="!valid"

-->

              <v-btn
                  color="primary"
                  class="ms-4"
                  type="submit"
                                >
                {{ $t('formSignIn') }}
              </v-btn>

            </v-form>

        </v-col>




      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>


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
.header-3-text{
  font-size: 1.8em;
}

</style>

<script>

export default {
  name:"SignIn",
  components: {
  },
  data: () => ({
    user:{
      email:null,
      password:'',
    },
    error:null,
    loading: false,
    selection: 1,
    logo: new URL('../assets/logo.svg', import.meta.url).href,
    bg01: new URL('../assets/bg01.png', import.meta.url).href,
    bg02: new URL('../assets/bg02.png', import.meta.url).href,
    valid: true,

    show1:false,


  }),

  methods: {

    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },

    async login(){
      if (!this.$refs.form.validate()) return;
      this.error = null;

      try {
        await this.$store.dispatch('login', this.user);
        await this.$router.push({name:'Home'});
      } catch (error){
        this.error = error;
      } finally {
        this.loading = false;
      }

    }
  },

  watch: {
    '$vuetify.rtl'() {
      this.$nextTick(() => this.$refs.form.inputs.forEach(input => input.validate()))
    }
  },
  computed: {
    nameRules(){const msg=this.$t('required');return [v=>!!v || msg]},
    emailRules(){const msg=this.$t('invalidEmail');return [...this.nameRules,v=>/.+@.+\..+/.test(v)||msg]},
    passwordRules(){const msg=this.$t('length');return [v=>v.length>=12||msg]},
    confirmationRules(){const msg=this.$t('mismatch'), password=this.user.password;return [v=>v===password||msg]},
    displayClass() {
      let classString = ''
      return classString
    }
  },

}
</script>
