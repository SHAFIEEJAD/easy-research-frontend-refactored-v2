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
            قم بالتسجيل في المنصة لتتمتع بالعديد من الميزات التي نوفرها لمجتمع الباحثين
          </h1>

          <h2
              class="text-center header-3-text" >
            ليس لديك حساب في منصتنا؟ قم
            <router-link tag="a" :to="{name: 'SignUp'}" style="color: #41c3fe;">بإنشاء حساب</router-link>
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

            <v-form
                @submit.prevent="login"
                style="max-width: 80%; width: 60% !important; min-width: 60%; margin: 0 auto !important;"
                ref="form"
                v-model="valid"
                lazy-validation
            >
              <v-alert
                  v-if="error"
                  type="error">
                {{ error }}
              </v-alert>

              <v-text-field
                  v-model="user.email"
                  :rules="emailRules"
                  :label="$t('formEmail')"
                  required
              ></v-text-field>

              <v-text-field
                  v-model="user.password"
                  :label="$t('formPassword')"
                  :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[passwordRules.required, passwordRules.min]"
                  :type="show1 ? 'text' : 'password'"
                  hint="At least 8 characters"
                  counter
                  @click:append="show1 = !show1"
              ></v-text-field>


<!--
                  :disabled="!valid"

-->

              <v-btn
                  color="primary"
                  class="mr-4"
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

    nameRules: [
      v => !!v || 'Name is required',
      v => (v && v.length <= 10) || 'Name must be less than 10 characters',
    ],
    email: '',
    emailRules: [
      v => !!v || 'E-mail is required',
      v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
    ],
    show1: false,
    password: 'Password',
    passwordRules: {
      required: value => !!value || 'Required.',
      min: v => v.length >= 6 || 'Min 6 characters',
      emailMatch: () => (`The email and password you entered don't match`),
    },


  }),

  methods: {

    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },

    async login(){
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

  computed: {
    displayClass() {
      let classString = ''
      return classString
    }
  },

}
</script>
