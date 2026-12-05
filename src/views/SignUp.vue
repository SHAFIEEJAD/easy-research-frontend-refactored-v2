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
              @submit.prevent="signUp"
              v-model="valid">

            <v-container>
              <v-row>
                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.firstname"
                      :rules="nameRules"
                      :counter="100" maxlength="100"
                      :label="$t('formFirstName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.lastname"
                      :rules="nameRules"
                      :counter="100" maxlength="100"
                      :label="$t('formLastName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      dir="ltr" v-model="user.email"
                      :rules="emailRules"
                      :label="$t('formEmail')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      dir="ltr" v-model="user.phone"
                      :rules="nameRules"
                      :counter="30" maxlength="30"
                      :label="$t('formPhone')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      type="password" dir="ltr" v-model="user.password"
                      :rules="passwordRules"
                      :counter="72" maxlength="72"
                      :label="$t('formPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      type="password" dir="ltr" v-model="user.password_confirmation"
                      :rules="confirmationRules"
                      :counter="72" maxlength="72"
                      :label="$t('formConfirmPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                    align-self="center"
                    align="space-around"
                >
                  <v-btn
                      align-self="center"
                      align="space-around"
                      color="primary"
                      class="ms-4"
                      type="submit"
                      :disabled="invalid"

                  >
                    {{ $t('signup') }}
                  </v-btn>
                  <v-btn
                      align-self="center"
                      align="space-around"
                      class="ms-6" to="/login"
                      >
                    {{ $t('cancel') }}
                  </v-btn>
                </v-col>



              </v-row>


            </v-container>


          <v-alert v-if="error" type="error">{{ $error(error) }}</v-alert></v-form>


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

</style>

<script>
export default {
  name:"SignUp",
  data: () => ({
    loading: false,
    user:{

      firstname:'',
      lastname:'',
      email:'',
      phone:'',
      password:'',
      password_confirmation:''
    },
    selection: 1,
    logo: new URL('../assets/logo.svg', import.meta.url).href,
    bg01: new URL('../assets/bg01.png', import.meta.url).href,
    bg02: new URL('../assets/bg02.png', import.meta.url).href,
    valid: true,
    error:null, invalid: false,
    show1:false,

  }),

  methods: {
    async signUp(){
      if (!this.$refs.form.validate()) return;
      this.error = null;

      try {
        this.invalid = true;
        await this.$store.dispatch('signup', this.user);
        await this.$router.push({name:'Home'});
      } catch (error){
        this.error = error;
      } finally {
        this.invalid = false;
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
